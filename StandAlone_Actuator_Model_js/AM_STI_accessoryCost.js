/**
 * @modified 2026-November-02 - By Ravi Tripathi
 * @returns {float}
 */
function STI_positonerCost(artno, mfgCtr, pressureGauges, RS, M20, pack, CBL, actModel, posnMat, conversionFactorJSON) {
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
        ["SHP_0145", "2003"]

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
    let mfgCurrency = location_currency(mfgCtr)

    let postionerBareCost = parseFloat(positionerCostMap.get(artno))
    let pressureGaugesCost = parseFloat(SHPOptionsMap.get(pressureGauges))
    let remoteSensorCost = parseFloat(SHPOptionsMap.get(RS))
    let M20Cost = (M20 == "Yes") ? parseFloat(SHPOptionsMap.get("M20")) : 0
    let packCost = parseFloat(SHPOptionsMap.get(pack))
    let CBLCost = (CBL == "Yes") ? parseFloat(SHPOptionsMap.get("TTL cable")) : 0

    let postionerTotalCost = postionerBareCost + pressureGaugesCost + remoteSensorCost + M20Cost + packCost + CBLCost
    if (actModel != "SCV" && actModel != "SCVM") {
        postionerTotalCost *= (posnMat == "Aluminium") ? 1.1 : 1.25
    }
    postionerTotalCost = Math.round(currency_conversion("EUR", postionerTotalCost, mfgCurrency, conversionFactorJSON))
    return postionerTotalCost || 0
}

//---------------------------------------------------------------------------------

function STI_DerivativeUnitCost(artno, mfgCtr, conversionFactorJSON) {
    const derivativeUnitCostMap = new Map([
        ["UD001", "77"],
        ["UD002", "77"],
        ["UD003", "77"],
        ["UD004", "77"],
        ["UD005", "77"],
        ["UD006", "77"],
        ["UD007", "77"],
        ["UD008", "180"],
        ["UD009", "77"],
        ["UD010", "77"],
        ["UD011", "77"],
        ["UD012", "77"],
        ["UD013", "77"],
        ["UD014", "77"],
        ["UD015", "77"],
        ["UD016", "180"],
        ["UD017", "77"],
        ["UD018", "77"],
        ["UD019", "77"],
        ["UD020", "77"],
        ["UD021", "180"],
        ["UD022", "77"],
        ["UD023", "77"],
        ["UD024", "180"],
        ["UD025", "77"],
        ["UD026", "77"],
        ["UD027", "77"],
        ["UD028", "77"],
        ["UD029", "180"],
        ["UD030", "77"],
        ["UD031", "77"],
        ["UD032", "180"],
        ["UD033", "77"],
        ["UD034", "180"],
        ["UD035", "77"],
        ["UD036", "77"],
        ["UD037", "180"],
        ["UD038", "77"],
        ["UD039", "180"],
        ["UD040", "77"],
        ["UD041", "180"],
        ["UD042", "77"],
        ["UD043", "77"],
        ["UD044", "180"],
        ["UD045", "77"],
        ["UD046", "180"],
        ["UD047", "180"],
        ["UD048", "77"],
        ["UD049", "77"],
        ["UD050", "180"],
        ["UD051", "77"],
        ["UD052", "77"],
        ["UD053", "180"],
        ["UD054", "180"],
        ["UD055", "77"],
        ["UD056", "77"],
        ["UD057", "180"],
        ["UD058", "77"],
        ["UD059", "77"],
        ["UD060", "180"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let derivativeUnitCost = parseFloat(derivativeUnitCostMap.get(artno))

    derivativeUnitCost = Math.round(currency_conversion("EUR", derivativeUnitCost, mfgCurrency, conversionFactorJSON))
    return derivativeUnitCost || 0
}

//-----------------------------------------------------------------------------------------------------------

function STI_exhaustProtectionSystemCost(artno, mfgCtr, conversionFactorJSON) {
    const exhaustProtectionSystemCostMap = new Map([
        ["SL001", "29"],
        ["SL002", "29"],
        ["SL003", "29"],
        ["SL004", "29"],
        ["SL005", "39"],
        ["SL006", "39"],
        ["SL007", "39"],
        ["SL008", "39"],
        ["SL009", "39"],
        ["SL010", "39"],
        ["SL011", "39"],
        ["SL012", "39"],
        ["SL013", "39"],
        ["SL014", "39"],
        ["SL015", "39"],
        ["SL016", "39"],
        ["SL017", "80"],
        ["SL018", "80"],
        ["SL019", "80"],
        ["SL020", "80"],
        ["SL021", "80"],
        ["SL022", "80"],
        ["SL023", "80"],
        ["SL024", "80"],
        ["SL025", "80"],
        ["SL026", "80"],
        ["SL027", "80"],
        ["SL028", "80"],
        ["SL029", "80"],
        ["SL030", "80"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let exhaustProtectionSystemCost = parseFloat(exhaustProtectionSystemCostMap.get(artno))

    exhaustProtectionSystemCost = Math.round(currency_conversion("EUR", exhaustProtectionSystemCost, mfgCurrency, conversionFactorJSON))
    return exhaustProtectionSystemCost || 0
}

//--------------------------------------------------------------------------------------------

function STI_exhaustRegulatorCost(artno, mfgCtr, conversionFactorJSON) {
    const exhaustRegulatorCostMap = new Map([
        ["ER001", "23"],
        ["ER002", "23"],
        ["ER003", "23"],
        ["ER004", "23"],
        ["ER005", "35"],
        ["ER006", "35"],
        ["ER007", "35"],
        ["ER008", "35"],
        ["ER009", "100"],
        ["ER010", "100"],
        ["ER011", "100"],
        ["ER012", "100"],
        ["ER013", "23"],
        ["ER014", "23"],
        ["ER015", "23"],
        ["ER016", "23"],
        ["ER017", "23"],
        ["ER018", "35"],
        ["ER019", "35"],
        ["ER020", "35"],
        ["ER021", "35"],
        ["ER022", "35"],
        ["ER023", "100"],
        ["ER024", "100"],
        ["ER025", "100"],
        ["ER026", "100"],
        ["ER027", "100"],
        ["ER028", "140"],
        ["ER029", "140"],
        ["ER030", "140"],
        ["ER031", "140"],
        ["ER032", "140"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let exhaustRegulatorCost = parseFloat(exhaustRegulatorCostMap.get(artno))

    exhaustRegulatorCost = Math.round(currency_conversion("EUR", exhaustRegulatorCost, mfgCurrency, conversionFactorJSON))
    return exhaustRegulatorCost || 0
}

//---------------------------------------------------------------------------------------------------------------

function STI_flowControlValveCost(artno, mfgCtr, conversionFactorJSON) {
    const flowControlValveCostMap = new Map([
        ["FCV001", "40"],
        ["FCV002", "41"],
        ["FCV003", "41"],
        ["FCV004", "40"],
        ["FCV005", "41"],
        ["FCV006", "41"],
        ["FCV007", "40"],
        ["FCV008", "41"],
        ["FCV009", "41"],
        ["FCV010", "40"],
        ["FCV011", "41"],
        ["FCV012", "41"],
        ["FCV013", "40"],
        ["FCV014", "41"],
        ["FCV015", "41"],
        ["FCV016", "70"],
        ["FCV017", "70"],
        ["FCV018", "70"],
        ["FCV019", "70"],
        ["FCV020", "70"],
        ["FCV021", "240"],
        ["FCV022", "240"],
        ["FCV023", "240"],
        ["FCV024", "240"],
        ["FCV025", "240"],
        ["FCV026", "70"],
        ["FCV027", "70"],
        ["FCV028", "70"],
        ["FCV029", "70"],
        ["FCV030", "70"],
        ["FCV031", "120"],
        ["FCV032", "120"],
        ["FCV033", "120"],
        ["FCV034", "120"],
        ["FCV035", "120"],
        ["FCV036", "240"],
        ["FCV037", "240"],
        ["FCV038", "240"],
        ["FCV039", "240"],
        ["FCV040", "240"],
        ["FCV041", "240"],
        ["FCV042", "80"],
        ["FCV043", "240"],
        ["FCV044", "80"],
        ["FCV045", "240"],
        ["FCV046", "80"],
        ["FCV047", "240"],
        ["FCV048", "80"],
        ["FCV049", "240"],
        ["FCV050", "80"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let flowControlValveCost = parseFloat(flowControlValveCostMap.get(artno))

    flowControlValveCost = Math.round(currency_conversion("EUR", flowControlValveCost, mfgCurrency, conversionFactorJSON))
    return flowControlValveCost || 0
}

//----------------------------------------------------------------------------------------------------------

function STI_pressureSwitchCost(artno, mfgCtr, conversionFactorJSON) {
    const pressureSwitchCostMap = new Map([
        ["TP001", "145"],
        ["TP002", "35"],
        ["TP003", "35"],
        ["TP004", "145"],
        ["TP005", "35"],
        ["TP006", "35"],
        ["TP007", "145"],
        ["TP008", "35"],
        ["TP009", "35"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let pressureSwitchCost = parseFloat(pressureSwitchCostMap.get(artno))

    pressureSwitchCost = Math.round(currency_conversion("EUR", pressureSwitchCost, mfgCurrency, conversionFactorJSON))
    return pressureSwitchCost || 0
}

//----------------------------------------------------------------------------------------------------------------

function STI_pressureSwitch_3wayCost(artno, mfgCtr, conversionFactorJSON) {
    const pressureSwitch_3wayCostMap = new Map([
        ["AL001", "265"],
        ["AL002", "115"],
        ["AL003", "115"],
        ["AL004", "115"],
        ["AL005", "265"],
        ["AL006", "115"],
        ["AL007", "115"],
        ["AL008", "115"],
        ["AL009", "265"],
        ["AL010", "115"],
        ["AL011", "115"],
        ["AL012", "268"],
        ["AL013", "268"],
        ["AL014", "268"],
        ["AL015", "268"],
        ["AL016", "268"]
    ])

    let mfgCurrency = location_currency(mfgCtr)

    let pressureSwitch_3wayCost = parseFloat(pressureSwitch_3wayCostMap.get(artno))

    pressureSwitch_3wayCost = Math.round(currency_conversion("EUR", pressureSwitch_3wayCost, mfgCurrency, conversionFactorJSON))
    return pressureSwitch_3wayCost || 0
}

function acc_SHP_model(
    posn_FlmProof,
    posn_InSafe,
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

    let lookup_var1 = (posn_FlmProof == "Yes") ? "Flameproof" : "";
    let lookup_var2 = (posn_InSafe == "Yes") ? "Intrinsic Safety" : "";

    let lookup_var3;



    if (lookup_var1 != "") {
        lookup_var3 = lookup_var1 + " - " + accElecRating;
    }
    else if (lookup_var2 != "") {
        lookup_var3 = lookup_var2 + " - " + accElecRating;
    }
    else {
        lookup_var3 = accElecRating;
    }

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
        "1/2'' NPTF": "S",
        "1/4'' NPTF": "R"
    };

    let materialMap = {
        "Aluminium": "A",
        "Stainless Steel": "S"
    };

    let tempRangeMap = {
        "(-40 to 85 degC)": "L",
        "(-55 to 85 degC)": "U"
    };

    let char0 = "SHP";
    let char1 = accElecRatingmap[lookup_var3];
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