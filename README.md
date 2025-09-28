# DFPlayer Mini – Extension MakeCode (FR)

Permet au micro:bit de commander un module **DFPlayer Mini** pour lire des fichiers MP3
stockés sur une carte microSD.

## Câblage
- DFPlayer **VCC** → 5 V
- DFPlayer **GND** ↔ micro:bit **GND** (masse commune)
- micro:bit **TX** (ex. P0) → DFPlayer **RX** (via un pont diviseur de tension)
- (facultatif) DFPlayer **TX** → micro:bit **RX** (ex. P1)
- Haut-parleur 4–8 Ω branché sur SPK1 et SPK2
- Carte microSD FAT32 avec les fichiers `0001.mp3`, `0002.mp3`, etc.

## Exemple d’utilisation (blocs ou JavaScript)
