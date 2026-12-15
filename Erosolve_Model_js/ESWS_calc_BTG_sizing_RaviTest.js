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




function BTG_sizingJSON_RaviTest(inputsJSON, condsJSON, designDataJSON, detailsValveJSON, detailsTrimJSON, detailsSacrificialTrimJSON, pceCurveJSON, pceCurveSacrificialJSON, prtUserJSON, trimInUsePerCondsJSON) {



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

    
    //-------Will  Check this Part later --------------------------
    const cacheKey = [inputsJSON, condsJSON, designDataJSON, detailsValveJSON, detailsTrimJSON, detailsSacrificialTrimJSON, pceCurveJSON, pceCurveSacrificialJSON, prtUserJSON, trimInUsePerCondsJSON].join("+")

        if (btgValveResultsCache.has(cacheKey)) {
            return btgValveResultsCache.get(cacheKey)
        }

    







    let condObj = [];

    for (let i = 0; i < num_conds; i++) {

        let step = {

            check_cond: conds[i].condcheck,


        }

        condObj.push(step)

    }





    let returnObj = {

        isApplyReq: isApplyReq,
        num_conds: num_conds,
        condObj: condObj,

    }


    return JSON.stringify(returnObj)

}