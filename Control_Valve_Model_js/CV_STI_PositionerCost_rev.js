/**
 * @author Ravi Tripathi
 * @date 2026-October-26
 * @returns {float}
 */
function STI_positonerCost(artno, pressureGauges, RS, M20, pack, CBL, actModel, posnMat) {
    const positionerCostMap = new Map([
        ["SHP_0001", "1062"],
        ["SHP_0002", "1107"],
        ["SHP_0003", "1605"],
        ["SHP_0004", "1643"],
        ["SHP_0005", "1062"],
        ["SHP_0006", "1107"],
        ["SHP_0007", "1605"],
        ["SHP_0008", "1643"],
        ["SHP_0009", "1287"],
        ["SHP_0010", "1332"],
        ["SHP_0011", "1793"],
        ["SHP_0012", "1830"],
        ["SHP_0013", "1287"],
        ["SHP_0014", "1332"],
        ["SHP_0015", "1793"],
        ["SHP_0016", "1830"],
        ["SHP_0017", "1449"],
        ["SHP_0018", "1494"],
        ["SHP_0019", "1928"],
        ["SHP_0020", "1965"],
        ["SHP_0021", "1449"],
        ["SHP_0022", "1494"],
        ["SHP_0023", "1928"],
        ["SHP_0024", "1965"],
        ["SHP_0025", "1674"],
        ["SHP_0026", "1719"],
        ["SHP_0027", "2115"],
        ["SHP_0028", "2153"],
        ["SHP_0029", "1674"],
        ["SHP_0030", "1719"],
        ["SHP_0031", "2115"],
        ["SHP_0032", "2153"],
        ["SHP_0033", "1260"],
        ["SHP_0034", "1305"],
        ["SHP_0035", "1770"],
        ["SHP_0036", "1808"],
        ["SHP_0037", "1260"],
        ["SHP_0038", "1305"],
        ["SHP_0039", "1770"],
        ["SHP_0040", "1808"],
        ["SHP_0041", "1485"],
        ["SHP_0042", "1530"],
        ["SHP_0043", "1958"],
        ["SHP_0044", "1995"],
        ["SHP_0045", "1485"],
        ["SHP_0046", "1530"],
        ["SHP_0047", "1958"],
        ["SHP_0048", "1995"],
        ["SHP_0049", "1647"],
        ["SHP_0050", "2093"],
        ["SHP_0051", "2130"],
        ["SHP_0052", "1647"],
        ["SHP_0053", "1692"],
        ["SHP_0054", "2093"],
        ["SHP_0055", "2130"],
        ["SHP_0056", "1872"],
        ["SHP_0057", "1917"],
        ["SHP_0058", "2280"],
        ["SHP_0059", "2318"],
        ["SHP_0060", "1872"],
        ["SHP_0061", "1917"],
        ["SHP_0062", "2280"],
        ["SHP_0063", "2318"],
        ["SHP_0064", "1692"],
        ["SHP_0065", "1278"],
        ["SHP_0066", "1323"],
        ["SHP_0067", "1785"],
        ["SHP_0068", "1823"],
        ["SHP_0069", "1278"],
        ["SHP_0070", "1323"],
        ["SHP_0071", "1785"],
        ["SHP_0072", "1823"],
        ["SHP_0073", "1503"],
        ["SHP_0074", "1548"],
        ["SHP_0075", "1973"],
        ["SHP_0076", "2010"],
        ["SHP_0077", "1503"],
        ["SHP_0078", "1548"],
        ["SHP_0079", "1973"],
        ["SHP_0080", "2010"],
        ["SHP_0081", "1665"],
        ["SHP_0082", "1710"],
        ["SHP_0083", "2108"],
        ["SHP_0084", "2145"],
        ["SHP_0085", "1665"],
        ["SHP_0086", "1710"],
        ["SHP_0087", "2108"],
        ["SHP_0088", "2145"],
        ["SHP_0089", "1890"],
        ["SHP_0090", "1935"],
        ["SHP_0091", "2295"],
        ["SHP_0092", "2333"],
        ["SHP_0093", "1890"],
        ["SHP_0094", "1935"],
        ["SHP_0095", "2295"],
        ["SHP_0096", "2333"],
        ["SHP_0097", "1269"],
        ["SHP_0098", "1314"],
        ["SHP_0099", "1778"],
        ["SHP_0100", "1815"],
        ["SHP_0101", "1269"],
        ["SHP_0102", "1314"],
        ["SHP_0103", "1778"],
        ["SHP_0104", "1815"],
        ["SHP_0105", "1494"],
        ["SHP_0106", "1539"],
        ["SHP_0107", "1965"],
        ["SHP_0108", "2003"],
        ["SHP_0109", "1494"],
        ["SHP_0110", "1539"],
        ["SHP_0111", "1965"],
        ["SHP_0112", "2003"],
        ["SHP_0113", "1467"],
        ["SHP_0114", "1512"],
        ["SHP_0115", "1943"],
        ["SHP_0116", "1980"],
        ["SHP_0117", "1467"],
        ["SHP_0118", "1512"],
        ["SHP_0119", "1943"],
        ["SHP_0120", "1980"],
        ["SHP_0121", "1692"],
        ["SHP_0122", "1737"],
        ["SHP_0123", "2130"],
        ["SHP_0124", "2168"],
        ["SHP_0125", "1692"],
        ["SHP_0126", "1737"],
        ["SHP_0127", "2130"],
        ["SHP_0128", "2168"],
        ["SHP_0129", "1485"],
        ["SHP_0130", "1530"],
        ["SHP_0131", "1958"],
        ["SHP_0132", "1995"],
        ["SHP_0133", "1485"],
        ["SHP_0134", "1530"],
        ["SHP_0135", "1958"],
        ["SHP_0136", "1995"],
        ["SHP_0137", "1710"],
        ["SHP_0138", "1755"],
        ["SHP_0139", "2145"],
        ["SHP_0140", "2183"],
        ["SHP_0141", "1710"],
        ["SHP_0142", "1755"],
        ["SHP_0143", "2145"],
        ["SHP_0144", "2183"],
        ["SHP_0145", "2003"],


    ])

    const SHPOptionsMap = new Map([
        ["Pressure Guages 2", "120"],
        ["Pressure Guages 3", "145"],
        ["Aluminium", "1000"],
        ["Stainless Steel", "1400"],
        ["M20", "50"],
        ["Pack 1", "200"],
        ["Pack 2", "400"],
        ["Pack 3", "600"],
        ["None", "0"],
        ["Standard Pack", "0"],
        ["TTL cable", "116"]
    ])

    let magnetHolderAssemblyCost = 301;   // STI code:201855
    let leverCost = 103;                 //  STI code:202091

    let postionerBareCost = parseFloat(positionerCostMap.get(artno))
    let pressureGaugesCost = parseFloat(SHPOptionsMap.get(pressureGauges))
    let remoteSensorCost = parseFloat(SHPOptionsMap.get(RS))
    let M20Cost = (M20 == "Yes") ? parseFloat(SHPOptionsMap.get("M20")) : 0
    let packCost = parseFloat(SHPOptionsMap.get(pack))
    let CBLCost = (CBL == "Yes") ? parseFloat(SHPOptionsMap.get("TTL cable")) : 0

    let linkageAssemblyCost = (actModel == "MSD-III") ? (magnetHolderAssemblyCost + leverCost) : 0


    let postionerTotalCost = postionerBareCost + pressureGaugesCost + remoteSensorCost + M20Cost + packCost + CBLCost + linkageAssemblyCost
    if (actModel != "SCV" && actModel != "SCVM") {
        postionerTotalCost *= (posnMat == "Aluminium") ? 1.1 : 1.25
    }
    return postionerTotalCost
}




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