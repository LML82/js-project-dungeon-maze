// Structure of each view: [image, left, right, front, back, location_name]
const mapPoints = [
    // Index 0
    [
        ["media/00N.png", -1, 1, 7, -1, "Hallway"],
        ["media/00E.png", 7, -1, 1, -1, "Hallway"],
        ["media/00S.png", 1, -1, -1, 7, "Hallway"],
        ["media/00W.png", -1, 7, -1, 1, "Hallway"]
    ],
    // Index 1
    [
        ["media/01N.png", 0, 2, -1, -1, "Hallway"],
        ["media/01E.png", -1, -1, 2, 0, "Hallway"],
        ["media/01S.png", 2, 0, -1, -1, "Hallway"],
        ["media/01W.png", -1, -1, 0, 2, "Hallway"]
    ],
    // Index 2
    [
        ["media/02N.png", 1, -1, 3, -1, "Portcullis"],
        ["media/02E.png", 3, -1, -1, 1, "Portcullis"],
        ["media/02S.png", -1, 1, -1, 3, "Portcullis"],
        ["media/02W.png", -1, 3, 1, -1, "Portcullis"]
    ],
    // Index 3
    [
        ["media/03N.png", -1, -1, 4, 2, "Hallway"],
        ["media/03E.png", 4, 2, -1, -1, "Hallway"],
        ["media/03S.png", -1, -1, 2, 4, "Hallway"],
        ["media/03W.png", 2, 4, -1, -1, "Hallway"]
    ],
    // Index 4
    [
        ["media/04N.png", 5, -1, 27, 3, "Armory"],
        ["media/04E.png", 27, 3, -1, 5, "Armory"],
        ["media/04S.png", -1, 5, 3, 27, "Armory"],
        ["media/04W.png", 3, 27, 5, -1, "Armory"]
    ],
    // Index 5
    [
        ["media/05N.png", 6, 4, -1, -1, "Hallway"],
        ["media/05E.png", -1, -1, 4, 6, "Hallway"],
        ["media/05S.png", 4, 6, -1, -1, "Hallway"],
        ["media/05W.png", -1, -1, 6, 4, "Hallway"]
    ],
    // Index 6
    [
        ["media/06N.png", -1, 5, -1, 7, "Hallway"],
        ["media/06E.png", -1, 7, 5, -1, "Hallway"],
        ["media/06S.png", 5, -1, 7, -1, "Hallway"],
        ["media/06W.png", 7, -1, -1, 5, "Hallway"]
    ],
    // Index 7
    [
        ["media/07N.png", -1, -1, 6, 0, "Hallway"],
        ["media/07E.png", 6, 0, -1, -1, "Hallway"],
        ["media/07S.png", -1, -1, 0, 6, "Hallway"],
        ["media/07W.png", 0, 6, -1, -1, "Hallway"]
    ],
    // Index 8
    [
        ["media/08N.png", 2, 9, -1, -1, "Portcullis"],
        ["media/08E.png", -1, -1, 9, 2, "Portcullis"],
        ["media/08S.png", 9, 2, -1, -1, "Portcullis"],
        ["media/08W.png", -1, -1, 2, 9, "Portcullis"]
    ],
    // Index 9
    [
        ["media/09N.png", 8, 10, -1, -1, "Prison"],
        ["media/09E.png", -1, -1, 10, 8, "Prison"],
        ["media/09S.png", 10, 8, -1, -1, "Prison"],
        ["media/09W.png", -1, -1, 8, 10, "Prison"]
    ],
    // Index 10
    [
        ["media/10N.png", 9, 13, -1, 11, "Prison"],
        ["media/10E.png", -1, 11, 13, 9, "Prison"],
        ["media/10S.png", 13, 9, 11, -1, "Prison"],
        ["media/10W.png", 11, -1, 9, 13, "Prison"]
    ],
    // Index 11
    [
        ["media/11N.png", 12, -1, 10, -1, "Prison"],
        ["media/11E.png", 10, -1, -1, 12, "Prison"],
        ["media/11S.png", -1, 12, -1, 10, "Prison"],
        ["media/11W.png", -1, 10, 12, -1, "Prison"]
    ],
    // Index 12
    [
        ["media/12N.png", -1, 11, -1, -1, "Prison"],
        ["media/12E.png", -1, -1, 11, -1, "Prison"],
        ["media/12S.png", 11, -1, -1, -1, "Prison"],
        ["media/12W.png", -1, -1, -1, 11, "Prison"]
    ],
    // Index 13
    [
        ["media/13N.png", 10, 14, -1, -1, "Prison"],
        ["media/13E.png", -1, -1, 14, 10, "Prison"],
        ["media/13S.png", 14, 10, -1, -1, "Prison"],
        ["media/13W.png", -1, -1, 10, 14, "Prison"]
    ],
    // Index 14
    [
        ["media/14N.png", 13, 51, 15, 28, "Portcullis"],
        ["media/14E.png", 15, 28, 51, 13, "Portcullis"],
        ["media/14S.png", 51, 13, 28, 15, "Portcullis"],
        ["media/14W.png", 28, 15, 13, 51, "Portcullis"]
    ],
    // Index 15
    [
        ["media/15N.png", -1, -1, 16, 14, "Portcullis"],
        ["media/15E.png", 16, 14, -1, -1, "Portcullis"],
        ["media/15S.png", -1, -1, 14, 16, "Portcullis"],
        ["media/15W.png", 14, 16, -1, -1, "Portcullis"]
    ],
    // Index 16
    [
        ["media/16N.png", 23, 24, 17, 15, "Barracks"],
        ["media/16E.png", 17, 15, 24, 23, "Barracks"],
        ["media/16S.png", 24, 23, 15, 17, "Barracks"],
        ["media/16W.png", 15, 17, 23, 24, "Barracks"]
    ],
    // Index 17
    [
        ["media/17N.png", 22, 25, 18, 16, "Barracks"],
        ["media/17E.png", 18, 16, 25, 22, "Barracks"],
        ["media/17S.png", 25, 22, 16, 18, "Barracks"],
        ["media/17W.png", 16, 18, 22, 25, "Barracks"]
    ],
    // Index 18
    [
        ["media/18N.png", 21, 26, 19, 17, "Barracks"],
        ["media/18E.png", 19, 17, 26, 21, "Barracks"],
        ["media/18S.png", 26, 21, 17, 19, "Barracks"],
        ["media/18W.png", 17, 19, 21, 26, "Barracks"]
    ],
    // Index 19
    [
        ["media/19N.png", -1, -1, 20, 18, "Barracks"],
        ["media/19E.png", 20, 18, -1, -1, "Barracks"],
        ["media/19S.png", -1, -1, 18, 20, "Barracks"],
        ["media/19W.png", 18, 20, -1, -1, "Barracks"]
    ],
    // Index 20
    [
        ["media/20N.png", -1, -1, -1, 19, "Barracks"],
        ["media/20E.png", -1, 19, -1, -1, "Barracks"],
        ["media/20S.png", -1, -1, 19, -1, "Barracks"],
        ["media/20W.png", 19, -1, -1, -1, "Barracks"]
    ],
    // Index 21
    [
        ["media/21N.png", -1, 18, -1, 22, "Barracks"],
        ["media/21E.png", -1, 22, 18, -1, "Barracks"],
        ["media/21S.png", 18, -1, 22, -1, "Barracks"],
        ["media/21W.png", 22, -1, -1, 18, "Barracks"]
    ],
    // Index 22
    [
        ["media/22N.png", -1, 17, 21, 23, "Barracks"],
        ["media/22E.png", 21, 23, 17, -1, "Barracks"],
        ["media/22S.png", 17, -1, 23, 21, "Barracks"],
        ["media/22W.png", 23, 21, -1, 17, "Barracks"]
    ],
    // Index 23
    [
        ["media/23N.png", -1, 16, 22, -1, "Barracks"],
        ["media/23E.png", 22, -1, 16, -1, "Barracks"],
        ["media/23S.png", 16, -1, -1, 22, "Barracks"],
        ["media/23W.png", -1, 22, -1, 16, "Barracks"]
    ],
    // Index 24
    [
        ["media/24N.png", 16, -1, 25, -1, "Barracks"],
        ["media/24E.png", 25, -1, -1, 16, "Barracks"],
        ["media/24S.png", -1, 16, -1, 25, "Barracks"],
        ["media/24W.png", -1, 25, 16, -1, "Barracks"]
    ],
    // Index 25
    [
        ["media/25N.png", 17, -1, 26, 24, "Barracks"],
        ["media/25E.png", 26, 24, -1, 17, "Barracks"],
        ["media/25S.png", -1, 17, 24, 26, "Barracks"],
        ["media/25W.png", 24, 26, 17, -1, "Barracks"]
    ],
    // Index 26
    [
        ["media/26N.png", 18, -1, -1, 25, "Barracks"],
        ["media/26E.png", -1, 25, -1, 18, "Barracks"],
        ["media/26S.png", -1, 18, 25, -1, "Barracks"],
        ["media/26W.png", 25, -1, 18, -1, "Barracks"]
    ],
    // Index 27
    [
        ["media/27N.png", -1, -1, -1, 4, "Armory"],
        ["media/27E.png", -1, 4, -1, -1, "Armory"],
        ["media/27S.png", -1, -1, 4, -1, "Armory"],
        ["media/27W.png", 4, -1, -1, -1, "Armory"]
    ],
    // Index 28
    [
        ["media/28N.png", -1, -1, 14, 29, "Prison"],
        ["media/28E.png", 14, 29, -1, -1, "Prison"],
        ["media/28S.png", -1, -1, 29, 14, "Prison"],
        ["media/28W.png", 29, 14, -1, -1, "Prison"]
    ],
    // Index 29
    [
        ["media/29N.png", 30, 43, 28, -1, "Prison"],
        ["media/29E.png", 28, -1, 43, 30, "Prison"],
        ["media/29S.png", 43, 30, -1, 28, "Prison"],
        ["media/29W.png", -1, 28, 30, 43, "Prison"]
    ],
    // Index 30
    [
        ["media/30N.png", 31, 29, -1, -1, "Prison"],
        ["media/30E.png", -1, -1, 29, 31, "Prison"],
        ["media/30S.png", 29, 31, -1, -1, "Prison"],
        ["media/30W.png", -1, -1, 31, 29, "Prison"]
    ],
    // Index 31
    [
        ["media/31N.png", -1, 30, -1, 32, "Prison"],
        ["media/31E.png", -1, 32, 30, -1, "Prison"],
        ["media/31S.png", 30, -1, 32, -1, "Prison"],
        ["media/31W.png", 32, -1, -1, 30, "Prison"]
    ],
    // Index 32
    [
        ["media/32N.png", -1, 33, 31, 34, "Prison"],
        ["media/32E.png", 31, 34, 33, -1, "Prison"],
        ["media/32S.png", 33, -1, 34, 31, "Prison"],
        ["media/32W.png", 34, 31, -1, 33, "Prison"]
    ],
    // Index 33
    [
        ["media/33N.png", 32, -1, -1, -1, "Prison"],
        ["media/33E.png", -1, -1, -1, 32, "Prison"],
        ["media/33S.png", -1, 32, -1, -1, "Prison"],
        ["media/33W.png", -1, -1, 32, -1, "Prison"]
    ],
    // Index 34
    [
        ["media/34N.png", -1, -1, 32, 35, "Prison"],
        ["media/34E.png", 32, 35, -1, -1, "Prison"],
        ["media/34S.png", -1, -1, 35, 32, "Prison"],
        ["media/34W.png", 35, 32, -1, -1, "Prison"]
    ],
    // Index 35
    [
        ["media/35N.png", -1, 36, 34, -1, "Prison"],
        ["media/35E.png", 34, -1, 36, -1, "Prison"],
        ["media/35S.png", 36, -1, -1, 34, "Prison"],
        ["media/35W.png", -1, 34, -1, 36, "Prison"]
    ],
    // Index 36
    [
        ["media/36N.png", 35, 37, -1, -1, "Prison"],
        ["media/36E.png", -1, -1, 37, 35, "Prison"],
        ["media/36S.png", 37, 35, -1, -1, "Prison"],
        ["media/36W.png", -1, -1, 35, 37, "Prison"]
    ],
    // Index 37
    [
        ["media/37N.png", 36, 38, -1, -1, "Prison"],
        ["media/37E.png", -1, -1, 38, 36, "Prison"],
        ["media/37S.png", 38, 36, -1, -1, "Prison"],
        ["media/37W.png", -1, -1, 36, 38, "Prison"]
    ],
    // Index 38
    [
        ["media/38N.png", 37, 40, 39, -1, "Prison"],
        ["media/38E.png", 39, -1, 40, 37, "Prison"],
        ["media/38S.png", 40, 37, -1, 39, "Prison"],
        ["media/38W.png", -1, 39, 37, 40, "Prison"]
    ],
    // Index 39
    [
        ["media/39N.png", -1, -1, -1, 38, "Prison"],
        ["media/39E.png", -1, 38, -1, -1, "Prison"],
        ["media/39S.png", -1, -1, 38, -1, "Prison"],
        ["media/39W.png", 38, -1, -1, -1, "Prison"]
    ],
    // Index 40
    [
        ["media/40N.png", 38, 41, 46, -1, "Prison"],
        ["media/40E.png", 46, -1, 41, 38, "Prison"],
        ["media/40S.png", 41, 38, -1, 46, "Prison"],
        ["media/40W.png", -1, 46, 38, 41, "Prison"]
    ],
    // Index 41
    [
        ["media/41N.png", 40, 42, -1, -1, "Prison"],
        ["media/41E.png", -1, -1, 42, 40, "Prison"],
        ["media/41S.png", 42, 40, -1, -1, "Prison"],
        ["media/41W.png", -1, -1, 40, 42, "Prison"]
    ],
    // Index 42
    [
        ["media/42N.png", 41, -1, -1, -1, "Prison"],
        ["media/42E.png", -1, -1, -1, 41, "Prison"],
        ["media/42S.png", -1, 41, -1, -1, "Prison"],
        ["media/42W.png", -1, -1, 41, -1, "Prison"]
    ],
    // Index 43
    [
        ["media/43N.png", 29, 44, -1, -1, "Prison"],
        ["media/43E.png", -1, -1, 44, 29, "Prison"],
        ["media/43S.png", 44, 29, -1, -1, "Prison"],
        ["media/43W.png", -1, -1, 29, 44, "Prison"]
    ],
    // Index 44
    [
        ["media/44N.png", 43, -1, -1, 45, "Prison"],
        ["media/44E.png", -1, 45, -1, 43, "Prison"],
        ["media/44S.png", -1, 43, 45, -1, "Prison"],
        ["media/44W.png", 45, -1, 43, -1, "Prison"]
    ],
    // Index 45
    [
        ["media/45N.png", -1, 47, 44, 46, "Prison"],
        ["media/45E.png", 44, 46, 47, -1, "Prison"],
        ["media/45S.png", 47, -1, 46, 44, "Prison"],
        ["media/45W.png", 46, 44, -1, 47, "Prison"]
    ],
    // Index 46
    [
        ["media/46N.png", -1, -1, 45, 40, "Prison"],
        ["media/46E.png", 45, 40, -1, -1, "Prison"],
        ["media/46S.png", -1, -1, 40, 45, "Prison"],
        ["media/46W.png", 40, 45, -1, -1, "Prison"]
    ],
    // Index 47
    [
        ["media/47N.png", 45, 48, -1, -1, "Prison"],
        ["media/47E.png", -1, -1, 48, 45, "Prison"],
        ["media/47S.png", 48, 45, -1, -1, "Prison"],
        ["media/47W.png", -1, -1, 45, 48, "Prison"]
    ],
    // Index 48
    [
        ["media/48N.png", 47, 49, -1, -1, "Prison"],
        ["media/48E.png", -1, -1, 49, 47, "Prison"],
        ["media/48S.png", 49, 47, -1, -1, "Prison"],
        ["media/48W.png", -1, -1, 47, 49, "Prison"]
    ],
    // Index 49
    [
        ["media/49N.png", 48, 50, -1, -1, "Prison"],
        ["media/49E.png", -1, -1, 50, 48, "Prison"],
        ["media/49S.png", 50, 48, -1, -1, "Prison"],
        ["media/49W.png", -1, -1, 48, 50, "Prison"]
    ],
    // Index 50
    [
        ["media/50N.png", 49, -1, -1, -1, "Prison"],
        ["media/50E.png", -1, -1, -1, 49, "Prison"],
        ["media/50S.png", -1, 49, -1, -1, "Prison"],
        ["media/50W.png", -1, -1, 49, -1, "Prison"]
    ],
    // Index 51
    [
        ["media/51N.png", 14, 52, -1, -1, "Prison"],
        ["media/51E.png", -1, -1, 52, 14, "Prison"],
        ["media/51S.png", 52, 14, -1, -1, "Prison"],
        ["media/51W.png", -1, -1, 14, 52, "Prison"]
    ],
    // Index 52
    [
        ["media/52N.png", 51, -1, 55, 53, "Prison"],
        ["media/52E.png", 55, 53, -1, 51, "Prison"],
        ["media/52S.png", -1, 51, 53, 55, "Prison"],
        ["media/52W.png", 53, 55, 51, -1, "Prison"]
    ],
    // Index 53
    [
        ["media/53N.png", 54, -1, 52, -1, "Prison"],
        ["media/53E.png", 52, -1, -1, 54, "Prison"],
        ["media/53S.png", -1, 54, -1, 52, "Prison"],
        ["media/53W.png", -1, 52, 54, -1, "Prison"]
    ],
    // Index 54
    [
        ["media/54N.png", -1, 53, -1, -1, "Prison"],
        ["media/54E.png", -1, -1, 53, -1, "Prison"],
        ["media/54S.png", 53, -1, -1, -1, "Prison"],
        ["media/54W.png", -1, -1, -1, 53, "Prison"]
    ],
    // Index 55
    [
        ["media/55N.png", -1, 56, -1, 52, "Prison"],
        ["media/55E.png", -1, 52, 56, -1, "Prison"],
        ["media/55S.png", 56, -1, 52, -1, "Prison"],
        ["media/55W.png", 52, -1, -1, 56, "Prison"]
    ],
    // Index 56
    [
        ["media/56N.png", 55, 58, -1, 57, "Prison"],
        ["media/56E.png", -1, 57, 58, 55, "Prison"],
        ["media/56S.png", 58, 55, 57, -1, "Prison"],
        ["media/56W.png", 57, -1, 55, 58, "Prison"]
    ],
    // Index 57
    [
        ["media/57N.png", -1, -1, 56, -1, "Prison"],
        ["media/57E.png", 56, -1, -1, -1, "Prison"],
        ["media/57S.png", -1, -1, -1, 56, "Prison"],
        ["media/57W.png", -1, 56, -1, -1, "Prison"]
    ],
    // Index 58
    [
        ["media/58N.png", 56, 59, -1, -1, "Prison"],
        ["media/58E.png", -1, -1, 59, 56, "Prison"],
        ["media/58S.png", 59, 56, -1, -1, "Prison"],
        ["media/58W.png", -1, -1, 56, 59, "Prison"]
    ],
    // Index 59
    [
        ["media/59N.png", 58, -1, 60, -1, "Warehouse"],
        ["media/59E.png", 60, -1, -1, 58, "Warehouse"],
        ["media/59S.png", -1, 58, -1, 60, "Warehouse"],
        ["media/59W.png", -1, 60, 58, -1, "Warehouse"]
    ],
    // Index 60
    [
        ["media/60N.png", -1, 70, 61, 59, "Warehouse"],
        ["media/60E.png", 61, 59, 70, -1, "Warehouse"],
        ["media/60S.png", 70, -1, 59, 61, "Warehouse"],
        ["media/60W.png", 59, 61, -1, 70, "Warehouse"]
    ],
    // Index 61
    [
        ["media/61N.png", -1, 69, 62, 60, "Warehouse"],
        ["media/61E.png", 62, 60, 69, -1, "Warehouse"],
        ["media/61S.png", 69, -1, 60, 62, "Warehouse"],
        ["media/61W.png", 60, 62, -1, 69, "Warehouse"]
    ],
    // Index 62
    [
        ["media/62N.png", -1, 68, 63, 61, "Warehouse"],
        ["media/62E.png", 63, 61, 68, -1, "Warehouse"],
        ["media/62S.png", 68, -1, 61, 63, "Warehouse"],
        ["media/62W.png", 61, 63, -1, 68, "Warehouse"]
    ],
    // Index 63
    [
        ["media/63N.png", -1, 67, 64, 62, "Warehouse"],
        ["media/63E.png", 64, 62, 67, -1, "Warehouse"],
        ["media/63S.png", 67, -1, 62, 64, "Warehouse"],
        ["media/63W.png", 62, 64, -1, 67, "Warehouse"]
    ],
    // Index 64
    [
        ["media/64N.png", -1, 66, 65, 63, "Warehouse"],
        ["media/64E.png", 65, 63, 66, -1, "Warehouse"],
        ["media/64S.png", 66, -1, 63, 65, "Warehouse"],
        ["media/64W.png", 63, 65, -1, 66, "Warehouse"]
    ],
    // Index 65
    [
        ["media/65N.png", -1, -1, -1, -1, "Exit"],
        ["media/65E.png", -1, -1, -1, -1, "Exit"],
        ["media/65S.png", -1, -1, -1, -1, "Exit"],
        ["media/65W.png", -1, -1, -1, -1, "Exit"]
    ],
    // Index 66
    [
        ["media/66N.png", 64, -1, -1, 67, "Warehouse"],
        ["media/66E.png", -1, 67, -1, 64, "Warehouse"],
        ["media/66S.png", -1, 64, 67, -1, "Warehouse"],
        ["media/66W.png", 67, -1, 64, -1, "Warehouse"]
    ],
    // Index 67
    [
        ["media/67N.png", 63, -1, 66, 68, "Warehouse"],
        ["media/67E.png", 66, 68, -1, 63, "Warehouse"],
        ["media/67S.png", -1, 63, 68, 66, "Warehouse"],
        ["media/67W.png", 68, 66, 63, -1, "Warehouse"]
    ],
    // Index 68
    [
        ["media/68N.png", 62, -1, 67, 69, "Warehouse"],
        ["media/68E.png", 67, 69, -1, 62, "Warehouse"],
        ["media/68S.png", -1, 62, 69, 67, "Warehouse"],
        ["media/68W.png", 69, 67, 62, -1, "Warehouse"]
    ],
    // Index 69
    [
        ["media/69N.png", 61, -1, 68, 70, "Warehouse"],
        ["media/69E.png", 68, 70, -1, 61, "Warehouse"],
        ["media/69S.png", -1, 61, 70, 68, "Warehouse"],
        ["media/69W.png", 70, 68, 61, -1, "Warehouse"]
    ],
    // Index 70
    [
        ["media/70N.png", 60, -1, 69, -1, "Warehouse"],
        ["media/70E.png", 69, -1, -1, 60, "Warehouse"],
        ["media/70S.png", -1, 60, -1, 69, "Warehouse"],
        ["media/70W.png", -1, 69, 60, -1, "Warehouse"]
    ]
];