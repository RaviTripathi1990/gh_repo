const btgValveResultsCache = new Map()

const evaluationOrderOfFunctions = []
function displayEvaluationOrderOfFunctions() {
    return JSON.stringify(evaluationOrderOfFunctions)
}

/**
 * State constant to help with performance optimization when constraints do not help.
 * If the program is on specified step, the forced commit field passes `1` through loading function.
 * Functions using this inner step check need to implement a simple boolean check for `true`.
 * @see loadOnStepToJsEnv {@link loadOnStepToJsEnv}
 */
const ON_STEP = {
    valve: false,
    last: false
};

/**
 * Use this function with Forced Commit fields, a.k.a. "step triggers".
 * @param {0 | 1} onStepValve
 * @param {0 | 1} onStepLast
 * @returns {"load successful" | "failed to load"}
 */
function loadOnStepToJsEnv(onStepValve, onStepLast) {
    try {
        ON_STEP.valve = onStepValve ? true : false;
        ON_STEP.last = onStepLast ? true : false;
        return "load successful";
    } catch (error) {
        errorAlert(error);
        return "failed to load";
    }
}
//last update: 2024-06-27
//preparation denoted with NOTE
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const COUNTERS = {
    //below are function names
    BTG_diffuserSizingJSON: 0
}


function readCounter(functionName = "") {

    return JSON.stringify(COUNTERS[functionName]) || "error"
}

function getSolverStatusPressureStaging(valveSizingOutputJSON) {


    function extractNumIterations(solverStatusArray) {
        const numIterationsArray = solverStatusArray.map(status => {
            const match = status.match(/Num iteration = (\d+)/);
            return match ? match[1] : null;
        }).filter(Boolean);
        return numIterationsArray;
    }


    try {
        const valveSizingOutput = JSON.parse(valveSizingOutputJSON)
        const solverStatus = valveSizingOutput.DEBUG.output_stagingTBPfixA.solverStatus
        const numIterations = extractNumIterations(solverStatus)
        return JSON.stringify({ numIterations, solverStatus })
    } catch (error) {
        errorAlert(error)
        return "error"
    }

}


//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
function BTG_detailsTrimJSON(technology, strainerHoleSize, strainerArea_regulating, strainerArea_drilled, stroke, pilotStroke, trimTypeBTG, plgSiz, boreSiz, pceHoleSize, boreArea_drilled, pceArea_drilled, cageFactor, boreArea_regulating, pceArea_regulating, deadBand, hasSeatBasket, sceSB_OD, sceSB_ID, sceSB_max_drilled_area, sceSB_hole_size) {

    if (technology !== "BTG") { return BTG_notInitialized() }

    if (!ON_STEP.valve) { return BTG_notInitialized() }

    try {
        let fullStroke = convertToNumber(stroke)
        let pceHoleStroke = fullStroke - pilotStroke - deadBand
        let strainerHoleDia = convertToNumber(strainerHoleSize)
        let strainerAlpha = alphaFromDiameter(strainerHoleDia)
        let pceHoledia = convertToNumber(pceHoleSize)
        let pceAlpha = alphaFromDiameter(pceHoledia)
        let boreDia = convertToNumber(boreSiz)
        let boreAlpha = alphaFromDiameter(boreDia)
        let sceSB_holeDia = convertToNumber(sceSB_hole_size)
        let sceSB_holeAlpha = alphaFromDiameter(sceSB_holeDia)

        let outputObj = {
            initialized: true,
            pceType: trimTypeBTG,//trim
            plgSiz: plgSiz,
            fullStroke: fullStroke, //trim
            pilotStroke: pilotStroke,//trim
            pceHoleStroke: pceHoleStroke,//trim
            deadBand: deadBand,

            hasStrainer: trimTypeBTG.includes("QL") ? true : false,
            strainerHoleDia: strainerHoleDia,
            strainerAlpha: strainerAlpha,
            strainerArea: strainerArea_regulating,
            strainerArea_drilled: strainerArea_drilled,

            pceHoleDia: pceHoledia,
            pceAlpha: pceAlpha,
            pceArea_drilled: pceArea_drilled,
            pceArea: pceArea_regulating * cageFactor, //alpha multiplied inside the valve sizing code (legacy approach)

            boreDia: boreDia,
            boreAlpha: boreAlpha,
            boreArea_drilled: boreArea_drilled,
            boreArea: boreArea_regulating,

            hasSeatBasket: (hasSeatBasket === "Yes") ? true : false,
            seatBasketOD: sceSB_OD,
            seatBasketID: sceSB_ID,
            sceSB_holeDia: sceSB_holeDia,
            sceSB_holeAlpha: sceSB_holeAlpha,
            seatBasketArea_maxDrilled: sceSB_max_drilled_area,
        }

        return JSON.stringify(outputObj)

    } catch (error) {
        errorAlert(error)
        return BTG_notInitialized()
    }
}



function BTG_detailsValveJSON(technology, model, modelVariantBTG, bodyID, bodyThk_ASME_B1634, outletID, outletThk,
    flowDirection, stages, sceS1_hole_size, sceS2_hole_size, sceS3_hole_size, sceS1_OD, sceS2_OD, sceS3_OD,
    sceS1_maxArea, sceS2_maxArea, sceS3_maxArea, hasSeatBasket, sacrifTrimKitUserChoice) {


    //NOTE break this into two specific funcs: valve detailsValve, trim detailsValve.
    //this is to assure resusability of trim detailsValve for run trim and sacrificial trim

    //detailsValve valve will only have "has seat basket", trim will have the rest + has seat basket
    if (technology !== "BTG") { return BTG_notInitialized() }
    try {


        let outputObj = {
            initialized: true,
            model: model,
            modelVariantBTG: modelVariantBTG,
            desuperheater: null, //used for length calc of outlet and expander (if DAM-E) //NOTE obsolete this
            bodyID: bodyID,
            bodyThk_ASME_B1634: bodyThk_ASME_B1634,
            bodyOD: bodyID + 2 * bodyThk_ASME_B1634,
            outletID: outletID,
            outletThk: outletThk,
            outletOD: outletID + 2 * outletThk,

            flowDirection: flowDirection,
            hasSeatBasket: (hasSeatBasket === "Yes") ? true : false,

            sacrifTrimKitUserChoice: sacrifTrimKitUserChoice,

            sceStages: stages,
            prtQty: convertToNumber(stages) + ((hasSeatBasket === "Yes") ? 1 : 0),

            diffuserPrtQty: convertToNumber(stages),
            sceS1_holeDia: convertToNumber(sceS1_hole_size),
            sceS2_holeDia: convertToNumber(sceS2_hole_size),
            sceS3_holeDia: convertToNumber(sceS3_hole_size),
            sceS1_holeAlpha: alphaFromDiameter(convertToNumber(sceS1_hole_size)),
            sceS2_holeAlpha: alphaFromDiameter(convertToNumber(sceS2_hole_size)),
            sceS3_holeAlpha: alphaFromDiameter(convertToNumber(sceS3_hole_size)),
            sceS1_OD: sceS1_OD,
            sceS2_OD: sceS2_OD,
            sceS3_OD: sceS3_OD,
            diffuserOD: Math.max(sceS1_OD * 1, sceS2_OD * 1, sceS3_OD * 1),
            sceS1_maxArea: sceS1_maxArea,
            sceS2_maxArea: sceS2_maxArea,
            sceS3_maxArea: sceS3_maxArea,
        }

        return JSON.stringify(outputObj)
    } catch (error) {
        errorAlert(error)
        return BTG_notInitialized()
    }
}

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------

function BTG_prtSizingJSON(inputsJSON, condsJSON, detailsValveJSON, detailsTrimJSON) {

    try {
        //---steps:
        //  ) parse & check
        //  ) declarations
        //  ) calculate areas of seat basket and PRT
        //  ) build output

        // variable naming convetions:
        // snake_case: output to TC attributes
        // camelCase: internal use 

        //parse & check
        let inputs = JSON.parse(inputsJSON)
        let isApplyReq = (inputs.apply_req == "Apply Requirements") ? true : false

        if (isApplyReq) {
            var conds = JSON.parse(condsJSON)
            var num_conds = inputs.num_conds
            for (let i = 0; i < num_conds; i++) { if (conds[i].condcheck == 0) { return BTG_notInitialized() } }
        }

        let detailsValve = JSON.parse(detailsValveJSON)
        if (detailsValve.initialized === false) { return BTG_notInitialized() }

        let detailsTrim = JSON.parse(detailsTrimJSON)
        if (detailsTrim.initialized === false) { return BTG_notInitialized() }

        COUNTERS.BTG_diffuserSizingJSON++

        //---units - user-selected & internal units for calculation
        let user_unit_massflow = inputs.unit_massflow
        let user_unit_pressure = inputs.unit_pressure
        let user_unit_temperature = inputs.unit_temperature

        let unit_mass = 47 // kg/h (46 for kg/s)
        let unit_p = 59 // PaA
        let unit_t = 85 // degK

        //---initialize geometry variables of selected hardware
        let { prtQty, flowDirection, model, sceS1_maxArea, sceS2_maxArea, sceS3_maxArea, sceS1_holeAlpha, sceS2_holeAlpha, sceS3_holeAlpha, hasSeatBasket } = detailsValve;
        let { pceArea, pceAlpha, boreArea, boreAlpha, sceSB_holeDia, sceSB_holeAlpha, seatBasketArea_maxDrilled } = detailsTrim;

        if (prtQty > 4 || prtQty == 0) { throw new Error(`Unsupported number of PR tubes (seat basket + diffuser): ${prtQty}`) }
        if (prtQty == 1 && hasSeatBasket) { throw new Error(`Unsupported combination: Only seat basket, no diffuser`) }

        const alphaTotal = getAlphaTotal()
        const geometryFactory = getGeometryFactory(model)

        //---output variables
        let sceSB_area = 0; let sceSB_area_drilled = 0
        let sceS1_area = 0; let sceS1_area_drilled = 0
        let sceS2_area = 0; let sceS2_area_drilled = 0
        let sceS3_area = 0; let sceS3_area_drilled = 0

        //---determine pressure reducing areas of diffuser pr tubes.
        //---QC (Quick Configuration): user input, default estimation is based on bore size and qty of stages.
        //---AR (Apply Requirements): based on BTG rules, cage pressure and pressure inside the first PR tube are estimated and PRT area sizes calculated. MaxKv case is used.

        if (!isApplyReq) { //"Quick configuration"
            const expansionRatios = {
                //stage ratios in flow direction order
                1: [1.8, 0, 0, 0],
                2: [1.8, 1.8 * 1.3, 0, 0],
                3: [1.8, 1.8 * 1.3, 1.8 * 1.3 * 1.3, 0],
                4: [1.8, 1.8 * 1.3, 1.8 * 1.3 * 1.3, 1.8 * 1.3 * 1.3 * 1.3]
            }

            let extraPrt = (hasSeatBasket) ? 1 : 0

            sceSB_area = (hasSeatBasket) ? roundResult(boreArea * expansionRatios[prtQty][0], 0) : 0
            sceS1_area = roundResult(boreArea * expansionRatios[prtQty][0 + extraPrt], 0)
            sceS2_area = roundResult(boreArea * expansionRatios[prtQty][1 + extraPrt], 0)
            sceS3_area = roundResult(boreArea * expansionRatios[prtQty][2 + extraPrt], 0)

        } else { //"Apply Requirements"

            //---inner helper function for unit conversion
            const convertIfNeeded = function (applyReq, checkCond, conversionType, originalValue, userUnit, targetUnit) {
                if (!applyReq || checkCond !== 1) {
                    return 0;
                } else if (userUnit !== targetUnit) {
                    return unitconvert(conversionType, originalValue, userUnit, targetUnit);
                } else {
                    return originalValue;
                }
            }

            let steam_mass1 = [], steam_p1 = [], steam_t1 = [], steam_p2 = [], steam_t2iso = [], condcheck = [];
            for (let i = 0; i < num_conds; i++) {
                condcheck[i] = conds[i].condcheck;
                steam_mass1[i] = convertIfNeeded(isApplyReq, condcheck[i], "mass flow", conds[i].steam_mass1, user_unit_massflow, unit_mass);
                steam_p1[i] = convertIfNeeded(isApplyReq, condcheck[i], "pressure", conds[i].steam_p1, user_unit_pressure, unit_p);
                steam_p2[i] = convertIfNeeded(isApplyReq, condcheck[i], "pressure", conds[i].steam_p2, user_unit_pressure, unit_p);
                steam_t1[i] = convertIfNeeded(isApplyReq, condcheck[i], "temperature", conds[i].steam_t1, user_unit_temperature, unit_t);
                steam_t2iso[i] = convertIfNeeded(isApplyReq, condcheck[i], "temperature", conds[i].steam_t2iso, user_unit_temperature, unit_t);
            }

            //---determine governing case for valve sizing based on max Kv case. 
            var Kvi = []
            for (let i = 0; i < num_conds; i++) {
                Kvi[i] = getSteamKv(steam_mass1[i], steam_p1[i], steam_t1[i], steam_p2[i])
            }
            var KvMax = Math.max.apply(null, Kvi)
            var isc = Kvi.indexOf(KvMax) //index sizing case

            //---calculate total valve flow area A0 (legacy approach)
            var A0i = getFlowArea(steam_mass1[isc], steam_p1[isc], steam_t1[isc], steam_p2[isc], alphaTotal);

            //---get pressure inside the pce (cage or QL plug) & estimate pressure inside the 1st prt (legacy approach)
            var pPce = setCagePressure(flowDirection, A0i, 1, A0i, 0.82, steam_mass1[isc], steam_p1[isc], steam_t1[isc], steam_p2[isc], steam_t2iso[isc], geometryFactory)
            var initEstOut = getInitialEstimates(model, flowDirection, boreArea, boreAlpha, pceArea, pceAlpha, steam_mass1[isc], steam_p1[isc], steam_t1[isc], steam_p2[isc], steam_t2iso[isc], pPce)

            //get corrected cage pressure (legacy approach)
            pPce = initEstOut.pi1
            let pPrt1 = initEstOut.pi2

            //---determine pressure reducing areas of seat basket and diffuser pr tubes.
            var prtAreaObj = {} //object for function return 
            if (prtQty == 1) {

                prtAreaObj = getAreaOnePrt(steam_mass1[isc], steam_p1[isc], steam_t1[isc], pPce, pPrt1, steam_p2[isc], model, sceS1_holeAlpha)
                sceS1_area = prtAreaObj.area1

            } else if (prtQty == 2) {
                prtAreaObj = getAreaTwoPrt(steam_mass1[isc], steam_p1[isc], steam_t1[isc], pPce, pPrt1, steam_p2[isc], model, sceS1_holeAlpha, sceS2_holeAlpha)
                if (hasSeatBasket) {
                    sceSB_area = prtAreaObj.area1
                    sceS1_area = prtAreaObj.area2
                } else {
                    sceS1_area = prtAreaObj.area1
                    sceS2_area = prtAreaObj.area2
                }

            } else if (prtQty == 3 || prtQty == 4) {
                prtAreaObj = getAreaThreePrt(steam_mass1[isc], steam_p1[isc], steam_t1[isc], pPce, pPrt1, steam_p2[isc], model, sceS1_holeAlpha, sceS2_holeAlpha, sceS3_holeAlpha)
                if (hasSeatBasket) {
                    sceSB_area = prtAreaObj.area1
                    sceS1_area = prtAreaObj.area2
                    sceS2_area = prtAreaObj.area3
                    if (prtQty == 4) {
                        sceS3_area = prtAreaObj.area3 * Math.pow(boreArea, sceSB_area * sceS1_area * sceS2_area, 1 / 4) //geometric mean
                    }
                } else {
                    sceS1_area = prtAreaObj.area1
                    sceS2_area = prtAreaObj.area2
                    sceS3_area = prtAreaObj.area3
                }
            }

        }

        //---area shall not be more than max allowed: when valve is undersized valve, appropriate warnings are shown.
        sceSB_area_drilled = (hasSeatBasket) ? Math.min(sceSB_area / sceSB_holeAlpha, seatBasketArea_maxDrilled) : 0
        sceS1_area_drilled = Math.min(sceS1_area / sceS1_holeAlpha, sceS1_maxArea)
        sceS2_area_drilled = Math.min(sceS2_area / sceS2_holeAlpha, sceS2_maxArea)
        sceS3_area_drilled = Math.min(sceS3_area / sceS3_holeAlpha, sceS3_maxArea)

        //note: output shall be in mm2 and number of significant digits is controlled on field level.
        let outputObj = {
            initialized: true,
            sceSB_area_drilled: roundResult(sceSB_area_drilled, 0),
            sceS1_area_drilled: roundResult(sceS1_area_drilled, 0),
            sceS2_area_drilled: roundResult(sceS2_area_drilled, 0),
            sceS3_area_drilled: roundResult(sceS3_area_drilled, 0),
            DEBUG: prtAreaObj,
        }

        return JSON.stringify(outputObj)

    } catch (error) {
        errorAlert(error)
        return BTG_notInitialized()
    }

}
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//functions to exctract calculated area and assign it as default valueto user-input fields

// NOTE: only the drilled areas shall remain
// two options should exist for user entry: area or hole qty
//or maybe three: area in mm2, area in in2, hole qty
function BTG_seatBasketAreaDrilled(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceSB_area_drilled : 0 }
function BTG_diffuserAreaDrilledS1(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS1_area_drilled : 0 }
function BTG_diffuserAreaDrilledS2(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS2_area_drilled : 0 }
function BTG_diffuserAreaDrilledS3(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS3_area_drilled : 0 }






//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//function to "override" calculated areas by user-entries to area fields (floats)
//calculates remaining properties of diffuser

//NOTE drilling area here...

function BTG_prtSizingAfterUserInputJSON(detailsValveJSON, detailsTrimJSON, sceSB_area_drilled_user = 0, sceS1_area_drilled_user = 0, sceS2_area_drilled_user = 0, sceS3_area_drilled_user = 0) {
    evaluationOrderOfFunctions.push("BTG_prtSizingAfterUserInputJSON")
    //NOTE include seat basket logic

    //this is passed to function BTG_sizingJSON
    //reason: tacton has problems with int and float number fields that may change and this scenario happends when step changes to next.

    try {
        var detailsValve = JSON.parse(detailsValveJSON)
        if (detailsValve.initialized === false) { return BTG_notInitialized() }
        var detailsTrim = JSON.parse(detailsTrimJSON)
        if (detailsTrim.initialized === false) { return BTG_notInitialized() }

        //---initialize geometry variables of selected hardware
        const {
            model,
            outletID,
            diffuserPrtQty,
            sceS1_OD,
            sceS2_OD,
            sceS3_OD,
            sceS1_maxArea,
            sceS2_maxArea,
            sceS3_maxArea,
            sceS1_holeDia,
            sceS2_holeDia,
            sceS3_holeDia,
        } = detailsValve;

        const { boreArea, hasSeatBasket, sceSB_holeDia, seatBasketArea_maxDrilled } = detailsTrim


        //---cap the user input by max possible area
        let sceSB_area_drilled = (hasSeatBasket) ? Math.min(sceSB_area_drilled_user, seatBasketArea_maxDrilled) : 0
        let sceS1_area_drilled = Math.min(sceS1_area_drilled_user, sceS1_maxArea)
        let sceS2_area_drilled = Math.min(sceS2_area_drilled_user, sceS2_maxArea)
        let sceS3_area_drilled = Math.min(sceS3_area_drilled_user, sceS3_maxArea)


        //NOTE I would refactor this section

        //---determine qty of holes
        let sceSB_holeQty = (hasSeatBasket) ? getHoleQty(sceSB_area_drilled, sceSB_holeDia) : 0
        let sceS1_holeQty = getHoleQty(sceS1_area_drilled, sceS1_holeDia)
        let sceS2_holeQty = getHoleQty(sceS2_area_drilled, sceS2_holeDia)
        let sceS3_holeQty = getHoleQty(sceS3_area_drilled, sceS3_holeDia)

        //---correction of area to match number of holes
        sceSB_area_drilled = (hasSeatBasket) ? roundNumber(sceSB_holeQty * circleArea(sceSB_holeDia), 3) : 0
        sceS1_area_drilled = roundNumber(sceS1_holeQty * circleArea(sceS1_holeDia), 3)
        sceS2_area_drilled = roundNumber(sceS2_holeQty * circleArea(sceS2_holeDia), 3)
        sceS3_area_drilled = roundNumber(sceS3_holeQty * circleArea(sceS3_holeDia), 3)

        //---expansion ratios of drilled areas
        let drilledAreas = [sceS1_area_drilled, sceS2_area_drilled, sceS3_area_drilled]
        if (hasSeatBasket) drilledAreas.unshift(sceSB_area_drilled)
        drilledAreas.unshift(boreArea)

        let expansionRatios = []
        for (let jj = 0; jj < drilledAreas.length - 1; jj++) {
            expansionRatios.push(drilledAreas[jj + 1] / drilledAreas[jj])
        }
        expansionRatios = expansionRatios.map(x => (x === Infinity || x === -Infinity || isNaN(x) ? 0 : roundNumber(x, 4)))

        //---thickness of each PRT
        const standardThickness = function (prtOD_mm) {
            let stdThk = 0
            if (prtOD_mm == 0) { return 0 }
            //thicknesses are valid for ASTM/ASME materials.
            if (prtOD_mm < 90) { stdThk = 7.62 }
            else if (prtOD_mm < 120) { stdThk = 11.13 }
            else if (prtOD_mm < 500) { stdThk = 12.7 }
            else { stdThk = 16 }
            return Math.round(stdThk * 10) / 10
        }

        let sceS1_thk = standardThickness(sceS1_OD)
        let sceS2_thk = standardThickness(sceS2_OD)
        let sceS3_thk = standardThickness(sceS3_OD)

        //---ID of each PRT
        let sceS1_ID = sceS1_OD - 2 * sceS1_thk
        let sceS2_ID = sceS2_OD - 2 * sceS2_thk
        let sceS3_ID = sceS3_OD - 2 * sceS3_thk

        //---diffuser length & bottom plate: calculated from support pipe
        const arrDiffuserHoleQty = [0, sceS1_holeQty, sceS2_holeQty, sceS3_holeQty]
        const arrDiffuserHoleDia = [0, sceS1_holeDia, sceS2_holeDia, sceS3_holeDia]
        const arrBottomPlateThk = [0, 35, 60, 80]


        let supportPipeOD = Math.max(sceS1_OD, sceS2_OD, sceS3_OD)
        let supportPipeID = Math.max(sceS1_ID, sceS2_ID, sceS3_ID)
        let supportPipeHoleQty = arrDiffuserHoleQty[diffuserPrtQty]
        let supportPipeHoleDia = arrDiffuserHoleDia[diffuserPrtQty]
        let bottomPlateThk = arrBottomPlateThk[diffuserPrtQty]

        let circumference = Math.PI * ((supportPipeOD + supportPipeID) / 2)
        let spacing = 1.75 * supportPipeHoleDia
        let holesPerCircle = Math.floor(circumference / spacing / 4) * 4 //must be divisible by 4
        let circles = supportPipeHoleQty / holesPerCircle
        let minAxialSpace = Math.tan(45 * (Math.PI / 180)) * spacing
        let patternLength = roundPrecised(circles * minAxialSpace, 0)
        let extraLengthUpstreamSide = 30
        let extraLengthDownstreamSide = 30
        let diffuserLength = extraLengthUpstreamSide + patternLength + extraLengthDownstreamSide + bottomPlateThk

        let bottomPlateOD = supportPipeOD

        //---calculate outlet length
        let outletLength = 0
        if (model == "VLR" || model == "VLR3") {
            outletLength = roundPrecised(diffuserLength + 300, 0)
        } else if (model == "VLB" || model == "VLB3") {
            //DSS-3008
            let distanceA = (outletID - supportPipeOD) / 2
            let distanceB // nozzle penetration distance
            if (distanceA < 100) { distanceB = 30; }
            else if (distanceA >= 100 && distanceA < 150) { distanceB = 50; }
            else if (distanceA >= 150 && distanceA < 200) { distanceB = 90; }
            else if (distanceA >= 200 && distanceA < 250) { distanceB = 120; }
            else if (distanceA >= 250 && distanceA < 470) { distanceB = 150; }
            else { distanceB = 200; }
            let X_NozzleStud = distanceB * Math.tan((30 * Math.PI) / 180) // distance of nozzle tip from PRT end plate; 30deg angle in radians
            X_NozzleStud = Math.min(250, X_NozzleStud)
            X_NozzleStud = Math.max(100, X_NozzleStud)
            let Lout = 200
            outletLength = roundPrecised(diffuserLength + X_NozzleStud + Lout, 0)
        } else {
            throw new Error("Unsupported valve model for outlet calculation: model:" + model)
        }

        //---output
        let outputObj = {
            initialized: true,
            sceSB_area_drilled,
            sceS1_area_drilled,
            sceS2_area_drilled,
            sceS3_area_drilled,
            expansionRatios,

            //NOTE refactor stuff below this
            sceSB_holeQty,
            sceS1_holeQty,
            sceS2_holeQty,
            sceS3_holeQty,

            sceS1_ID,
            sceS2_ID,
            sceS3_ID,
            sceS1_thk,
            sceS2_thk,
            sceS3_thk,
            bottomPlateOD,
            bottomPlateThk,
            diffuserLength,
            outletLength,
        }

        return JSON.stringify(outputObj)

    } catch (error) {
        errorAlert(error)
        return BTG_notInitialized()
    }
}

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
function BTG_trimInUsePerCondsJSON(sacrifTrimKitUserChoice, trimInUseListValues) {
    try {
        const listValuesUserSelection = trimInUseListValues.slice();

        let listValues = trimInUseListValues.slice();
        let listNames = listValues.map(value => {
            if (value === 1) {
                return "sacrificial";
            } else if (value === 0) {
                return "operational";
            } else {
                throw new Error(`Invalid named domain value: ${value}. Review the domain and update the code.`);
            }
        });

        // When user already commits to some selection per condition but then decides to change it, the instructions to sizing functions must be reset
        if (sacrifTrimKitUserChoice === "No Sacrificial Trim") {
            listValues = listValues.map(() => 1);
        }

        return JSON.stringify({
            initialized: true,
            sacrifTrimKitUserChoice: sacrifTrimKitUserChoice,
            listValuesUserSelection: listValuesUserSelection,
            listNames: listNames,
            listValues: listValues
        });
    } catch (error) {
        errorAlert(error);
        return BTG_notInitialized();
    }
}



/**
 * Used for creating a pressure staging array.
 * 
 * @param {Number} p1 - Valve inlet steam pressure in barA.
 * @param {Number} p2 - Valve outlet steam pressure in barA.
 * @param {Number} qtyStagesTotal - Total number of pressure reducing stages.
 * @param {Number} pceStageIndex - Index for pressure control equipment stage (0 or 1).
 * @returns {Number[]} Array of pressure values in barA. The first element is p1, the last element is p2, and the intermediate elements represent the pressures between each pressure reducing stage.
 * 
 * @throws Will throw an error if p1 is not greater than p2.
 * @throws Will throw an error if pceStageIndex is not 0 or 1.
 * 
 * ---
 * Use cases: 
 * - Initialization for *Solver* function **Risolvi()**
 * - *Quick Configuration* setting, *Sacrificial Trim* sizing when no operating case is selected.
 */
function initializePressureStagingArray(p1, p2, qtyStagesTotal, pceStageIndex) {
    if (p1 <= p2) {
        throw new Error("p1 must be greater than p2");
    }

    if (pceStageIndex !== 0 && pceStageIndex !== 1) {
        throw new Error(`Initialization function needs to be revised, pceStageIndex must be 0 || 1. pceStageIndex: ${pceStageIndex}`);
    }

    const pc = (p2 / p1 > 0.26) ? (p1 + p2) / 2 : p1 * 0.63;
    const pStaging = new Array(qtyStagesTotal + 1).fill(0);

    pStaging[0] = p1;
    pStaging[qtyStagesTotal] = p2;

    if (pceStageIndex === 0) {
        pStaging[1] = pc;
    } else if (pceStageIndex === 1) {
        pStaging[2] = pc;
        pStaging[1] = p1 - (p1 - pc) * 0.15;
    }

    const remainingStages = qtyStagesTotal - (pceStageIndex === 0 ? 2 : 3);
    const startIdx = pceStageIndex === 0 ? 2 : 3;
    const step = (pc - p2) / (remainingStages + 1);

    for (let i = 0; i < remainingStages; i++) {
        pStaging[startIdx + i] = pc - (step * (i + 1));
    }

    //throw new Error(JSON.stringify({pStaging,p1, p2, qtyStagesTotal, pceStageIndex,pc,remainingStages,startIdx,step})) //ok
    return pStaging;
}


//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
function BTG_sizingJSON(inputsJSON, condsJSON, designDataJSON, detailsValveJSON, detailsTrimJSON, detailsSacrificialTrimJSON, pceCurveJSON, pceCurveSacrificialJSON, prtUserJSON, trimInUsePerCondsJSON) { //NOTE add two new args: trimDetailsJSON, forForCondsJSON (or similar naming)
    evaluationOrderOfFunctions.push("BTG_sizingJSON")
    //NOTE this function will be used twice: for run trim and for sacrificial trim
    // it needs to accept array of operating cases to run for: with run trim and with sacrificial trim
    // user will choose which trim to use for given operating case... this is to ensure optimized for runnign for specific cases only, not doubling the required the run time
    // a similar strategy was applied for desuperheating, where selected condition had to be evaluated in detail as "advanced" EDME evaluation, same function reused for two different use cases.

    //NOTE calc noise will be done in the same way as this fucntion.

    const DEBUG = {}

    //measuring performance
    let startTime = new Date()
    let endTime
    let timeDiff

    try {

        //---steps:
        //  ) parse & check
        //  ) declarations & unit conversions
        //  ) arrays for intermediate calc
        //  ) calculate areas of PRT (seat basket and diffuser)
        //  ) calculate pressure staging (p,T,rho) for each case (Apply Req only)
        //  ) capacity from max flow case @ 100% open pce. (Apply Req only)
        //  ) stroke for each case (Apply Req only)
        //  ) convert back to user units (Apply Req only)
        //  ) round ((Apply Req only)
        //  ) build output

        // variable naming convetions:
        // snake_case: output to TC attributes
        // camelCase: internal use 
        //=== step: 0
        //parse & check: QC: continue; AR: all operating cases must be properly filled (condcheck==1) to continue; 
        const inputs = JSON.parse(inputsJSON)
        const isApplyReq = (inputs.apply_req == "Apply Requirements") ? true : false

        const conds = JSON.parse(condsJSON)
        const num_conds = inputs.num_conds
        for (let i = 0; i < num_conds; i++) { if (conds[i].condcheck == 0 && isApplyReq === true) { return BTG_notInitialized() } }


        const detailsValve = JSON.parse(detailsValveJSON)
        if (detailsValve.initialized === false) { return BTG_notInitialized() }

        const detailsOperationalTrim = JSON.parse(detailsTrimJSON)
        if (detailsOperationalTrim.initialized === false) { return BTG_notInitialized() }

        const detailsSacrificialTrim = JSON.parse(detailsSacrificialTrimJSON)
        if (detailsSacrificialTrim.initialized === false) { return BTG_notInitialized() }

        const prtSizing = JSON.parse(prtUserJSON)
        if (prtSizing.initialized === false) { return BTG_notInitialized() }

        const trimInUsePerConds = JSON.parse(trimInUsePerCondsJSON)
        if (trimInUsePerConds.initialized === false) { return BTG_notInitialized() }

        const designData = JSON.parse(designDataJSON)

        const cacheKey = [inputsJSON, condsJSON, designDataJSON, detailsValveJSON, detailsTrimJSON, detailsSacrificialTrimJSON, pceCurveJSON, pceCurveSacrificialJSON, prtUserJSON, trimInUsePerCondsJSON].join("+")

        if (btgValveResultsCache.has(cacheKey)) {
            return btgValveResultsCache.get(cacheKey)
        }

        DEBUG.funcInput = {
            detailsOperationalTrim,
            detailsSacrificialTrim
        }

        //=== step: 1
        //---units - user-selected & internal units for calculation
        const user_unit_massflow = inputs.unit_massflow;
        const user_unit_pressure = inputs.unit_pressure;
        const user_unit_temperature = inputs.unit_temperature;
        const user_unit_enthalpy = inputs.unit_enthalpy;
        const user_unit_density = inputs.unit_density;
        const user_unit_capacity = inputs.unit_capacity;
        const user_unit_velocity = inputs.unit_velocity;
        const user_unit_length = inputs.unit_length;

        const unit_mass = 47 // kg/h (46 for kg/s)
        const unit_p = 59 // PaA
        const unit_t = 85 // degK
        const unit_h = 14 // kJ/kg
        const unit_d = 7 // kg/m3
        const unit_cap = 5 // Kv
        const unit_c = 91 // m/s
        const unit_length = 31 // m
        const unit_s = 17 // kJ/kg/degC

        const convertIfNeeded = function (applyReq, condCheck, conversionType, originalValue, userUnit, targetUnit) {
            if (!applyReq || condCheck !== 1) {
                return 0;
            } else if (userUnit !== targetUnit) {
                return unitconvert(conversionType, originalValue, userUnit, targetUnit);
            } else {
                return originalValue;
            }
        }

        let steam_mass1 = [], steam_mass1_kgs = [], steam_p1 = [], steam_t1 = [], steam_h1 = [], steam_d1 = [], steam_p2 = [], steam_t2iso = [], water_mass1_kgs = [], condcheck = [];
        for (let i = 0; i < num_conds; i++) {
            condcheck[i] = conds[i].condcheck;
            steam_mass1[i] = convertIfNeeded(isApplyReq, condcheck[i], "mass flow", conds[i].steam_mass1, user_unit_massflow, unit_mass);
            steam_mass1_kgs[i] = convertIfNeeded(isApplyReq, condcheck[i], "mass flow", conds[i].steam_mass1, user_unit_massflow, 46);
            steam_p1[i] = convertIfNeeded(isApplyReq, condcheck[i], "pressure", conds[i].steam_p1, user_unit_pressure, unit_p);
            steam_p2[i] = convertIfNeeded(isApplyReq, condcheck[i], "pressure", conds[i].steam_p2, user_unit_pressure, unit_p);
            steam_t1[i] = convertIfNeeded(isApplyReq, condcheck[i], "temperature", conds[i].steam_t1, user_unit_temperature, unit_t);
            steam_t2iso[i] = convertIfNeeded(isApplyReq, condcheck[i], "temperature", conds[i].steam_t2iso, user_unit_temperature, unit_t);
            steam_h1[i] = convertIfNeeded(isApplyReq, condcheck[i], "enthalpy", conds[i].steam_h1, user_unit_enthalpy, unit_h);
            steam_d1[i] = convertIfNeeded(isApplyReq, condcheck[i], "density", conds[i].steam_d1, user_unit_density, unit_d);
            water_mass1_kgs[i] = convertIfNeeded(isApplyReq, condcheck[i], "mass flow", conds[i].water_mass1, user_unit_massflow, 46);
        }

        //---initialize geometry variables of selected hardware
        const {
            model,
            diffuserPrtQty,
            sacrifTrimKitUserChoice,
        } = detailsValve

        const alphaTotal = getAlphaTotal() // VLB|VLR, VLB3|VLR3
        const geometryFactory = getGeometryFactory(model) // VLB|VLR & VLB3|VLR3 = 1, VST-SE = 0.8

        const injectionPlaneArea = circleArea(detailsValve.outletID) / 1e6 //convert to m2
        const annularArea = (circleArea(detailsValve.outletID) - circleArea(detailsValve.diffuserOD)) / 1e6 //convert to m2

        //================================================================ step: 3
        //calculate parameters of steam at each stage, mach in bore and annulus, kp at injection
        //determine pressure ratio per each stage
        //push full pressure staging (pressures @ inlet-valve stages-outlet) for each case; required for noise input.
        const stagingPerSelectedTrim = {
            operational: {
                holeDiameters: [],
                alphas: [],
                areas: [],
                qtyStagesTotal: undefined,
                qtyPrtTotal: undefined,
                cageIndex: undefined
            },
            sacrificial: {
                holeDiameters: [],
                alphas: [],
                areas: [],
                qtyStagesTotal: undefined,
                qtyPrtTotal: undefined,
                cageIndex: undefined
            },
            trimInUsePerConds: trimInUsePerConds.listNames,
        }

        const assignValuesToStagingPerSelectedTrim = function (detailsTrim, detailsValve, prtSizing, stagingPerSelectedTrim, trimInUseChoice) {

            const trimChoice = trimInUseChoice.toLowerCase()
            if (!["operational", "sacrificial"].includes(trimChoice)) { throw new Error(`Invalid name for 'trimInUse': ${trimChoice}`) }

            const {
                hasStrainer, hasSeatBasket, strainerHoleDia, strainerAlpha, strainerArea, pceHoleDia, pceAlpha, pceArea, boreDia, boreAlpha, boreArea, sceSB_holeDia, sceSB_holeAlpha,
            } = detailsTrim
            const {
                sceSB_area_drilled, sceS1_area_drilled, sceS2_area_drilled, sceS3_area_drilled
            } = prtSizing
            const {
                diffuserPrtQty, sceS1_holeDia, sceS2_holeDia, sceS3_holeDia, sceS1_holeAlpha, sceS2_holeAlpha, sceS3_holeAlpha
            } = detailsValve

            let holeDiameters = [], alphas = [], areas = []

            const addValues = (holeDia, alpha, area) => {
                holeDiameters.push(holeDia)
                alphas.push(alpha)
                areas.push(area)
            }

            if (hasStrainer) {
                addValues(strainerHoleDia, strainerAlpha, strainerArea)
            }
            addValues(pceHoleDia, pceAlpha, pceArea)
            addValues(boreDia, boreAlpha, boreArea)
            if (hasSeatBasket) {
                addValues(sceSB_holeDia, sceSB_holeAlpha, sceSB_area_drilled)
            }
            if (diffuserPrtQty > 0) {
                addValues(sceS1_holeDia, sceS1_holeAlpha, sceS1_area_drilled)
            }
            if (diffuserPrtQty > 1) {
                addValues(sceS2_holeDia, sceS2_holeAlpha, sceS2_area_drilled)
            }
            if (diffuserPrtQty > 2) {
                addValues(sceS3_holeDia, sceS3_holeAlpha, sceS3_area_drilled)
            }

            stagingPerSelectedTrim[trimChoice].holeDiameters = holeDiameters
            stagingPerSelectedTrim[trimChoice].alphas = alphas
            stagingPerSelectedTrim[trimChoice].areas = areas

            let qtyStagesTotal = diffuserPrtQty + 2
            if (hasStrainer) { qtyStagesTotal++ }
            if (hasSeatBasket) { qtyStagesTotal++ }

            stagingPerSelectedTrim[trimChoice].qtyStagesTotal = qtyStagesTotal
            stagingPerSelectedTrim[trimChoice].qtyPrtTotal = (hasSeatBasket) ? diffuserPrtQty + 1 : diffuserPrtQty
            stagingPerSelectedTrim[trimChoice].cageIndex = (hasStrainer) ? 1 : 0
        }

        assignValuesToStagingPerSelectedTrim(detailsOperationalTrim, detailsValve, prtSizing, stagingPerSelectedTrim, "operational")
        assignValuesToStagingPerSelectedTrim(detailsSacrificialTrim, detailsValve, prtSizing, stagingPerSelectedTrim, "sacrificial")

        DEBUG.stagingPerSelectedTrim = stagingPerSelectedTrim

        //throw new Error("See DEBUG")



        let steam_pi0 = [], steam_ti0 = [], steam_di0 = [], arr_pstg0_ratio = [] // strainer (BTCQL only)
        let steam_pi1 = [], steam_ti1 = [], steam_di1 = [], arr_pstg1_ratio = [] // pce
        let steam_pi2 = [], steam_ti2 = [], steam_di2 = [], arr_pstg2_ratio = [], steam_mi2 = [] //bore
        let steam_pi3 = [], steam_ti3 = [], steam_di3 = [], arr_pstg3_ratio = [] // seat basket prt
        let steam_pi4 = [], steam_ti4 = [], steam_di4 = [], arr_pstg4_ratio = [] // 1st diffuser prt
        let steam_pi5 = [], steam_ti5 = [], steam_di5 = [], arr_pstg5_ratio = [] // 2nd diffuser prt
        let steam_pi6 = [], steam_ti6 = [], steam_di6 = [], arr_pstg6_ratio = [] // 3rd diffuser prt
        let steam_ann_d = [], steam_ann_c = [], steam_ann_cs = [], steam_ann_m = [] //annular section - steam_t2iso, steam_p2 belong here too
        let steam_inj_d = [], steam_inj_c = [] //injection orth. plane - steam_t2iso, steam_p2 belong here too
        let steam_inj_kp = [] //kinetic pressure (KE in Pascals), used for preliminary warninga
        //let pce_area_req = [], pce_utilization = []

        let pStageAllCases = [] // noise inputsa
        let pceAreaPercent = [] // cage openings at each operating case. used for calculation of stroke.

        if (isApplyReq) {
            //create input object for Solver
            let input_stagingTBPfixA = {
                steam_p1: steam_p1.map(x => x /= 1e5), //barA (51)
                steam_p2: steam_p2.map(x => x /= 1e5), //barA (51)
                steam_mass1: steam_mass1, //kg/h (47)
                steam_t1: steam_t1, //degK (85)
                alphaTotal: alphaTotal,
                num_conds: num_conds,
                stagingPerSelectedTrim,
                message: "Units: barA (51), kg/h (47), degK (85), mm2 (2)",
                //valveSizingDEBUG:JSON.parse(JSON.stringify(DEBUG)),
            }

            //solve
            var input_stagingTBPfixA_JSON = JSON.stringify(input_stagingTBPfixA)
            var output_stagingTBPfixA_JSON = call_stagingTBPfixA(input_stagingTBPfixA_JSON)
            var output_stagingTBPfixA = JSON.parse(output_stagingTBPfixA_JSON)
            DEBUG.output_stagingTBPfixA = output_stagingTBPfixA
        }


        DEBUG.pStageAllCases = output_stagingTBPfixA.pStaging
        DEBUG.pStagingEnteredSteps = []
        DEBUG.pStagingCompletedSteps = []

        //exctract and assign
        for (let i = 0, n = (isApplyReq ? num_conds : 0); i < n; i++) {

            DEBUG.pStagingEnteredSteps.push(i)

            const currentTrimInUse = stagingPerSelectedTrim.trimInUsePerConds[i]
            const currentTrimDetails = (currentTrimInUse === "operational") ? detailsOperationalTrim : detailsSacrificialTrim



            let pStage = [] //2D array
            pStage = output_stagingTBPfixA.pStaging[i].map(x => x * 1e5)
            pceAreaPercent[i] = output_stagingTBPfixA.pceAreaPercent[i]

            let stageIndex = 0

            steam_pi0[i] = 0; steam_ti0[i] = 0; steam_di0[i] = 0; arr_pstg0_ratio[i] = 0
            steam_pi1[i] = 0; steam_ti1[i] = 0; steam_di1[i] = 0; arr_pstg1_ratio[i] = 0
            steam_pi2[i] = 0; steam_ti2[i] = 0; steam_di2[i] = 0; arr_pstg2_ratio[i] = 0
            steam_pi3[i] = 0; steam_ti3[i] = 0; steam_di3[i] = 0; arr_pstg3_ratio[i] = 0
            steam_pi4[i] = 0; steam_ti4[i] = 0; steam_di4[i] = 0; arr_pstg4_ratio[i] = 0
            steam_pi5[i] = 0; steam_ti5[i] = 0; steam_di5[i] = 0; arr_pstg5_ratio[i] = 0
            steam_pi6[i] = 0; steam_ti6[i] = 0; steam_di6[i] = 0; arr_pstg6_ratio[i] = 0

            //ratios
            let pStageRatios = []
            let pStageWithOutlet = pStage.slice()
            pStageWithOutlet.push(steam_p2[i])
            for (let jj = 0; jj < pStage.length - 1; jj++) {
                pStageRatios.push(pStageWithOutlet[jj] / pStageWithOutlet[jj + 1])
            }

            if (currentTrimDetails.hasStrainer) { //needs to be a variable
                steam_pi0[i] = pStage[stageIndex];
                steam_ti0[i] = wtrPHT(steam_pi0[i], steam_h1[i], unit_p, unit_h, unit_t)
                steam_di0[i] = wtrPTD(steam_pi0[i], steam_ti0[i], unit_p, unit_t, unit_d)
                arr_pstg0_ratio[i] = pStageRatios[stageIndex];
                stageIndex++;
            }

            //pce
            steam_pi1[i] = pStage[stageIndex];
            steam_ti1[i] = wtrPHT(steam_pi1[i], steam_h1[i], unit_p, unit_h, unit_t)
            steam_di1[i] = wtrPTD(steam_pi1[i], steam_ti1[i], unit_p, unit_t, unit_d)
            arr_pstg1_ratio[i] = pStageRatios[stageIndex];
            stageIndex++;

            //bore
            steam_pi2[i] = pStage[stageIndex];
            steam_ti2[i] = wtrPHT(steam_pi2[i], steam_h1[i], unit_p, unit_h, unit_t)
            steam_di2[i] = wtrPTD(steam_pi2[i], steam_ti2[i], unit_p, unit_t, unit_d)
            arr_pstg2_ratio[i] = pStageRatios[stageIndex];
            stageIndex++;

            if (currentTrimDetails.hasSeatBasket) {
                steam_pi3[i] = pStage[stageIndex];
                steam_ti3[i] = wtrPHT(steam_pi3[i], steam_h1[i], unit_p, unit_h, unit_t)
                steam_di3[i] = wtrPTD(steam_pi3[i], steam_ti3[i], unit_p, unit_t, unit_d)
                arr_pstg3_ratio[i] = pStageRatios[stageIndex];
                stageIndex++;
            }

            if (diffuserPrtQty > 0) {
                steam_pi4[i] = pStage[stageIndex];
                steam_ti4[i] = wtrPHT(steam_pi4[i], steam_h1[i], unit_p, unit_h, unit_t)
                steam_di4[i] = wtrPTD(steam_pi4[i], steam_ti4[i], unit_p, unit_t, unit_d)
                arr_pstg4_ratio[i] = pStageRatios[stageIndex];
                stageIndex++;
            }

            if (diffuserPrtQty > 1) {
                steam_pi5[i] = pStage[stageIndex];
                steam_ti5[i] = wtrPHT(steam_pi5[i], steam_h1[i], unit_p, unit_h, unit_t)
                steam_di5[i] = wtrPTD(steam_pi5[i], steam_ti5[i], unit_p, unit_t, unit_d)
                arr_pstg5_ratio[i] = pStageRatios[stageIndex];
                stageIndex++;
            }

            if (diffuserPrtQty > 2) {
                steam_pi6[i] = pStage[stageIndex];
                steam_ti6[i] = wtrPHT(steam_pi6[i], steam_h1[i], unit_p, unit_h, unit_t)
                steam_di6[i] = wtrPTD(steam_pi6[i], steam_ti6[i], unit_p, unit_t, unit_d)
                arr_pstg6_ratio[i] = pStageRatios[stageIndex];
                stageIndex++;
            }

            //injection section (without water)
            steam_inj_d[i] = wtrPTD(steam_p2[i], steam_t2iso[i], unit_p, unit_t, unit_d)
            steam_inj_c[i] = steam_mass1_kgs[i] / steam_inj_d[i] / injectionPlaneArea
            steam_inj_kp[i] = (0.5 * steam_inj_d[i] * Math.pow(steam_inj_c[i], 2)) / 1e3 // Pa -> kPa

            //annular section
            steam_ann_d[i] = wtrPTD(steam_p2[i], steam_t2iso[i], unit_p, unit_t, unit_d)
            steam_ann_c[i] = steam_mass1_kgs[i] / steam_ann_d[i] / annularArea
            steam_ann_cs[i] = wtrPHW(steam_p2[i], steam_h1[i], unit_p, unit_h, unit_c)
            steam_ann_m[i] = steam_ann_c[i] / steam_ann_cs[i]

            //calculate bore mach
            let s = wtrPTS(steam_pi2[i], steam_ti2[i], unit_p, unit_t, unit_s)
            let tIsoS = wtrPST(steam_pi2[i], s, unit_p, unit_s, unit_t)
            let cs = Math.sqrt(wtrPTG(steam_pi2[i], tIsoS, unit_p, unit_t) * 462.04 * tIsoS) // m/s
            let c = steam_mass1_kgs[i] / wtrPTD(steam_pi2[i], tIsoS, unit_p, unit_t, unit_d) / (currentTrimDetails.boreAlpha * currentTrimDetails.boreArea / 1e6) //m/s
            steam_mi2[i] = c / cs

            //create a simplified input for noise calc
            pStageAllCases.push(pStage)

            DEBUG.pStagingCompletedSteps.push(i)

        }

        //================================================================ step: 4
        //---for operational and sacrificial trim:
        //------create curve (QC: design cond, AR: max Kv case)
        //------calculate rated capacity from 100% opening
        //------calculate spare capacity
        //---assign stroke and capacity percents to output table to display the values to user.

        let Kvi = []
        let KviOperational = []
        let KviSacrif = []
        let KvMaxOperational = 0
        let KvMaxSacrif = 0
        let isc = 0 //index sizing case
        let iscSacrif = 0
        for (let i = 0, n = (isApplyReq ? num_conds : 0); i < n; i++) {

            const currentTrimInUse = stagingPerSelectedTrim.trimInUsePerConds[i]

            Kvi[i] = getSteamKv(steam_mass1[i], steam_p1[i], steam_t1[i], steam_p2[i])

            if (currentTrimInUse == "operational") {
                KviOperational.push(Kvi[i])
            }
            if (currentTrimInUse == "sacrificial") {
                KviSacrif.push(Kvi[i])
            }
        }


        KvMaxOperational = Math.max.apply(null, KviOperational)
        isc = KviOperational.indexOf(KvMaxOperational) //index sizing case

        const isOneCondWithSacrifTrim = (stagingPerSelectedTrim.trimInUsePerConds.includes("sacrificial")) ? true : false

        if (isOneCondWithSacrifTrim) {
            KvMaxSacrif = Math.max.apply(null, KviSacrif)
            iscSacrif = Kvi.indexOf(KvMaxSacrif)
        }


        DEBUG.isc = isc
        DEBUG.iscSacrif = iscSacrif
        DEBUG.Kvi = Kvi
        DEBUG.KviOperational = KviOperational
        DEBUG.KviSacrif = KviSacrif

        //NOTE our system currently allows only one document. no change


        //---curve, rated capacity, stroke% for each condition
        let curveInput = {}, curveOutputOperational = {}, curveOutputSacrificial = {}
        let curvePlotData = "" //for docgen, only operational trim
        const isSacrificialTrimDifferent = (["No Sacrificial Trim", "Identical to Run Trim"].includes(sacrifTrimKitUserChoice)) ? false : true
        const runCurveCount = isSacrificialTrimDifferent ? 2 : 1
        DEBUG.isSacrificialTrimDifferent = isSacrificialTrimDifferent
        DEBUG.runCurveCount = runCurveCount
        DEBUG.curveStepsCurrentTrimInUse = []
        DEBUG.curveIsOperational = []
        DEBUG.curveInputs = []
        DEBUG.curveCaseMaxKvIndex = []
        DEBUG.curvePressureStagingInitialization = []



        for (let i = 0; i < runCurveCount; i++) {
            const trimNames = ["operational", "sacrificial"]
            const currentTrimInUse = trimNames[i]

            const staging = stagingPerSelectedTrim[currentTrimInUse]

            const isOperational = (currentTrimInUse === "operational") ? true : false

            DEBUG.curveStepsCurrentTrimInUse.push(currentTrimInUse)
            DEBUG.curveIsOperational.push(isOperational)

            const numCondsTrim = (isOperational) ? KviOperational.length : KviSacrif.length

            let valveParams = {
                isApplyReq,
                Kvi: (isOperational) ? KviOperational : KviSacrif,
                areaN: staging.areas, //mm2 (2)
                alphaN: staging.alphas,
                qtyStagesTotal: staging.qtyStagesTotal,
                cageIndex: staging.cageIndex,
                alphaTotal: alphaTotal,
                num_conds: numCondsTrim,
                message: "Units: barA (51), kg/h (47), degK (85), mm2 (2)",
                //valveSizingDEBUG:JSON.parse(JSON.stringify(DEBUG)),
            }

            let steamParams = {}


            if (isApplyReq) { // Apply Requirements: use max Kv case (isc) || sacrificial trim based on design conds
                //use isc when: (1) sacrif trim is required, (2) is different, (3) trimInUse from results table does not contain any "sacrificial"
                //then a new pStage array must be created to fit the number of stages with the selected sacrificial trim configuration
                const caseMaxKvIndex = isOperational ? isc : ((isOneCondWithSacrifTrim) ? iscSacrif : isc)
                DEBUG.curveCaseMaxKvIndex.push(caseMaxKvIndex)

                let pStaging = []

                if (isOperational) {
                    pStaging = pStageAllCases[caseMaxKvIndex].map(x => x /= 1e5)


                } else {
                    pStaging = initializePressureStagingArray(
                        steam_p1.map(x => x /= 1e5)[caseMaxKvIndex],
                        steam_p2.map(x => x /= 1e5)[caseMaxKvIndex],
                        staging.qtyStagesTotal,
                        staging.cageIndex
                    )


                    /* if(isOneCondWithSacrifTrim){
                        pStaging = pStageAllCases[caseMaxKvIndex].map(x => x /= 1e5)
                    } else {
                        pStaging = initializePressureStagingArray(
                            steam_p1.map(x => x /= 1e5)[caseMaxKvIndex],
                            steam_p2.map(x => x /= 1e5)[caseMaxKvIndex],
                            staging.qtyStagesTotal,
                            staging.cageIndex
                            )
                    } */
                }




                isOperational ? pStageAllCases[caseMaxKvIndex].map(x => x /= 1e5) : (
                    (!isOneCondWithSacrifTrim) ?
                        Array.from(
                            { length: staging.qtyStagesTotal },
                            (_, i) => steam_p1[caseMaxKvIndex] * Math.pow(steam_p2[caseMaxKvIndex] / steam_p1[caseMaxKvIndex], i / (staging.qtyStagesTotal - 1))
                        ) :
                        pStageAllCases[caseMaxKvIndex].map(x => x /= 1e5)
                )
                DEBUG.curvePressureStagingInitialization.push(pStaging)

                steamParams = {
                    steam_p1: steam_p1.map(x => x /= 1e5)[caseMaxKvIndex],
                    steam_p2: steam_p2.map(x => x /= 1e5)[caseMaxKvIndex],
                    steam_mass1: steam_mass1[caseMaxKvIndex],
                    steam_t1: steam_t1[caseMaxKvIndex],
                    pStage: pStaging
                }
            } else { // Quick Configuration: use design conditions
                const boreDia = isOperational ? detailsOperationalTrim.boreDia : detailsSacrificialTrim.boreDia
                steamParams = {
                    steam_p1: designData.despressin_steam,
                    steam_p2: designData.despressout_steam,
                    steam_mass1: 120 * 3600 * designData.despressin_steam / 120 * boreDia / 112, // reference: mfr = 120 kg/s, P_desg = 120 bar, trim = 112 mm
                    steam_t1: unitconvert("temperature", designData.destempin_steam, user_unit_temperature, 51),
                    pStage: initializePressureStagingArray(
                        designData.despressin_steam,
                        designData.despressout_steam,
                        staging.qtyStagesTotal,
                        staging.cageIndex
                    )
                }
            }

            curveInput = Object.assign({}, valveParams, steamParams)

            if (isOperational) {

                DEBUG.curveInputs.push(curveInput)

                curveOutputOperational = getCharCurve(curveInput, pceCurveJSON)
                getStrokeAndCapacityPercents(curveOutputOperational, KviOperational)
                curvePlotData = getFullCurveForDocgen(curveOutputOperational)

            } else {

                DEBUG.curveInputs.push(curveInput)

                curveOutputSacrificial = getCharCurve(curveInput, pceCurveSacrificialJSON)
                getStrokeAndCapacityPercents(curveOutputSacrificial, KviSacrif)



            }

        }

        if (runCurveCount === 1) {
            curveOutputSacrificial = curveOutputOperational
        }

        DEBUG.curve = {}

        DEBUG.curve.curveOutputOperational = curveOutputOperational
        DEBUG.curve.curveOutputSacrificial = curveOutputSacrificial

        //rated capacity & spare capacity
        let capacity_rated = curveOutputOperational.results.KvMax
        let capacity_rated_sacrif = curveOutputSacrificial.results.KvMax
        let spare_capacity_percent = curveOutputOperational.results.spareCapPer
        let spare_capacity_percent_sacrif = curveOutputSacrificial.results.spareCapPer

        //displaying for the results table and datasheet: req capacity, req cap%, req stroke% (based on user choice for trimInUse)

        let capacity_percent = []
        let stroke_percent = []

        for (let i = 0, iOper = 0, iSacrif = 0; i < stagingPerSelectedTrim.trimInUsePerConds.length; i++) {

            const trimInUseAtCond = stagingPerSelectedTrim.trimInUsePerConds[i]
            let stkAtCond = null
            let capAtCond = null
            if (trimInUseAtCond === "operational") {
                stkAtCond = curveOutputOperational.results.reqStrokePer[iOper]
                capAtCond = curveOutputOperational.results.reqCapPer[iOper]
                iOper++
            } else {
                stkAtCond = curveOutputOperational.results.reqStrokePer[iSacrif]
                capAtCond = curveOutputOperational.results.reqCapPer[iSacrif]
                iSacrif++
            }
            capacity_percent.push(capAtCond)
            stroke_percent.push(stkAtCond)

        }

        DEBUG.curve.condResultsDisplay = {}
        DEBUG.curve.condResultsDisplay.capacity_percent = capacity_percent
        DEBUG.curve.condResultsDisplay.stroke_percent = stroke_percent


        let req_capacity = Kvi

        //---display ratios for sizing case index and max dp case index (used for display to user & warnings)
        let sizing_pstg0_ratio = arr_pstg0_ratio[isc]
        let sizing_pstg1_ratio = arr_pstg1_ratio[isc]
        let sizing_pstg2_ratio = arr_pstg2_ratio[isc]
        let sizing_pstg3_ratio = arr_pstg3_ratio[isc]
        let sizing_pstg4_ratio = arr_pstg4_ratio[isc]
        let sizing_pstg5_ratio = arr_pstg5_ratio[isc]
        let sizing_pstg6_ratio = arr_pstg6_ratio[isc]

        let dp = []
        let dpMax = 0
        let imdp = 0 //index max dp
        for (let i = 0, n = (isApplyReq ? num_conds : 0); i < n; i++) {
            dp[i] = steam_p1[i] - steam_p2[i]
            dpMax = Math.max.apply(null, dp)
            imdp = dp.indexOf(dpMax)
        }

        let maxdp_pstg0_ratio = arr_pstg0_ratio[imdp]
        let maxdp_pstg1_ratio = arr_pstg1_ratio[imdp]
        let maxdp_pstg2_ratio = arr_pstg2_ratio[imdp]
        let maxdp_pstg3_ratio = arr_pstg3_ratio[imdp]
        let maxdp_pstg4_ratio = arr_pstg4_ratio[imdp]
        let maxdp_pstg5_ratio = arr_pstg5_ratio[imdp]
        let maxdp_pstg6_ratio = arr_pstg6_ratio[imdp]


        //================================================================ step: 5
        //---convert units back to user units
        for (let i = 0, n = (isApplyReq ? num_conds : 0); i < n; i++) {
            if (user_unit_pressure != unit_p) {
                steam_p1[i] = unitconvert("pressure", steam_p1[i], unit_p, user_unit_pressure)
                steam_pi0[i] = unitconvert("pressure", steam_pi0[i], unit_p, user_unit_pressure)
                steam_pi1[i] = unitconvert("pressure", steam_pi1[i], unit_p, user_unit_pressure)
                steam_pi2[i] = unitconvert("pressure", steam_pi2[i], unit_p, user_unit_pressure)
                steam_pi3[i] = unitconvert("pressure", steam_pi3[i], unit_p, user_unit_pressure)
                steam_pi4[i] = unitconvert("pressure", steam_pi4[i], unit_p, user_unit_pressure)
                steam_pi5[i] = unitconvert("pressure", steam_pi5[i], unit_p, user_unit_pressure)
                steam_pi6[i] = unitconvert("pressure", steam_pi6[i], unit_p, user_unit_pressure)
                steam_p2[i] = unitconvert("pressure", steam_p2[i], unit_p, user_unit_pressure)
            }
            if (user_unit_temperature != unit_t) {
                steam_t1[i] = unitconvert("temperature", steam_t1[i], unit_t, user_unit_temperature)
                steam_ti0[i] = unitconvert("temperature", steam_ti0[i], unit_t, user_unit_temperature)
                steam_ti1[i] = unitconvert("temperature", steam_ti1[i], unit_t, user_unit_temperature)
                steam_ti2[i] = unitconvert("temperature", steam_ti2[i], unit_t, user_unit_temperature)
                steam_ti3[i] = unitconvert("temperature", steam_ti3[i], unit_t, user_unit_temperature)
                steam_ti4[i] = unitconvert("temperature", steam_ti4[i], unit_t, user_unit_temperature)
                steam_ti5[i] = unitconvert("temperature", steam_ti5[i], unit_t, user_unit_temperature)
                steam_ti6[i] = unitconvert("temperature", steam_ti6[i], unit_t, user_unit_temperature)
                steam_t2iso[i] = unitconvert("temperature", steam_t2iso[i], unit_t, user_unit_temperature)
            }
            if (user_unit_density != unit_d) {
                steam_d1[i] = unitconvert("density", steam_d1[i], unit_d, user_unit_density)
                steam_di0[i] = unitconvert("density", steam_di0[i], unit_d, user_unit_density)
                steam_di1[i] = unitconvert("density", steam_di1[i], unit_d, user_unit_density)
                steam_di2[i] = unitconvert("density", steam_di2[i], unit_d, user_unit_density)
                steam_di3[i] = unitconvert("density", steam_di3[i], unit_d, user_unit_density)
                steam_di4[i] = unitconvert("density", steam_di4[i], unit_d, user_unit_density)
                steam_di5[i] = unitconvert("density", steam_di5[i], unit_d, user_unit_density)
                steam_di6[i] = unitconvert("density", steam_di6[i], unit_d, user_unit_density)
            }
            if (user_unit_velocity != unit_c) {
                steam_ann_c[i] = unitconvert("velocity", steam_ann_c[i], unit_c, user_unit_velocity)
                steam_inj_c[i] = unitconvert("velocity", steam_inj_c[i], unit_c, user_unit_velocity)
            }
            if (user_unit_capacity != unit_cap) {
                req_capacity[i] = unitconvert("capacity", req_capacity[i], unit_cap, user_unit_capacity)
            }
        }
        if (isApplyReq && user_unit_capacity != unit_cap) {
            capacity_rated = unitconvert("capacity", capacity_rated, unit_cap, user_unit_capacity)
            spare_capacity_percent = unitconvert("capacity", spare_capacity_percent, unit_cap, user_unit_capacity)
        }

        //================================================================ step: 6
        //---results per each case, part of output 
        let results = []
        for (let i = 0; i < num_conds; i++) {
            let step = {
                req_capacity: req_capacity[i],
                capacity_percent: capacity_percent[i],
                stroke_percent: stroke_percent[i],
                //p, T, rho - upstream data
                steam_p1: steam_p1[i], steam_t1: steam_t1[i], //inlet
                steam_pi0: steam_pi0[i], steam_ti0: steam_ti0[i], steam_di0: steam_di0[i], //strainer (BTCQL only)
                steam_pi1: steam_pi1[i], steam_ti1: steam_ti1[i], steam_di1: steam_di1[i], //pce 
                steam_pi2: steam_pi2[i], steam_ti2: steam_ti2[i], steam_di2: steam_di2[i], //bore
                steam_pi3: steam_pi3[i], steam_ti3: steam_ti3[i], steam_di3: steam_di3[i], //seatbasket
                steam_pi4: steam_pi4[i], steam_ti4: steam_ti4[i], steam_di4: steam_di4[i], //prt1
                steam_pi5: steam_pi5[i], steam_ti5: steam_ti5[i], steam_di5: steam_di5[i], //prt2
                steam_pi6: steam_pi6[i], steam_ti6: steam_ti6[i], steam_di6: steam_di6[i], //prt3
                steam_p2: steam_p1[i], steam_t2iso: steam_t2iso[i], //outlet (no DSH)
                //velocity, mach, KP (kinetic pressure)
                steam_mi2: steam_mi2[i], //bore
                steam_ann_c: steam_ann_c[i], //annulus
                steam_ann_m: steam_ann_m[i], //annulus
                steam_inj_c: steam_inj_c[i], //injection orthogonal plane
                steam_inj_kp: steam_inj_kp[i], //injection orthogonal plane

                pstg0_ratio: arr_pstg0_ratio[i],
                pstg1_ratio: arr_pstg1_ratio[i],
                pstg2_ratio: arr_pstg2_ratio[i],
                pstg3_ratio: arr_pstg3_ratio[i],
                pstg4_ratio: arr_pstg4_ratio[i],
                pstg5_ratio: arr_pstg5_ratio[i],
                pstg6_ratio: arr_pstg6_ratio[i],
            }
            results.push(step)
        }

        let single = Object.assign({}, prtSizing,
            {
                capacity_rated: capacity_rated,
                spare_capacity_percent: spare_capacity_percent,
                capacity_rated_sacrif: capacity_rated_sacrif,
                spare_capacity_percent_sacrif: spare_capacity_percent_sacrif,
                pstg0_ratio: sizing_pstg0_ratio,
                pstg1_ratio: sizing_pstg1_ratio,
                pstg2_ratio: sizing_pstg2_ratio,
                pstg3_ratio: sizing_pstg3_ratio,
                pstg4_ratio: sizing_pstg4_ratio,
                pstg5_ratio: sizing_pstg5_ratio,
                pstg6_ratio: sizing_pstg6_ratio,
                pstg0_ratio_maxdp: maxdp_pstg0_ratio,
                pstg1_ratio_maxdp: maxdp_pstg1_ratio,
                pstg2_ratio_maxdp: maxdp_pstg2_ratio,
                pstg3_ratio_maxdp: maxdp_pstg3_ratio,
                pstg4_ratio_maxdp: maxdp_pstg4_ratio,
                pstg5_ratio_maxdp: maxdp_pstg5_ratio,
                pstg6_ratio_maxdp: maxdp_pstg6_ratio,
            }
        )
        delete single.initialized

        let noiseInput = {
            //dHoleN: holeDiameters, // mm (33)// ----refactor, must be part of stagingWithTrimInUse
            //AlphaN: alphas, // -// ----refactor, must be part of stagingWithTrimInUse
            //AreaN: areas, // mm2 (2)// ----refactor, must be part of stagingWithTrimInUse
            //nPRTube: diffuserPrtQty + ((hasSeatBasket) ? 1 : 0),// ----refactor, must be part of stagingWithTrimInUse
            //qtyTotalStages: stages_total_qty, // ----refactor, must be part of stagingWithTrimInUse
            //qtyPrt: prtQty + ((hasSeatBasket) ? 1 : 0),// ----refactor, must be part of stagingWithTrimInUse
            outletD_m: detailsValve.outletOD / 1000, // mm -> m
            outletThk_mm: detailsValve.outletThk,
            bodyD_m: detailsValve.bodyOD / 1000, // mm -> m
            bodyThk_mm: detailsValve.bodyThk_ASME_B1634,
            stagingPerSelectedTrim,
            pStageAllCases: pStageAllCases,  // PaA (59)
        }

        endTime = new Date()
        timeDiff = endTime - startTime

        //---construct output object and return
        let outputObj = {
            initialized: true,
            //DEBUG,
            single: single,
            results: results,
            curve: curvePlotData.curve,
            noiseInput: noiseInput,
            performance: {
                total: `Function run time: ${timeDiff} ms`,
                pStaging: "",
                curve: curveOutputOperational.performance
            }
        }

        const outputStringified = JSON.stringify(outputObj)
        btgValveResultsCache.set(cacheKey, outputStringified)

        return outputStringified



    } catch (error) {
        errorAlert(error)

        DEBUG.error = {
            name: error.name,
            message: error.message,
            stack: error.stack,
        }

        return BTG_notInitialized(DEBUG)
    }
}






/* 


    //alert(JSoInSizing)    

    let JSflowCurve = buildKvCurve(selectedValve.pceSerial, JSvalveData, JSoInSizing);
    let oFlowCurve = JSON.parse(JSflowCurve).flowChar;
    messaggio += JSON.parse(JSflowCurve).message;
    //alert(JSflowCurve);
    let valveKvCurve = oFlowCurve.KvN;
    let valveStkCurve = oFlowCurve.strokeN;
    let strokeN = [];
    for (let i = 0; i < Kvi.length; i++) {
        strokeN[i] = interp(valveKvCurve, valveStkCurve, Kvi[i], "fixLow");
    }

    let KvPeri = [];
    for (let i = 0; i < 26; i++) {
        KvPeri[i] = ((valveKvCurve[i] / selectedKv) * 100).toFixed(2) * 1;
    }

    //alert(valveData)     

    let caseResults = { NoofPRT: nPRTi, caseKv: Kvi, selectedKv: selectedKv, overCapacity: 100 * (selectedKv / KvMax - 1).toFixed(2) + "%", areaPer: areaPeri, strokePosition: strokeN };

    caseResults = ObjToPrecision(caseResults, 6);

    //let objOut={noise:noiseOut.noiseObj, caseResults:caseResults,selectedValve:selectedValve, message:(""+messaggio)}
    let objOut = { noise: noiseOut.noiseObj, caseResults: caseResults, strokePer: valveStkCurve, KvPer: KvPeri, selectedValve: selectedValve, message: ("" + messaggio) }


    let JSobjOut = JSON.stringify(objOut);
    //alert(messaggio);

    return JSobjOut 
    
    
*/







//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

function BTG_pceCharJSON_old(numPoints, pceMin_Cap, pceMin_STK, pceP1_Cap, pceP1_STK, pceP1_dia, pceP1_stg, pceP2_Cap, pceP2_STK, pceP2_dia, pceP2_stg, pceP3_Cap, pceP3_STK,
    pceP3_dia, pceP3_stg, pceP4_Cap, pceP4_STK, pceP4_dia, pceP4_stg, pceP5_Cap, pceP5_STK, pceP5_dia, pceP5_stg, pceP6_Cap, pceP6_STK, pceP6_dia, pceP6_stg, pceP7_Cap, pceP7_STK,
    pceP7_dia, pceP7_stg, pceP8_Cap, pceP8_STK, pceP8_dia, pceP8_stg, pceMax_Cap, pceMax_STK, pceMax_dia, pceMax_stg, dimensional_unit, capacity_unit) {

    /* 
    pce_curve_JSON:=js:BTG_pceCharJSON(numPoints,pceMin_Cap,'pceMin_STK%',pceP1_Cap,'pceP1_STK%',pceP1_dia,pceP1_stg,pceP2_Cap,'pceP2_STK%',pceP2_dia,pceP2_stg,pceP3_Cap,'pceP3_STK%',pceP3_dia,pceP3_stg,pceP4_Cap,'pceP4_STK%',pceP4_dia,pceP4_stg,pceP5_Cap,'pceP5_STK%',pceP5_dia,pceP5_stg,pceP6_Cap,'pceP6_STK%',pceP6_dia,pceP6_stg,pceP7_Cap,'pceP7_STK%',pceP7_dia,pceP7_stg,pceP8_Cap,'pceP8_STK%',pceP8_dia,pceP8_stg,pceMax_Cap,'pceMax_STK%',pceMax_dia,pceMax_stg,dimensional_unit,capacity_unit)
    */
    /* 
    pce_curve_JSON:=js:BTG_pceCharJSON(pceAssy.numPoints,pceAssy.pceMin_Cap,pceAssy.'pceMin_STK%',pceAssy.pceP1_Cap,pceAssy.'pceP1_STK%',pceAssy.pceP1_dia,pceAssy.pceP1_stg,pceAssy.pceP2_Cap,pceAssy.'pceP2_STK%',pceAssy.pceP2_dia,pceAssy.pceP2_stg,pceAssy.pceP3_Cap,pceAssy.'pceP3_STK%',pceAssy.pceP3_dia,pceAssy.pceP3_stg,pceAssy.pceP4_Cap,pceAssy.'pceP4_STK%',pceAssy.pceP4_dia,pceAssy.pceP4_stg,pceAssy.pceP5_Cap,pceAssy.'pceP5_STK%',pceAssy.pceP5_dia,pceAssy.pceP5_stg,pceAssy.pceP6_Cap,pceAssy.'pceP6_STK%',pceAssy.pceP6_dia,pceAssy.pceP6_stg,pceAssy.pceP7_Cap,pceAssy.'pceP7_STK%',pceAssy.pceP7_dia,pceAssy.pceP7_stg,pceAssy.pceP8_Cap,pceAssy.'pceP8_STK%',pceAssy.pceP8_dia,pceAssy.pceP8_stg,pceAssy.pceMax_Cap,pceAssy.'pceMax_STK%',pceAssy.pceMax_dia,pceAssy.pceMax_stg,pceAssy.dimensional_unit,pceAssy.capacity_unit)
    */

    // Arrays to hold all the possible points
    let cap = [0, pceMin_Cap, pceP1_Cap, pceP2_Cap, pceP3_Cap, pceP4_Cap, pceP5_Cap, pceP6_Cap, pceP7_Cap, pceP8_Cap, pceMax_Cap]
    let stk = [0, pceMin_STK, pceP1_STK, pceP2_STK, pceP3_STK, pceP4_STK, pceP5_STK, pceP6_STK, pceP7_STK, pceP8_STK, pceMax_STK]
    let dia = [0, 0, pceP1_dia, pceP2_dia, pceP3_dia, pceP4_dia, pceP5_dia, pceP6_dia, pceP7_dia, pceP8_dia, pceMax_dia]
    let stg = [0, 0, pceP1_stg, pceP2_stg, pceP3_stg, pceP4_stg, pceP5_stg, pceP6_stg, pceP7_stg, pceP8_stg, pceMax_stg]

    // Build the object literal
    let pceChar = {
        //numPoints:numPoints,
        dimensional_unit: dimensional_unit,
        capacity_unit: capacity_unit,
        cap: cap,
        stk: stk,
        dia: dia,
        stg: stg
    }

    return JSON.stringify(pceChar);
}

function BTG_pceCharJSON(
    pceMin_area, pceMin_stk,
    pceP1_area, pceP1_stk,
    pceP2_area, pceP2_stk,
    pceP3_area, pceP3_stk,
    pceP4_area, pceP4_stk,
    pceP5_area, pceP5_stk,
    pceP6_area, pceP6_stk,
    pceP7_area, pceP7_stk,
    pceP8_area, pceP8_stk,
    pceMax_area, pceMax_stk,
    dimensional_unit) {

    /* 
    pce_curve_JSON:=js:BTG_pceCharJSON(pceAssy.pceMin_area,pceAssy.pceMin_stk,pceAssy.pceP1_area,pceAssy.pceP1_stk,pceAssy.pceP2_area,pceAssy.pceP2_stk,pceAssy.pceP3_area,pceAssy.pceP3_stk,pceAssy.pceP4_area,pceAssy.pceP4_stk,pceAssy.pceP5_area,pceAssy.pceP5_stk,pceAssy.pceP6_area,pceAssy.pceP6_stk,pceAssy.pceP7_area,pceAssy.pceP7_stk,pceAssy.pceP8_area,pceAssy.pceP8_stk,pceAssy.pceMax_area,pceAssy.pceMax_stk,pceAssy.dimensional_unit)
    */


    // Arrays to hold all the possible points
    let area = [0, pceMin_area, pceP1_area, pceP2_area, pceP3_area, pceP4_area, pceP5_area, pceP6_area, pceP7_area, pceP8_area, pceMax_area]
    let stk = [0, pceMin_stk, pceP1_stk, pceP2_stk, pceP3_stk, pceP4_stk, pceP5_stk, pceP6_stk, pceP7_stk, pceP8_stk, pceMax_stk]

    // Remove zeros except for the first position
    area = area.map((val, index) => index === 0 ? val : (val !== 0 ? val : null)).filter(val => val !== null)
    stk = stk.map((val, index) => index === 0 ? val : (val !== 0 ? val : null)).filter(val => val !== null)

    // Build the object literal
    let pceChar = {
        area: area,
        stk: stk,
        dimensional_unit: dimensional_unit,
    }

    return JSON.stringify(pceChar)
}






//-------------------------------------------
//   HELPER FUNCTIONS
//-------------------------------------------

/**
 * Calculates the area of a circle given its diameter.
 * @param {number} diameter - The diameter of the circle.
 * @returns {number} - The area of the circle.
 */
function circleArea(diameter) {
    return Math.PI / 4 * Math.pow(diameter, 2)
}

/**
 * Rounds a given number to the specified number of decimal places
 * @param {number} value - The number to be rounded
 * @param {number} decimals - The number of decimal places to round to (default is 0)
 * @returns {number|null} The rounded number, or null if the input number was null
 */
function roundResult(value, decimals = 0) {
    return (value === null) ? null : Number(Math.round(value + 'e' + decimals) + 'e-' + decimals)
}

/**
 * Calculates the flow coefficient alpha based on the hole diameter.
 * @param {number} d - Hole diameter in mm.
 * @returns {number} The flow coefficient alpha.
 * @description Calculates the flow coefficient alpha based on the given hole diameter.
 * The alpha value is determined by the range in which the diameter falls.
 */
function alphaFromDiameter(d) {
    let out = 0;
    if (d <= 20) {
        out = 0.82;
    } else if (d < 28) {
        out = 0.83;
    } else if (d < 40) {
        out = 0.84;
    } else if (d < 56) {
        out = 0.86;
    } else if (d < 72) {
        out = 0.88;
    } else if (d < 90) {
        out = 0.91;
    } else {
        out = 0.92;
    }
    return out
}

/**
 * Calculates the flow coefficient alpha based on the area.
 * @param {number} A - Area in mm².
 * @returns {number} The flow coefficient alpha.
 * @description Calculates the flow coefficient alpha based on the given area.
 * The alpha value is determined by the range in which the area falls.
 */
function alphaFromArea(A) {
    let out = 0;
    if (A <= 314) {
        out = 0.82;
    } else if (A < 616) {
        out = 0.83;
    } else if (A < 1257) {
        out = 0.84;
    } else if (A < 2463) {
        out = 0.86;
    } else if (A < 4071) {
        out = 0.88;
    } else if (A < 6362) {
        out = 0.91;
    } else {
        out = 0.92;
    }
    return out
}

/**
 * Calculates the quantity of holes following BTG rules (must be divisible by a specified number).
 * @param {number} area - The total area of holes.
 * @param {number} holeDiameter - The diameter of a single hole.
 * @param {number} [divisibleBy=4] - The number by which the quantity of holes must be divisible. Default is 4.
 * @returns {number} The number of holes needed.
 */
function getHoleQty(area, holeDiameter, divisibleBy = 4) {
    return roundNumber(area / circleArea(holeDiameter), 0, divisibleBy);
}

/**
 * (BTG) Retrieves the geometry factor based on valve model.
 * @returns {number}
 * - `0.8` for VST-SE / VST
 * - `1.0` for other models
 */
function getGeometryFactory(model) {
    return (model == "VST-SE" || model == "VST") ? 0.8 : 1
}

/**
 * (BTG) Retrieves the alpha total value.
 * @returns {number} The alpha total value: `0.84`
 */
function getAlphaTotal() {
    return 0.84
}





//----------------------------------------//  



//-------------------------------------------------------
//  FUNCTIONS CONVERTED FROM OLD POWERSIZ
//-------------------------------------------------------


/**
 * This function is used if the valve will be equipped with one to three silencers and have a Cage plug.
 * @param {string} valveType Type of valve (special for VSGC, VSGR, VST-SE, and VST)
 * @param {string} flowDirection Valve depending flow value. 
 * @param {number} AOut Outlet area of Cage (Often one circle hole at the bottom of the Cage)
 * @param {number} alphaOut Valve specific factor for the Outlet Area.
 * @param {number} AIn Inlet area of Cage (a lot of drilled circle holes at the side of the Cage).
 * @param {number} alphaIn Valve specific factor for the Inlet Area.
 * @param {number} Q1 MassFlow through the Valve.
 * @param {number} p1 Inlet SteamPressure.
 * @param {number} T1 Inlet Steam Temperature.
 * @param {number} p2 Outlet Steam Pressure.
 * @param {number} T2 Outlet Steam Temperature.
 * @param {number} pc Cage Pressure.
 * @returns {Object} Contains corrected Cage Pressure, estimated First Silencer Inlet Pressure, corrected Outlet Pressure, Calculated Cage Inlet Area
 */
function getInitialEstimates(valveType, flowDirection, AOut, alphaOut, AIn, alphaIn, Q1, p1, T1, p2, T2, pc) {

    var pcx = 0;
    var p2c = 0;
    var pu = p2;
    var ACin = 0;
    let storedIterations = [] // debug

    var First = 1;
    if (pu < 3.0e5) {
        if (pc > 2.88 * 3.0e5) {
            pu = 3.0e5;
        } else {
            pu = pc / 2.88;
        }
    }
    p2c = p2;
    pcx = pc;
    let tfak, Qx, XP2c;
    let gfak = 1.0;
    let pRatio = 0;
    let iterazioni = 0;
    if (valveType == "VST-SE") { gfak = 0.8; }

    if (pcx / pu < 2.9) {
        // Apply Correction to Cage Pressure - pcx (pc) and outlet pressure p2c (p2)             
        while (iterazioni < 10) {
            iterazioni++;
            var stopCondition = ""
            var iterationData = { iterazioni, pcx, p2c, stopCondition }

            if ((flowDirection == "OTP") || (flowDirection == "Flow to Close (OTP)")) {
                ACin = getFlowArea(Q1, p1, T1, pcx, alphaIn);
            } else {
                var Tcx = wtrPTPT(p1, T1, pcx, 59, 85);
                ACin = getFlowArea(Q1, pcx, Tcx, p2c, alphaIn);
            }
            if ((ACin / AIn >= 0.99) && (!First)) {
                iterationData.stopCondition = "1: (ACin / AIn >= 0.99) && (!First)";
                storedIterations.push(iterationData);
                break;
            }
            if (p2c / pu >= 1.6) {
                iterationData.stopCondition = "2: p2c / pu >= 1.6";
                storedIterations.push(iterationData);
                break;
            }
            tfak = 1.4;
            if (ACin / AIn >= 0.9) { tfak = 1.05; }
            if (p2c / p2 > tfak) {
                if (pcx / p2c < 1.8) {
                    iterationData.stopCondition = "3: (p2c / p2 > tfak) && (pcx / p2c < 1.8)";
                    storedIterations.push(iterationData);
                    break;
                }
            }
            XP2c = p2c;  // Saving old P2c
            pRatio = (p1 - XP2c) / 100000.0;
            p2c /= Math.pow(ACin / AIn, Math.pow(pRatio / Math.pow(Q1, 0.5), 2.0 / 3.0));
            //Correction depending on flow and Pressure difference. New 971009 
            if (p2c >= p1) { // If correction fail, try half distance to p1
                //p2c = XP2c+(p1-XP2c)/(2*iterazioni);
                p2c = p1 - (p1 - XP2c) / (2 * iterazioni);
            }
            //pcx = SolveForPressure(flowDirection, AOut, alphaOut, AIn, alphaIn, Q1, p1, T1, p2c, T2, gfak, Qx);
            //pcx = SolveForPressure(flowDirection, AOut, alphaOut, AIn, alphaIn, Q1, p1, T1, p2c, T2, gfak);
            pcx = setCagePressure(flowDirection, AOut, alphaOut, AIn, alphaIn, Q1, p1, T1, p2c, T2, gfak);
            First = 0;
            storedIterations.push(iterationData)
        }
    } else { p2c = pcx / 1.8; }

    var NoOfSilencers = 0;
    if ((valveType == "VSGC") || (valveType == "VSGR")) {
        NoOfSilencers = ((pc / pu < 5.6) ? 1 : 2);
    } else {
        if ((valveType != "VST") || ((valveType == "VST") && (pc / pu >= 1.35))) {
            if (pc / pu < 2.9) {
                NoOfSilencers = 1;
            } else {
                if (pc / pu < 10.0) {
                    NoOfSilencers = 2;
                } else { NoOfSilencers = 3; }
            }
        }
    }
    return {
        "prtQtyReq": NoOfSilencers, "pi1": pcx, "pi2": p2c, "pi": pu, "cageArea": ACin,
        //"getInitialEstimates_DEBUG": { storedIterations, valveType, flowDirection, AOut, alphaOut, AIn, alphaIn, Q1, p1, T1, p2, T2, pc }
    }
}

function getFlowArea(Q, P1, T1, P2, Alpha) {
    /*
    Basic function for calculation of Flow Area (mm2) for water in Steam Phase, as an output of  the Inlet  mass flow Q1 (kg/h), Inlet Pressure P1 (N/m2), Inlet Temperature T1 (K), Outlet Pressure P2 (N/m2) and an Alpha factor, specific for the flow charactristic of the valve. The equation is similar to the GetSteamKv equation. When the equation passing the limit for supercritical flow: 
    Pratio < pow( K1, K2 ) 	  (Pratio = P2/P1)  which is around : 
    Pratio < 0.56  ~  P1 > 1.8 * P2 
    then P2 no longer will effect the equations result. 
    This equation is only for water in Steam phase and not for water in Liquid phase
    */
    let V1 = 1 / wtrPTD(P1, T1, 59, 85, 7);
    let K = wtrPTG(P1, T1, 59, 85);
    //CalcKvEqnConstants( K, K1, K2, K3, K4, K6, K7);
    let K1 = 2 / (K + 1);
    let K2 = K / (K - 1);
    let K3 = K / (K + 1);
    let K4 = 1 / (K - 1);
    let K6 = (K + 1) / K;
    let K7 = 2 / K;

    let Pratio = P2 / P1;
    let PVratio = (P1 / 1.0e5) / V1;

    let f1 = Q * (0.621 / Alpha) / Math.sqrt(PVratio);
    let f2 = Math.sqrt(K3) * Math.pow(K1, K4);
    let f3 = Math.sqrt(K2 * (Math.pow(Pratio, K7) - Math.pow(Pratio, K6)));
    let FlowArea;

    if (Pratio > Math.pow(K1, K2)) { // Subcritical
        FlowArea = f1 / f3;
    } else { // Supercritical
        FlowArea = f1 / f2;
    }
    return FlowArea;

} /* getFlowArea */


function setCagePressure(flowDirection, AreaOut, AlphaOut, AreaIn, AlphaIn, Q, P1, T1, P2, T2, gfak) /*,Qx) Qx removed from inputs*/ {
    //setCagePressure("OTP",50000,0.8,50000,0.8,350000,28e5,800,5e5,7500,1,Qx)
    /*
    This function will get you the CagePressure Pc (N/m2) as an output. It's a special function for calculation of valves with Cage plugs.
    Input Values:
    o     		FlowDirectionForward: Boolean (Int)	Valve depending value. 
    o     		AreaOut (mm2):	Outlet area of Cage (Often one circle hole at the bottom of the Cage)
    o     		AlphaOut (-):	Valve specific factor for the Outlet Area.
    o     		AreaIn (mm2):	Inlet area of Cage ( al lot of drilled circle holes at the side of the Cage).
    o     		AlphaOut (-):	Valve specific factor for the Inlet Area.
    o     		Q (kg/h):		MassFlow through the Cage.
    o     		P1 (N/m2):	Inlet SteamPressure.
    o     		T1 (K)		Inlet Steam Temperature.
    o     		P2 (N/m2):	Outlet SteamPressure.
    o     		T2 (K)		Outlet Steam Temperature.
    o     		gfak		Cage Calculation factor ( special for VST-SE and VST valves).
    Output Value:
    o     		Qx		Result Area if Iteration fails (probably not necessary).
    */

    let K = wtrPTG(P1, T1, 59, 85);
    //CalcKvEqnConstants( K, K1, K2, K3, K4, K6, K7);
    let K1 = 2 / (K + 1);
    let K2 = K / (K - 1);
    let K3 = K / (K + 1);
    let K4 = 1 / (K - 1);
    let K6 = (K + 1) / K;
    let K7 = 2 / K;
    let Pc;
    let First = 1;

    if ((flowDirection == "OTP") || (flowDirection == "Flow to Close (OTP)")) {
        Pc = ((P2 / P1 > 0.26) ? (P1 + P2) / 2 : P1 * 0.63);
    } else {
        Pc = 0.85 * P1;
        if (Pc <= P2) {
            Pc = (P1 + P2) / 2;
        }
    }

    let Pratio, PVratio, f2, f31, fx, X0, X3;
    let IterationCount = 0;
    let Qx = 0;
    let Area = AreaOut;
    let Alpha = AlphaOut;

    f2 = Math.sqrt(K3) * Math.pow(K1, K4);
    X0 = (P1 - Pc) / (Pc - P2);
    do {
        IterationCount++;
        if ((flowDirection != "OTP") && (flowDirection != "Flow to Close (OTP)")) {
            var V1 = 1 / wtrPTD(P1, T1, 59, 85, 7);
            Pratio = Pc / P1;
            PVratio = (P1 / 1.0e5) / V1;
        } else {
            var Tc = wtrPTPT(P1, T1, Pc, 59, 85);
            var Vc = 1 / wtrPTD(Pc, Tc, 59, 85, 7);
            Pratio = P2 / Pc;
            PVratio = (Pc / 1.0e5) / Vc;
        }

        f31 = Math.sqrt(K2 * (Math.pow(Pratio, K7) - Math.pow(Pratio, K6)));
        if (Pratio > Math.pow(K1, K2)) { // Subcritical
            Qx = Area * Math.sqrt(PVratio) * (Alpha / 0.621) * f31;
        } else { // Supercritical
            Qx = Area * Math.sqrt(PVratio) * (Alpha / 0.621) * f2;
        }

        if ((flowDirection == "OTP") || (flowDirection == "Flow to Close (OTP)")) {
            fx = Math.pow(Q / Qx, 3.0);
        } else {
            fx = Math.pow(Qx / Q, 3.0);
        }

        X0 = X0 / fx;
        X3 = 1 - 1 / (1 + X0);
        Pc = P1 - (P1 - P2) * X3;
    } while (((Math.abs(Qx - Q) / Qx) > 0.0001) && (IterationCount < 25));

    return Pc
    //return [Pc, Qx];

}

/**
 * Calculates the area of a Pressure Reduction (PR) tube given various steam parameters.
 * @param {number} Q - Mass flow through the Valve (kg/h).
 * @param {number} P1 - Inlet Steam Pressure (Pa).
 * @param {number} T1 - Inlet Steam Temperature (K).
 * @param {number} Pcx - Corrected Cage Pressure (Pa).
 * @param {number} P2c - Estimated Inlet Pressure for the First Silencer (Pa).
 * @param {number} Pu - Corrected Outlet Pressure (Pa).
 * @param {string} model - Model type for geometry calculation.
 * @param {number} sceS1_holeAlpha - First silencer parameter.
 * @returns {{area1: number}} - The result of the function, `area1` is the area of the PR tube.
 */
function getAreaOnePrt(Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha) {
    let P21; let T21; let V21; let Area1; //1st silencer upstream data

    // Calculate the Pressure upstream the first Silencer
    if (Pcx / Pu < 2.9) {
        P21 = P2c;
    } else {
        P21 = Pu * 1.6;
    }

    // Calculate the required area for the first Silencer
    T21 = wtrPTPT(P1, T1, P21, 59, 85);
    V21 = 1 / wtrPTD(P21, T21, 59, 85, 7);
    Area1 = getFlowArea(Q, P21, T21, Pu, sceS1_holeAlpha);

    return {
        "area1": Area1,
        //getAreaOnePrt_DEBUG: { P21, T21, V21, Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha },
    }
}

/**
 * Calculates the area of two Pressure Reduction (PR) tubes given various steam parameters.
 * @param {number} Q - Mass flow through the Valve (kg/h).
 * @param {number} P1 - Inlet Steam Pressure (Pa).
 * @param {number} T1 - Inlet Steam Temperature (K).
 * @param {number} Pcx - Corrected Cage Pressure (Pa).
 * @param {number} P2c - Estimated Inlet Pressure for the First Silencer (Pa).
 * @param {number} Pu - Corrected Outlet Pressure (Pa).
 * @param {string} model - Model type for geometry calculation.
 * @param {number} sceS1_holeAlpha - First silencer parameter.
 * @param {number} sceS2_holeAlpha - Second silencer parameter.
 * @returns {{area1: number, area2: number}} - The result of the function, where `area1` is the area of the first PR tube, and `area2` is the area of the second PR tube.
 */
function getAreaTwoPrt(Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha, sceS2_holeAlpha) {
    let P22; let T22; let V22; let Area2; //2nd silencer upstream data
    let P21; let T21; let V21; let Area1; //1st silencer upstream data

    let dpf; //some pressure difference, maybe factor? odd variable naming
    let geometryFactory = getGeometryFactory(model)

    if (Pcx / Pu < 2.9) {
        P21 = P2c;
        dpf = Math.sqrt(P21 / Pu);
    } else if (Pcx / Pu < 4.5) {
        dpf = Math.sqrt(Pcx / (1.8 * Pu));
        P21 = Pu * dpf * dpf;
    } else {
        dpf = 1.6;
        P21 = Pcx / 1.8;
    }

    // Calculate the Pressure upstream the second Silencer
    P22 = Pu * dpf;

    // Calculate the required area for the second Silencer
    T22 = wtrPTPT(P1, T1, P22, 59, 85);
    V22 = 1 / wtrPTD(P22, T22, 59, 85, 7);
    Area2 = getFlowArea((geometryFactory * Q), P22, T22, Pu, sceS2_holeAlpha);

    // Calculate the required area for the first Silencer
    T21 = wtrPTPT(P1, T1, P21, 59, 85);
    V21 = 1 / wtrPTD(P21, T21, 59, 85, 7);
    Area1 = getFlowArea(Q, P21, T21, P22, sceS1_holeAlpha);

    return {
        "area1": Area1, "area2": Area2,
        //getAreaTwoPrt_DEBUG: { P21, T21, V21, P22, T22, V22, Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha, sceS2_holeAlpha }, 
    }
}

/**
 * Calculates the areas of three Pressure Reduction (PR) tubes given various steam parameters.
 * @param {number} Q - Mass flow through the Valve (kg/h).
 * @param {number} P1 - Inlet Steam Pressure (Pa).
 * @param {number} T1 - Inlet Steam Temperature (K).
 * @param {number} Pcx - Corrected Cage Pressure (Pa).
 * @param {number} P2c - Estimated Inlet Pressure for the First Silencer (Pa).
 * @param {number} Pu - Corrected Outlet Pressure (Pa).
 * @param {string} model - Model type for geometry calculation.
 * @param {number} sceS1_holeAlpha - First silencer parameter.
 * @param {number} sceS2_holeAlpha - Second silencer parameter.
 * @param {number} sceS3_holeAlpha - Third silencer parameter.
 * @returns {{area1: number, area2: number, area3: number}} - The result of the function, `area1`, `area2`, and `area3` are the areas of the PR tubes.
 */
function getAreaThreePrt(Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha, sceS2_holeAlpha, sceS3_holeAlpha) {
    let P23; let T23; let V23; let Area3; //3rd silencer upstream data
    let P22; let T22; let V22; let Area2; //2nd silencer upstream data
    let P21; let T21; let V21; let Area1; //1st silencer upstream data

    let dpf; //some pressure difference, maybe factor? odd variable naming
    let dpf2; //some pressure difference, maybe factor? odd variable naming

    let geometryFactory = getGeometryFactory(model)

    if (model == "VST-SE") {
        if (Pcx / Pu < 5.8) {
            if (P2c <= Pu) {
                dpf = Math.pow(Pcx / 1.8 / Pu, 1.0 / 3.0);
                dpf2 = dpf;
                P21 = Pcx / 1.8;
            } else {
                dpf = Math.pow(P2c / Pu, 1.0 / 3.0);
                dpf2 = dpf;
                P21 = P2c;
            }
        } else if (Pcx / Pu < 9.2) {
            dpf = Math.sqrt(Pcx / (1.8 * 2.0 * Pu));
            dpf2 = dpf;
            P21 = Pu * 2.0 * dpf * dpf;
        } else {
            dpf = 2.0;
            dpf2 = Math.sqrt(Pcx / (1.8 * 2.0 * Pu));
            P21 = Pcx / 1.8;
        }
    } else { // for all other valves
        if (Pcx / Pu < 4.6) {
            if (P2c <= Pu) {
                dpf = Math.pow(Pcx / 1.8 / Pu, 1.0 / 3.0);
                dpf2 = dpf;
                P21 = Pcx / 1.8;
            } else {
                dpf = Math.pow(P2c / Pu, 1.0 / 3.0);
                dpf2 = dpf;
                P21 = P2c;
            }
        } else if (Pcx / Pu < 7.3) {
            dpf = Math.pow(Pcx / (1.8 * Pu), 1.0 / 3.0);
            dpf2 = dpf;
            P21 = Pu * dpf * dpf * dpf;
        } else {
            dpf = 1.6;
            dpf2 = Math.sqrt(Pcx / (1.8 * 1.6 * Pu));
            P21 = Pcx / 1.8;
        }
    }
    // Calculate the Pressure upstream the third Silencer
    P23 = Pu * dpf;
    // Calculate the required area for the third Silencer
    T23 = wtrPTPT(P1, T1, P23, 59, 85);
    V23 = 1 / wtrPTD(P23, T23, 59, 85, 7);
    Area3 = getFlowArea((geometryFactory * Q), P23, T23, Pu, sceS3_holeAlpha);
    //alert([P23,T23,V23,Area3]);


    // Calculate the Pressure upstream the second Silencer
    P22 = P23 * dpf2;
    // Calculate the required area for the second Silencer

    T22 = wtrPTPT(P1, T1, P22, 59, 85);
    V22 = 1 / wtrPTD(P22, T22, 59, 85, 7);
    Area2 = getFlowArea((geometryFactory * Q), P22, T22, P23, sceS2_holeAlpha);

    // Calculate the required area for the first Silencer
    T21 = wtrPTPT(P1, T1, P21, 59, 85);
    V21 = 1 / wtrPTD(P21, T21, 59, 85, 7);
    Area1 = getFlowArea(Q, P21, T21, P22, sceS1_holeAlpha);
    //alert([P21,T21,V21,Area1]);

    //alert("Area Ratio = [" + Area2 / Area1 + ", " + Area3 / Area2 + "] ");

    return {
        "area1": Area1, "area2": Area2, "area3": Area3,
        //getAreaThreePrt_DEBUG: { P21, T21, V21, P22, T22, V22, P23, T23, V23, Q, P1, T1, Pcx, P2c, Pu, model, sceS1_holeAlpha, sceS2_holeAlpha, sceS3_holeAlpha }, 
    }
}

function getSteamKv(Q1, P1, T1, P2) {
    // GetSteamKv(334000,36e5, 565+273.16, 8.81e5)
    //GetSteamKv(230000,36e5, 565+273.16, 6e5)
    //GetSteamKv(150000,18e5, 565+273.16, 3.88e5)
    /*  
    Basic function for calculation of Valve Capacity Kv (m3/h) for water in Steam Phase, as an output of  the Inlet  mass flow Q1 (kg/h), Inlet Pressure P1 (N/m2), Inlet Temperature T1 (K) and Outlet Pressure P2 (N/m2). When the equation passing the limit for supercritical flow: 
    Pratio < pow( K1, K2 ) 	  (Pratio = P2/P1)  which is around : 
    Pratio < 0.56 , P1 > 1.8 * P2 
    then P2 no longer will effect the equations result. 
    This equation is only for water in Steam phase and not for water in Liquid phase.
    */

    let V1 = 1 / wtrPTD(P1, T1, 59, 85, 7);
    let K = wtrPTG(P1, T1, 59, 85);
    let K1 = 2 / (K + 1);
    let K2 = K / (K - 1);
    let K3 = K / (K + 1);
    let K4 = 1 / (K - 1);
    let K6 = (K + 1) / K;
    let K7 = 2 / K;

    let Pratio = P2 / P1;
    let PVratio = (P1 / 1.0e5) / V1;
    let f1 = 0.05043 * Q1 * 0.621 / Math.sqrt(PVratio);
    let f2 = Math.sqrt(K3) * Math.pow(K1, K4);
    let f3 = Math.sqrt(K2 * (Math.pow(Pratio, K7) - Math.pow(Pratio, K6)));
    let Kv;

    if (Pratio > Math.pow(K1, K2)) { // Subcritical Flow
        Kv = f1 / f3;
    } else { // Supercritical flow
        Kv = f1 / f2;
    }
    return Kv;
}

function getLiquidKv(Q1, P1, T1, P2, IncludeDesuperheater) {
    //GetLiquidKv(102652,26e5,273.15+51,8.81e5+5.3e5,0)
    //GetLiquidKv(59333.6,26e5,273.15+51,3.88e5+3.7e5,0)      
    /*  
    Basic function for calculation of the Valve Capacity Kv (m3/h) for water in Liquid Phase, as an output of  the Inlet  mass flow Q1 (kg/h), Inlet Pressure P1 (N/m2), Inlet Temperature T1 (K) and Outlet Pressure P2 (N/m2). The Boolean (Int) value IncludeDesuperheater (IncDes) is set to True (1) if you want to calculate the estimated WaterKv for a Spraywater Valve connected to a Desuperheater or a DesuperheaterPart and P2 is Outlet Steam Pressure. If you want to calculate a single Water Valve, let  IncludeDesuperheater (IncDes) be set to False (0) then you also get the correct calculated value.
    This equation is only for water in Liquid phase and not for water in Steam phase. 
    */

    let Dp;
    if (IncludeDesuperheater) {  // Estimated WaterKv for SprayWater valve
        //   P1 - [WaterValve]---[Desuperheater] - P2
        let Dp2 = 0.5 * (P1 - P2); // Dp2 - Pressure drop across desuperheater
        if (Dp2 > 10e5) { Dp2 = 10e5; }
        Dp = P1 - (P2 + Dp2); // Dp - Pressure drop across water valve
        // P2 + Dp2 = Oulet pressure at Water Valve
    } else {  // WaterKv for total Pressuredrop
        Dp = P1 - P2;
    }
    let V = 1 / wtrPTD(P1, T1, 59, 85, 7);
    let Kv = (0.040344 * 0.621 / 0.8) * Q1 * Math.sqrt(V) / Math.sqrt(Dp / 1e5);
    return Kv;
}



//---------------------------------------------------not in use
function getDiameter(Q, V, c) {
    // Returns the diameter in mm    
    /*
    This function will give you the Diameter D (mm) as an output for the given Inlet  Mass flow  Q (kg/h), Specific Volume V (m3/kg) and Velocity c (m/s). Code as Follows:
    */

    return 18.80253582726 * Math.sqrt(Q * V / c);

}

function getVelocity(Q, V, D) {
    // Returns the velocity in m/s
    //GetVelocity( 334000, 1/wtrPTD(36e5,565,59,83,7),373.08)
    /*  
    This function will give you the Velocity c (m/s) as an output for the given Inlet  Mass flow  m (kg/h), Specific Volume V (m3/kg) and Diameter D (mm). Code as Follows:
    */
    return 353.53535354 * Q * V / (D * D);

}

/**
 * Calculates the maximum mass flow rate of water in steam phase through a valve.
 * @param {number} Kv - Valve Capacity (m³/h).
 * @param {number} P1 - Inlet Pressure (N/m²).
 * @param {number} T1 - Inlet Temperature (K).
 * @param {number} P2 - Outlet Pressure (N/m²).
 * @returns {number} The maximum mass flow rate Q1 (kg/h) for water in steam phase.
 * @description Calculates the maximum mass flow rate Q1 (kg/h) for water in steam phase through a valve,
 * based on the Valve Capacity Kv, Inlet Pressure P1, Inlet Temperature T1, and Outlet Pressure P2.
 * The equation is a turnaround of the GetSteamKv equation.
 * When Pratio = P2 / P1 exceeds a limit, P2 no longer affects the result.
 * This equation is only valid for water in the steam phase, not for water in the liquid phase.
 */
function getSteamValveMaxFlow(Kv, P1, T1, P2) {

    let V1 = 1 / wtrPTD(P1, T1, 59, 85, 7);

    let K = wtrPTG(P1, T1, 59, 85);
    let K1 = 2 / (K + 1);
    let K2 = K / (K - 1);
    let K3 = K / (K + 1);
    let K4 = 1 / (K - 1);
    let K6 = (K + 1) / K;
    let K7 = 2 / K;

    let Pratio = P2 / P1;
    let PVratio = (P1 / 1.0e5) / V1;

    let f1 = Math.sqrt(PVratio) * Kv / (0.621 * 0.05043);
    let f2 = Math.sqrt(K3) * Math.pow(K1, K4);
    let f3 = Math.sqrt(K2 * (Math.pow(Pratio, K7) - Math.pow(Pratio, K6)));
    let Q;

    if (Pratio > Math.pow(K1, K2)) { // Subcritical
        Q = f1 * f3;
    } else { // Supercritical
        Q = f1 * f2;
    }
    return Q;

}
//---------------------------------------------------not in use (end)




//---------------------------------------------------------------
// - - - - - - -   DISPLAY RESULTS FUNCTIONS  - - - - - - - - - -
//---------------------------------------------------------------

//stage indices: 
// 0 - strainer (uncontrolled cage, BTCQL only)
// 1 - pce (controlled cage)
// 2 - bore
// 3 - seat basket PRT
// 4 - diffuser PRT1
// 5 - diffuser PRT2
// 6 - diffuser PRT3

//prt sizing result
function BTG_area_seatbasket(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceSB_area_drilled : 0 }
function BTG_area_pr1(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS1_area_drilled : 0 }
function BTG_area_pr2(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS2_area_drilled : 0 }
function BTG_area_pr3(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS3_area_drilled : 0 }
function BTG_qtyholes_seatbasket(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceSB_holeQty : 0 }
function BTG_qtyholes_pr1(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS1_holeQty : 0 }
function BTG_qtyholes_pr2(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS2_holeQty : 0 }
function BTG_qtyholes_pr3(prtUserJSON) { let obj = JSON.parse(prtUserJSON); return (obj.initialized === true) ? obj.sceS3_holeQty : 0 }
//valve results
function BTG_rated_cap(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.single.capacity_rated, 0) : 0 }
function BTG_spare_cap(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.single.spare_capacity_percent, 1) : 0 }
function BTG_rated_cap_sacrif(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.single.capacity_rated_sacrif, 0) : 0 }
function BTG_spare_cap_sacrif(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.single.spare_capacity_percent_sacrif, 1) : 0 }
//staging results table
function BTG_required_cap(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].req_capacity, 1) : 0 }
function BTG_percent_cap(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].capacity_percent, 1) : 0 }
function BTG_percent_stroke(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].stroke_percent, 1) : 0 }
function BTG_pce_utilization(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].pce_utlization, 1) : 0 }
function BTG_steam_p_inlet(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_p1, 1) : 0 }
function BTG_steam_t_inlet(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_t1, 1) : 0 }

function BTG_steam_p_pce(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi1, 1) : 0 }
function BTG_steam_t_pce(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti1, 1) : 0 }
function BTG_steam_d_pce(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_di1, 1) : 0 }
function BTG_steam_p_bore(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi2, 1) : 0 }
function BTG_steam_t_bore(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti2, 1) : 0 }
function BTG_steam_m_bore(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_mi2, 3) : 0 }
function BTG_steam_p_seatbasket(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi3, 1) : 0 }
function BTG_steam_t_seatbasket(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti3, 1) : 0 }
function BTG_steam_d_seatbasket(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_di3, 1) : 0 }
function BTG_steam_p_pr1(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi4, 1) : 0 }
function BTG_steam_t_pr1(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti4, 1) : 0 }
function BTG_steam_d_pr1(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_di4, 1) : 0 }
function BTG_steam_p_pr2(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi5, 1) : 0 }
function BTG_steam_t_pr2(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti5, 1) : 0 }
function BTG_steam_d_pr2(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_di5, 1) : 0 }
function BTG_steam_p_pr3(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_pi6, 1) : 0 }
function BTG_steam_t_pr3(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ti6, 1) : 0 }
function BTG_steam_d_pr3(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_di6, 1) : 0 }
function BTG_steam_ann_mach(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_ann_m, 3) : 0 }
function BTG_steam_inj_vel(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_inj_c, 2) : 0 }
function BTG_steam_inj_kp(sizingoutJSON, cond) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundResult(obj.results[cond - 1].steam_inj_kp, 2) : 0 }
//pressure ratio over each stage
function BTG_pstg0_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg0_ratio, 3) : 0 }
function BTG_pstg1_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg1_ratio, 3) : 0 }
function BTG_pstg2_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg2_ratio, 3) : 0 }
function BTG_pstg3_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg3_ratio, 3) : 0 }
function BTG_pstg4_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg4_ratio, 3) : 0 }
function BTG_pstg5_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg5_ratio, 3) : 0 }
function BTG_pstg6_ratio(sizingoutJSON) { let obj = JSON.parse(sizingoutJSON); return (obj.initialized === true) ? roundNumber(obj.single.pstg6_ratio, 3) : 0 }