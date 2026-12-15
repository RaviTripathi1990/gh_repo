function acc_SHP_model(
    accElecRating,
    accComm,
    exhaustPort,
    positionSensor,
    sigFailPos,
    localInterface,
    supplyConnSiz,
    accMat,
    posn_TempRange
) {


    let accElecRatingmap = {
        "CE": "S",
        "Intrinsic Safety - ATEX/IECEX": "I",
        "Intrinsic Safety - CCC": "C",
        "Intrinsic Safety - CU TR": "T",
        "Intrinsic Safety - ECASEx": "E",
        "Intrinsic Safety - INMETRO": "N",
        "Intrinsic Safety - KOSHA": "K",
        "ATEX/IECEX": "I",
        "INMETRO": "N",
        "Flameproof - ATEX/IECEX": "D",
        "Flameproof - CCC": "L",
        "Flameproof - CU TR": "R",
        "Flameproof - ECASEx": "X",
        "Flameproof - INMETRO": "M",
        "Flameproof - KOSHA": "H"
    };




    let commMap = {
        "HART": "H"
    };

    let exhaustPortMap = {
        "Standard": "0",
        "Collected": "1",
        "Closed Loop": "2",
        "Checked Exhaust Model 1": "3",
        "Checked Exhaust Model 2": "4"
    };

    let positionSensorMap = {
        "Contactless Integrated": "0",
        "Potentiometer Integrated": "1",
        "Not Integrated Position Sensor": "2"
    };

    let sigFailPosMap = {
        "Fail Safe": "A",
        "Two Wires Fail Freeze": "F"
    };

    let localInterfaceMap = {
        "Blind Cover": "S",
        "Display and Push Button": "D"
    };

    let supplyConnMap = {
        '1/2" NPTF': "S",
        '1/4" NPTF': "R"
    };

    let materialMap = {
        "Aluminium": "A",
        "Stainless Steel": "S"
    };

    let tempRangeMap = {
        "(-40 to 85 degC)": "L",
        "(-55 to 85 degC)": "U"
    };

    let char0="SHP"
    let char1 = accElecRatingmap[accElecRating];
    let char2 = commMap[accComm];
    let char3 = exhaustPortMap[exhaustPort];
    let char4 = positionSensorMap[positionSensor];
    let char5 = sigFailPosMap[sigFailPos];
    let char6 = localInterfaceMap[localInterface];
    let char7 = supplyConnMap[supplyConnSiz];
    let char8 = materialMap[accMat];
    let char9 = tempRangeMap[posn_TempRange];

    let shp_model_name = [
        char0,
        char1,
        char2,
        char3,
        char4,
        char5,
        char6,
        char7,
        char8,
        char9
    ].join("-");

    return shp_model_name;
}