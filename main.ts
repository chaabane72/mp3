//% weight=100 color=#F39C12 icon="\uf001" block="DFPlayer Mini"
namespace dfplayer {
    let initialisé = false

    function checksum(trame: number[]): number[] {
        let s = 0
        for (let i = 1; i <= 6; i++) s += trame[i]
        const cs = (0xFFFF - (s & 0xFFFF) + 1) & 0xFFFF
        return [(cs >> 8) & 0xFF, cs & 0xFF]
    }

    function envoyer(cmd: number, param: number = 0) {
        if (!initialisé) return
        const hi = (param >> 8) & 0xFF
        const lo = param & 0xFF
        const f = [0x7E, 0xFF, 0x06, cmd, 0x00, hi, lo, 0x00, 0x00, 0xEF]
        const cs = checksum(f)
        f[7] = cs[0]
        f[8] = cs[1]
        serial.writeBuffer(pins.createBufferFromArray(f))
        basic.pause(120)
    }

    function selectionTF() {
        // Sélectionne la carte microSD (TF)
        envoyer(0x09, 0x0002)
    }

    /**
     * Initialise le DFPlayer Mini sur les broches choisies à 9600 bauds.
     * TX = micro:bit vers RX du DFPlayer
     * RX = DFPlayer vers micro:bit (facultatif)
     */
    //% blockId=dfp_init block="initialiser DFPlayer | TX %tx | RX %rx"
    //% tx.defl=SerialPin.P0 rx.defl=SerialPin.P1
    //% weight=100 blockGap=12
    export function init(tx: SerialPin, rx: SerialPin) {
        serial.redirect(tx, rx, BaudRate.BaudRate9600)
        initialisé = true
        basic.pause(150)
        selectionTF()
        reglerVolume(20)
    }

    /**
     * Règle le volume de lecture (0 à 30).
     */
    //% blockId=dfp_volume block="régler volume à %vol"
    //% vol.min=0 vol.max=30 vol.defl=20
    //% weight=95 blockGap=8
    export function reglerVolume(vol: number) {
        if (vol < 0) vol = 0
        if (vol > 30) vol = 30
        envoyer(0x06, vol)
    }

    /**
     * Joue une piste par son numéro (ex. 0001.mp3 → 1).
     */
    //% blockId=dfp_play block="lire piste %index"
    //% index.min=1 index.defl=1
    //% weight=92 blockGap=8
    export function lirePiste(index: number) {
        envoyer(0x03, index)
    }

    /**
     * Joue un fichier placé dans un dossier
     * (ex. /01/001.mp3 → dossier=1, fichier=1).
     */
    //% blockId=dfp_playfolder block="lire dossier %dossier fichier %fichier"
    //% dossier.min=1 dossier.max=99 dossier.defl=1
    //% fichier.min=1 fichier.max=255 fichier.defl=1
    //% weight=90 blockGap=8
    export function lireDossier(dossier: number, fichier: number) {
        const param = ((dossier & 0xFF) << 8) | (fichier & 0xFF)
        envoyer(0x0F, param)
    }

    /**
     * Met la lecture en pause.
     */
    //% blockId=dfp_pause block="pause"
    //% weight=80 blockGap=8
    export function pause() {
        envoyer(0x0E)
    }

    /**
     * Reprend la lecture après une pause.
     */
    //% blockId=dfp_resume block="reprendre"
    //% weight=79 blockGap=8
    export function reprendre() {
        envoyer(0x0D)
    }

    /**
     * Arrête la lecture.
     */
    //% blockId=dfp_stop block="stop"
    //% weight=78 blockGap=8
    export function stop() {
        envoyer(0x16)
    }

    /**
     * Passe à la piste suivante.
     */
    //% blockId=dfp_next block="suivant"
    //% weight=88 blockGap=8
    export function suivant() {
        envoyer(0x01)
    }

    /**
     * Revient à la piste précédente.
     */
    //% blockId=dfp_prev block="précédent"
    //% weight=87 blockGap=8
    export function precedent() {
        envoyer(0x02)
    }

    /**
     * Lecture en boucle de toutes les pistes (ON/OFF).
     */
    //% blockId=dfp_loopall block="lecture en boucle (toutes) %actif"
    //% actif.shadow=toggleOnOff
    //% weight=70 blockGap=8
    export function boucleToutes(actif: boolean) {
        envoyer(0x11, actif ? 0x0001 : 0x0000)
    }

    /**
     * Boucle uniquement sur la piste indiquée.
     */
    //% blockId=dfp_looptrack block="boucler piste %index"
    //% index.min=1 index.defl=1
    //% weight=69 blockGap=8
    export function bouclePiste(index: number) {
        envoyer(0x08, index)
    }

    // Modes d’égaliseur disponibles
    export enum EQ {
        //% block="Normal"
        Normal = 0,
        //% block="Pop"
        Pop = 1,
        //% block="Rock"
        Rock = 2,
        //% block="Jazz"
        Jazz = 3,
        //% block="Classique"
        Classique = 4,
        //% block="Graves"
        Graves = 5
    }

    /**
     * Choisit le mode d’égaliseur.
     */
    //% blockId=dfp_seteq block="égaliseur %mode"
    //% weight=60 blockGap=8
    export function reglerEQ(mode: EQ) {
        envoyer(0x07, mode)
    }
}
