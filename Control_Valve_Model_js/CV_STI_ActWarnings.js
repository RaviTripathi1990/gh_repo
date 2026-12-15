
/**
 * @author Ravi Tripathi
 * @lastModified 2026-07-21
 * 
 */


function sti_Act_warning(actModel, failwithSpring, actSize, actStroke, installedThrust, springPackage, upperExtraStroke, lowerExtraStroke,modulatingStroke) {


    if (actModel!=="SCV" &&actModel!=="SCVM") {
        return emptySTIWarning();
    }

    



    let springRate = 0;
    let springMaxDeflection = 0;
    let deltaX_pre = 0;

    let springWarn_singleActingOpen = "";
    let springWarn_singleActingClose = "";
    let springWarn_doubleActingOpen = "";
    let springWarn_doubleActingClose = "";

    let springWarn_installedForce = "";

    const { value, unit } = getValueAndUnit(modulatingStroke);
    let modulatingStroke_value=value;
    if(unit=="in"){modulatingStroke_value=value*25.4}else{modulatingStroke_value=value*1}

    let total_reqStroke_open = modulatingStroke_value 
    let total_reqStroke_close = modulatingStroke_value
    let max_allowable_Spring_comp_load = 0;



    
 

    


    if (failwithSpring == "Yes") {


        springRate = MyTwoWayLookup(Table_SpringDetail, springPackage, "springRate_N/mm");
        springMaxDeflection = MyTwoWayLookup(Table_SpringDetail, springPackage, "Sn_nom_mm");
        deltaX_pre = installedThrust / springRate;
        total_reqStroke_open = deltaX_pre + modulatingStroke_value + upperExtraStroke;
        total_reqStroke_close = deltaX_pre + modulatingStroke_value + lowerExtraStroke;
        max_allowable_Spring_comp_load = springRate * springMaxDeflection;


        if (total_reqStroke_open > springMaxDeflection) {
            springWarn_singleActingOpen = "Selected Spring Package is not suitable"
        }

        if (total_reqStroke_close > springMaxDeflection) {
            springWarn_singleActingClose = "Selected Spring Package is not suitable"
        }

        if (installedThrust > max_allowable_Spring_comp_load) {
            springWarn_installedForce = "Exceeded Max. Allowable limit for selected Spring Package"
        }

        springWarn_doubleActingOpen = springWarn_singleActingOpen;
        springWarn_doubleActingClose = springWarn_singleActingClose;
    }

    let obj_json = "";

    obj_json = {

        STI_warnings: "Enabled",
        springWarn_singleActingOpen: springWarn_singleActingOpen,
        springWarn_singleActingClose: springWarn_singleActingClose,
        springWarn_doubleActingOpen: springWarn_doubleActingOpen,
        springWarn_doubleActingClose: springWarn_doubleActingClose,
        springWarn_installedForce: springWarn_installedForce,
        max_allowable_Spring_comp_load: max_allowable_Spring_comp_load,

        DEBUG: {

            total_reqStroke_open: total_reqStroke_open,
            springMaxDeflection: springMaxDeflection,
            total_reqStroke_close: total_reqStroke_close,
            springRate: springRate,
            actSize: actSize,
            modulatingStroke: modulatingStroke,
            modulatingStroke_value:modulatingStroke_value,
            installedThrust: installedThrust,
            springPackage: springPackage,
            upperExtraStroke: upperExtraStroke,
            lowerExtraStroke: lowerExtraStroke,

        }

    }

    let output_JSON = JSON.stringify(obj_json);
    return output_JSON
}


function display_STI_springWarning(STI_ActWarning_JSON, keyValue) {

    let STI_SpringWarn_obj = JSON.parse(STI_ActWarning_JSON);
    let output = STI_SpringWarn_obj[keyValue]

    return output

}


function emptySTIWarning() {


    let obj_json = "";

    obj_json = {

        STI_warnings: "Not Enabled",
        springWarn_singleActingOpen: "",
        springWarn_singleActingClose: "",
        springWarn_doubleActingOpen: "",
        springWarn_doubleActingClose: "",
        springWarn_installedForce: "",
        max_allowable_Spring_comp_load: 0,


    }

    let output_JSON = JSON.stringify(obj_json);
    return output_JSON


}


function getValueAndUnit(str) {
    const [value, unit] = str.trim().split(/\s+/);
    return {
        value: Number(value),
        unit
    };
}