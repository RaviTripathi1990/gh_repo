/**
 * @author Ravi Tripathi
 * @lastModified 2026-08-25
 *
 */


//-----------------REQUIRED ACTUATOR THRUST AND AREA-----------------------------------------------------------------------------------
function reqactsize(inputJSON, vdinJSON, actsizeoutJSON, actinputJSON, unit_actpress_index, unit_actforce_index, unit_springrate_index, UserForceJSON, sti_SpringRate, sti_springInstalledLoad, sti_inletActVolume, sti_outletActVolume, actSizePressureOpt, actSeatPressureOpt) {


    //Note: in this function sizing logic has been seperated for STI Actuator, so that in future if any changes required can be easily done. 


    // input object has all info from setup and Sizing page [UnitIndex,apply_req,sizing_option..etc]
    var inputObj = JSON.parse(inputJSON)        
    var unit_pressserv = inputObj.unitpressserv; 
    var unit_press_act = inputObj.unit_act_pressure;
    var unitweight = inputObj.unitweight;
    var sizingOption = inputObj.sizing_opt
    var numconds = inputObj.num_conds

    // Actuator Input Object has all the information from Actuator Selection and Sizing page [Actuator type, actuator size, actuator stroke, supply pressure..etc]
    var actinputObj = JSON.parse(actinputJSON)
    var press_sup_max = actinputObj.press_sup_max; 
    var press_sup_min = actinputObj.press_sup_min; 
    var press_set_min = actinputObj.press_set_min; 
    var sizing_opt = actinputObj.sizingopt;
    var press_shut_in = actinputObj.pressshutin; 
    var press_shut_out = actinputObj.pressshutout; 
    var safefac_opt = actinputObj.safefacopt;
    var safetyfactor = actinputObj.safetyfactor; 
    var actType = actinputObj.actType; 
    var actmodel = actinputObj.actmodel;
    var actareain2 = actinputObj.actareain2; 
    var actaction = actinputObj.actaction; 
    var actstroke = actinputObj.actstroke;
    var failsprings = actinputObj.failsprings; 
    var springdir = actinputObj.springdir; 
    var springdef = actinputObj.springdef;
    var springpack = actinputObj.springpack; 
    var springinstload = actinputObj.springinstload; 
    var springrate = actinputObj.springrate;
    var springP1 = actinputObj.springP1; 
    var springP2 = actinputObj.springP2;
    var unit_lengthIndex = actinputObj.unit_lengthIndex;
    var unit_act_length = actinputObj.unit_act_length;
    var unit_act_press = actinputObj.unit_act_press;
    var unit_act_force = actinputObj.unit_act_force;
    var unit_act_rate = actinputObj.unit_act_rate;
    var actinvolin3 = actinputObj.actinvolin3;
    var actoutvolin3 = actinputObj.actoutvolin3;
    var actSetPress = actinputObj.actSetPress;

    // valve input object has details of plug,seal, packing,plugStroke
    var vdinObj = JSON.parse(vdinJSON)
    var model = vdinObj.model; 
    var flowdir = vdinObj.flowdir; 
    var seatleak = vdinObj.seatleak;
    var plugtype = vdinObj.plugtype; 
    var plugsealdia = vdinObj.plugsealdia;
    var plugstepdia = vdinObj.plugstepdia; 
    var plugstroke = vdinObj.stroke;
    var stemdia = vdinObj.stemdia; 
    var plugsealtype = vdinObj.plugsealtype; 
    var plugseallength = vdinObj.plugseallength;
    var plugsealcof = vdinObj.plugsealcof; 
    var packingtype = vdinObj.packingtype; 
    var packinglength = vdinObj.packinglength;
    var packingcof = vdinObj.packingcof; 
    var unitplugassy_length = vdinObj.unitplugassy_length;
    var unitplugassy_weight = vdinObj.unitplugassy_weight; 
    var unitbodyassy_length = vdinObj.unitbodyassy_length;
    var seattype = vdinObj.seattype;
    var stemMat = vdinObj.stemMat;
    var packingmaterial = vdinObj.pkgType;

    // actuator sizing output object has all the actuator sizing results [required forces, available forces..etc]
    var actsizeoutObj = JSON.parse(actsizeoutJSON)
    var pli = actsizeoutObj.pli; 
    var shutoffthrust = actsizeoutObj.shutoffthrust;
    var ftlrunning = actsizeoutObj.ftlrunning; 
    var ftlseat = actsizeoutObj.ftlseat;
    var ftcrunning = actsizeoutObj.ftcrunning; 
    var ftcseat = actsizeoutObj.ftcseat;
    var thrusttoseat = actsizeoutObj.thrusttoseat;		//var ftlseathunt = actsizeoutObj.ftlseathunt;
    var packMax = actsizeoutObj.plugfricmax
    var sealMax = actsizeoutObj.packfricmax
    var hydrunMax = actsizeoutObj.hydrunmax
    var plugweight = actsizeoutObj.plugweight;
    var plugseatdia = actsizeoutObj.seatDia;
    // [NIMA] ADDED DATE: 08-17-2023
    var sealfrictionload = actsizeoutObj.Conds[0].sealfrictionload;
    var packfricmax = actsizeoutObj.packfricmax;
    var springpreload = actsizeoutObj.springpreload;
    var Pu = actsizeoutObj.Conds[0].Pu;
    var Po = actsizeoutObj.Conds[0].Po;

    //-------------------------------------------------------------------------------
 
    var UserForceObj = JSON.parse(UserForceJSON)
    var hydrunMin = 1000000
    var pack_fric = []
    var seal_fric = []
    var hyd_run = []
    var hyd_seat = [] 	// NIMA M. ADDED DATE: 2023-08-17

    // alert("-----intial_actareain2:" + actareain2)

    const unit_springrate_lbf_in = 80;
    const unit_springrate_N_mm = 79;
    const unit_actforce_lbf = 20;
    const unit_length_in = 34;
    const unit_length_mm = 33;

    //alert("-----plugStroke_withoutConvert-->"+plugstroke)


    if (sizingOption == "User Enters Required Thrust Values") {

        // alert("----------Entered in User Entery  Thrust fields")

        var unit_force_index = UserForceObj.unit_actforce_index;

        var shutoffthrust_flag = UserForceObj.shutoff_inc;
        var shutoffthrust = UserForceObj.shutoff_force;
        var ftlseat_flag = UserForceObj.liftoff_inc;
        var ftlseat = UserForceObj.liftoff_force;
        var ftcseat_flag = UserForceObj.closeon_inc;
        var ftcseat = UserForceObj.closeon_force;
        var ftlrunning_flag = UserForceObj.runopen_inc;
        var ftlrunning = UserForceObj.runopen_force;
        var ftcrunning_flag = UserForceObj.runclose_inc;
        var ftcrunning = UserForceObj.runclose_force;
        var thrusttoseat_flag = UserForceObj.thrustToSeat_inc;
        var thrusttoseat = UserForceObj.thrustToSeat_force;


        shutoffthrust = unitconvert("force", shutoffthrust, unit_force_index, unit_actforce_lbf)
        ftlseat = unitconvert("force", ftlseat, unit_force_index, unit_actforce_lbf)
        ftcseat = unitconvert("force", ftcseat, unit_force_index, unit_actforce_lbf)
        ftlrunning = unitconvert("force", ftlrunning, unit_force_index, unit_actforce_lbf)
        ftcrunning = unitconvert("force", ftcrunning, unit_force_index, unit_actforce_lbf)
        thrusttoseat = unitconvert("force", thrusttoseat, unit_force_index, unit_actforce_lbf)


    }
    else if (sizingOption == "User Enters Pressure Drop and Plug Details") {



        for (var i = 0; i < numconds; i++) {
            pack_fric[i] = actsizeoutObj.Conds[i].packfrictionload
            seal_fric[i] = actsizeoutObj.Conds[i].sealfrictionload
            hyd_run[i] = actsizeoutObj.Conds[i].hydforcerun
            hyd_seat[i] = actsizeoutObj.Conds[i].hydforceseat
            /*if (pack_fric[i] > packMax) { packMax = pack_fric[i] }
            if (seal_fric[i] > sealMax) { sealMax = seal_fric[i] }
            if (hyd_run[i] > hydrunMax) { hydrunMax = hyd_run[i] }*/
            if (hyd_run[i] < hydrunMin) { hydrunMin = hyd_run[i] }
        }

    }

    //----------ADJUST FOR SAFETY FACTOR-----------------------

    if (safefac_opt == "Yes") {
        shutoffthrust = shutoffthrust // F63 DS402 
        ftcseat = ftcseat
        ftcrunning = (safetyfactor + 100) / 100 * ftcrunning
        ftlseat = ftlseat
        ftlrunning = (safetyfactor + 100) / 100 * ftlrunning
        thrusttoseat = ftcseat - shutoffthrust
    }


    //-----------DEFINE DEFAULT SPRING THRUSTS (AS APPLICABLE)---------------------

    var springpreload = 0
    var springcompload = 0

    if (failsprings == "Yes") {
        if (springdef == "Pressure") {
            if (actmodel == "MSD-III" || actmodel == "MSDIII") { unit_actpress_index = 68 }
            springP1 = unitconvert("pressure drop", springP1, unit_actpress_index, 68)					// convert to psi
            springP2 = unitconvert("pressure drop", springP2, unit_actpress_index, 68)					// convert to psi
            springpreload = (springP1) * actareain2
            springcompload = (springP2) * actareain2
            springrate = (springcompload - springpreload) / (actstroke * 1000 / 1000)

        } else {
            springpreload = unitconvert("force", springinstload, unit_actforce_index, 20)				// convert to lbf
            springrate = unitconvert("spring rate", springrate, unit_springrate_index, 80)				// convert to lbf/in
            springcompload = springpreload + springrate * (actstroke * 1000 / 1000)
        }
    }

    //-----------ESTIMATE MIN REQUIRED ACTUATOR SIZE-------------------

    var reqactarea_ftcseat = 0
    var reqactarea_ftcrunning = 0
    var reqactarea_ftlseat = 0
    var reqactarea_ftlrunning = 0
    var reqactarea_shutoff = 0
    var reqactarea = 0

    press_sup_min = unitconvert("pressure", press_sup_min, unit_press_act, 54)			// supply press in psiG
    press_sup_max = unitconvert("pressure", press_sup_max, unit_press_act, 54)			// supply press in psiG
    press_set_min = unitconvert("pressure", press_set_min, unit_press_act, 54)			// supply press in psiG

    let sti_pressureToSize = press_sup_min;
    let sti_pressureToSeat = press_sup_max;

    //actSizePressureOpt,actSeatPressureOpt

    sti_pressureToSize = (actSizePressureOpt == "Max. Supply Pressure") ? press_sup_max : press_sup_min;
    sti_pressureToSeat = (actSeatPressureOpt == "Min. Supply Pressure") ? press_sup_min : press_sup_max;




    if (actmodel == "MSD-III" || actmodel == "MSDIII") { press_sup_max = press_set_min }
    else if (actmodel == "SCV" || actmodel == "SCVM") { press_sup_max = press_sup_max }
    else if (press_sup_max > 100) { press_sup_max = 100 }



    //-----------DEFINE WARNINGS for Max Supply Pressrue (press_sup_max) for sizing of the actuator -------------------------------

    var check_suppressmax = 1					// 0 if not acceptable, 1 if acceptable
    var warn_presssupmax = ""

    if (press_sup_max > 100.1) { check_suppressmax = 0 }
    if (actmodel == "MSD-III" || actmodel == "MSDIII") { actaction = "Single" }

    if (check_suppressmax == 0) { warn_presssupmax = "Exceeds the recommended supply pressure for sizing of the actuator." }


    if (failsprings == "Yes") {
        if (actaction == "Single") {
            if (actmodel == "MSD-III" || actmodel == "MSDIII")		//Added by Aravind
            {
                if (springdir == "Open") {
                    reqactarea_ftlrunning = (Math.abs(ftlrunning) / (springP1))
                    reqactarea_ftlseat = (Math.abs(ftlseat) / (springP1))
                    reqactarea_ftcseat = (thrusttoseat / (press_set_min - springP2))
                }
                else {
                    reqactarea_ftcseat = (thrusttoseat / springP1)
                    reqactarea_ftlrunning = (Math.abs(ftlrunning) / (press_sup_min - springP2))
                    reqactarea_ftlseat = (Math.abs(ftlseat) / (press_sup_min - springP2))
                }
            }
            else {
                if (springdir == "Open") {
                    springpreload = springpreload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
                    reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_min)
                    reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_min)
                    reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
                } else {
                    springcompload = springcompload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
                    reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (press_sup_min)
                    reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (press_sup_min)
                }
            }
        }
        else {
            if (springdir == "Open") {
                springpreload = springpreload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
                reqactarea_ftcseat = (springcompload + Math.max(0, ftcseat * (-1))) / (press_sup_min * 0.8)
                reqactarea_ftcrunning = (springpreload + Math.max(0, ftcrunning * (-1))) / (press_sup_min * 0.8)
                reqactarea_ftlseat = (Math.max(0, ftlseat) - springcompload) / (press_sup_min * 0.8)
                reqactarea_ftlrunning = (Math.max(0, ftlrunning) - springpreload) / (press_sup_min * 0.8)
                reqactarea_shutoff = (springcompload + Math.max(0, thrusttoseat * (-1))) / (press_sup_max)
            } else {
                springcompload = springcompload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
                reqactarea_ftcseat = (Math.max(0, ftcseat * (-1)) - springpreload) / (press_sup_min * 0.8)
                reqactarea_ftcrunning = (Math.max(0, ftcrunning * (-1)) - springcompload) / (press_sup_min * 0.8)
                reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (press_sup_min * 0.8)
                reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (press_sup_min * 0.8)
                reqactarea_shutoff = (Math.max(0, thrusttoseat * (-1)) - springpreload) / (press_sup_max)
            }
        }
    } else {
        reqactarea_ftcseat = Math.max(0, ftcseat * (-1)) / (press_sup_min * 0.8)
        reqactarea_ftcrunning = Math.max(0, ftcrunning * (-1)) / (press_sup_min * 0.8)
        reqactarea_ftlseat = Math.max(0, Math.abs(ftlseat)) / (press_sup_min * 0.8)
        reqactarea_ftlrunning = Math.max(0, ftlrunning) / (press_sup_min * 0.8)
        reqactarea_shutoff = Math.max(0, thrusttoseat * (-1)) / (press_sup_max)

    }


    reqactarea = Math.max(reqactarea_ftcseat, reqactarea_ftcrunning, reqactarea_ftlseat, reqactarea_ftlrunning, reqactarea_shutoff)







    //-----------EVALUATE ACTUAL AVAILABLE ACTUATOR THRUST----------------

    availactforce_ftcseat = 0
    availactforce_ftcrunning = 0
    availactforce_ftlseat = 0
    availactforce_ftlrunning = 0
    availactforce_shutoff = 0
    availactforce_thrusttoseat = 0



    if (failsprings == "Yes") {

        if (actmodel == "SCV" || actmodel == "SCVM") {

            //------------- This section Added by Ravi for STI Actuators------------

            var springLoad_open = 0;
            var springLoad_seated = 0;

            sti_SpringRate = sti_SpringRate.substring(1) - 0; 				// converting string to num
            sti_springInstalledLoad = sti_springInstalledLoad - 0;         // converting string to num

            sti_SpringRate = Math.round(unitconvert("spring rate", sti_SpringRate * 1000, unit_springrate_N_mm, unit_springrate_lbf_in)) / 1000
            springrate = sti_SpringRate
            sti_springInstalledLoad = Math.round(unitconvert("force", sti_springInstalledLoad * 1000, unit_actforce_index, unit_actforce_lbf)) / 1000

            var deltaX_preload = sti_springInstalledLoad / sti_SpringRate // in

            plugstroke = unitconvert("length", plugstroke, unit_lengthIndex, unit_length_in)


            // alert("----unit_length_in-->"+unit_length_in)

            var sti_springLoad_max = (deltaX_preload + plugstroke) * sti_SpringRate //lbf
            var lowerExtraStroke = 1 //in
            var upperExtraStroke = 1 //in

            var deltaX_preload_stroke_lowerExtraStroke = deltaX_preload + plugstroke + lowerExtraStroke;
            var deltaX_preload_stroke_upperExtraStroke = deltaX_preload + plugstroke + upperExtraStroke;



            //----- calculation of required area for STI Actuator ---------------------

            //springcompload = springcompload - springrate * ((actstroke * 1000 - plugstroke * 1000) / 1000)
            reqactarea_ftcseat = (Math.max(0, ftcseat * (-1)) - springpreload) / (sti_pressureToSize * 0.8)
            reqactarea_ftcrunning = (Math.max(0, ftcrunning * (-1)) - springcompload) / (sti_pressureToSize * 0.8)
            reqactarea_ftlseat = (Math.max(0, ftlseat) + springpreload) / (sti_pressureToSize * 0.8)
            reqactarea_ftlrunning = (Math.max(0, ftlrunning) + springcompload) / (sti_pressureToSize * 0.8)
            reqactarea_shutoff = (Math.max(0, thrusttoseat * (-1)) - springpreload) / (sti_pressureToSeat)
            reqactarea = Math.max(reqactarea_ftcseat, reqactarea_ftcrunning, reqactarea_ftlseat, reqactarea_ftlrunning, reqactarea_shutoff)

            //-----------EVALUATE ACTUAL ACTUATOR THRUST----------------

            springpreload = sti_springInstalledLoad;		//I14
            springcompload = sti_springLoad_max;			//I18


            if (actaction == "Single") {
                if (springdir == "Open") {
                    availactforce_ftcseat = (sti_pressureToSize * 0.8 * actareain2) - springcompload
                    availactforce_ftcrunning = (sti_pressureToSize * 0.8 * actareain2) - springpreload
                    availactforce_ftlseat = springcompload
                    availactforce_ftlrunning = springpreload
                    availactforce_shutoff = (sti_pressureToSeat * actareain2) - springcompload
                    availactforce_thrusttoseat = (sti_pressureToSeat * actareain2) - springcompload
                } else {
                    availactforce_ftcseat = springpreload
                    availactforce_ftcrunning = springcompload
                    availactforce_ftlseat = (sti_pressureToSize * 0.8 * actareain2) - springpreload
                    availactforce_ftlrunning = (sti_pressureToSize * 0.8 * actareain2) - springcompload
                    availactforce_shutoff = springpreload
                    availactforce_thrusttoseat = springpreload
                }
            } else { // actAction is Double
                if (springdir == "Open") {
                    availactforce_ftcseat = (sti_pressureToSize * 0.8 * actareain2) - springcompload
                    availactforce_ftcrunning = (sti_pressureToSize * 0.8 * actareain2) - springpreload
                    availactforce_ftlseat = (sti_pressureToSize * 0.8 * actareain2) + springcompload
                    availactforce_ftlrunning = (sti_pressureToSize * 0.8 * actareain2) + springpreload
                    availactforce_shutoff = (sti_pressureToSeat * actareain2) - springcompload
                    availactforce_thrusttoseat = (sti_pressureToSeat * actareain2) - springcompload
                } else {

                    availactforce_ftcseat = (sti_pressureToSize * 0.8 * actareain2) + springpreload
                    availactforce_ftcrunning = (sti_pressureToSize * 0.8 * actareain2) + springcompload
                    availactforce_ftlseat = (sti_pressureToSize * 0.8 * actareain2) - springpreload
                    availactforce_ftlrunning = (sti_pressureToSize * 0.8 * actareain2) - springcompload
                    availactforce_shutoff = (sti_pressureToSeat * actareain2) + springpreload
                    availactforce_thrusttoseat = (sti_pressureToSeat * actareain2) + springpreload
                }
            }


        } else { // For NON STI Actuator 

            if (actaction == "Single") {
                if (springdir == "Open") {
                    availactforce_ftcseat = (press_sup_max * actareain2) - springcompload
                    availactforce_ftcrunning = (press_sup_max * actareain2) - springpreload
                    availactforce_ftlseat = springcompload
                    availactforce_ftlrunning = springpreload
                    availactforce_shutoff = (press_sup_max * actareain2) - springcompload
                    availactforce_thrusttoseat = (press_sup_max * actareain2) - springcompload
                } else {
                    availactforce_ftcseat = springpreload
                    availactforce_ftcrunning = springcompload
                    availactforce_ftlseat = (press_sup_max * actareain2) - springpreload
                    availactforce_ftlrunning = (press_sup_max * actareain2) - springcompload
                    availactforce_shutoff = springpreload
                    availactforce_thrusttoseat = springpreload
                }
            } else { // actAction is Double
                if (springdir == "Open") {
                    availactforce_ftcseat = (press_sup_min * 0.8 * actareain2) - springcompload
                    availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2) - springpreload
                    availactforce_ftlseat = (press_sup_min * 0.8 * actareain2) + springcompload
                    availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2) + springpreload
                    availactforce_shutoff = (press_sup_max * actareain2) - springcompload
                    availactforce_thrusttoseat = (press_sup_max * actareain2) - springcompload
                } else {

                    availactforce_ftcseat = (press_sup_min * 0.8 * actareain2) + springpreload
                    availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2) + springcompload
                    availactforce_ftlseat = (press_sup_min * 0.8 * actareain2) - springpreload
                    availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2) - springcompload
                    availactforce_shutoff = (press_sup_max * actareain2) + springpreload
                    availactforce_thrusttoseat = (press_sup_max * actareain2) + springpreload
                }
            }


        }

    } else { // Available force without Spring

        if (actmodel == "SCV" || actmodel == "SCVM") {

            availactforce_ftcseat = (sti_pressureToSize * 0.8 * actareain2)
            availactforce_ftcrunning = (sti_pressureToSize * 0.8 * actareain2)
            availactforce_ftlseat = (sti_pressureToSize * 0.8 * actareain2)
            availactforce_ftlrunning = (sti_pressureToSize * 0.8 * actareain2)
            availactforce_shutoff = (sti_pressureToSeat * actareain2)
            availactforce_thrusttoseat = (sti_pressureToSeat * actareain2)

        } else {

            availactforce_ftcseat = (press_sup_min * 0.8 * actareain2)
            availactforce_ftcrunning = (press_sup_min * 0.8 * actareain2)
            availactforce_ftlseat = (press_sup_min * 0.8 * actareain2)
            availactforce_ftlrunning = (press_sup_min * 0.8 * actareain2)
            availactforce_shutoff = (press_sup_max * actareain2)
            availactforce_thrusttoseat = (press_sup_max * actareain2)

        }

    }

    var check_ftcseat = 0					// 0 if not acceptable, 1 if acceptable
    var check_ftcrunning = 0				// 0 if not acceptable, 1 if acceptable
    var check_ftlseat = 0					// 0 if not acceptable, 1 if acceptable
    var check_ftlrunning = 0				// 0 if not acceptable, 1 if acceptable
    var check_shutoff = 0					// 0 if not acceptable, 1 if acceptable
    var check_actsize = 0					// 0 if not acceptable, 1 if acceptable

    if (availactforce_ftcseat > Math.max(0, ftcseat * (-1))) { check_ftcseat = 1 }
    if (availactforce_ftcrunning > Math.max(0, ftcrunning * (-1))) { check_ftcrunning = 1 }
    if (availactforce_ftlseat > Math.max(0, ftlseat)) { check_ftlseat = 1 }
    if (availactforce_ftlrunning > Math.max(0, ftlrunning)) { check_ftlrunning = 1 }
    if (availactforce_shutoff > Math.max(0, shutoffthrust + ftcseat * (-1))) { check_shutoff = 1 }
    if (check_ftcseat == 1 && check_ftcrunning == 1 && check_ftlseat == 1 && check_ftlrunning == 1 && check_shutoff == 1) { check_actsize = 1 }

    //added manually to bypass the checking for MSD-III
    if (actmodel == "MSD-III" || actmodel == "MSDIII") { check_actsize = 1; check_ftcseat = 1; check_ftcrunning = 1; check_ftlseat = 1; check_ftlrunning = 1; check_shutoff = 1 }



    //----------RESOLUTION------------------------------------------------------------------------------------------
  
    /**
     * Variable Definitions for Resolution Calculation
     *
     * Vi   = Inlet Actuator Volume
     * Vo   = Outlet Actuator Volume
     * L1   = Equivalent Inlet Volume Length
     * L2   = Equivalent Outlet Volume Length
     * AT   = Actuator Type
     *        [3: Diaphragm,
     *         4: STI Piston Without Spring,
     *         5: STI Spring Return,
     *         8: SP Piston Without Spring,
     *         9: SP Spring Return]
     *
     * A    = Actuator Area
     * ASM  = Actuator Spring Mode
     *        [0: No Spring, 1: Spring Close, 2: Spring Open]
     *
     * STK  = Plug Stroke
     * Hr   = Hydraulic Running Force
     * FSI  = Spring Installed Load
     * K    = Spring Rate
     * Fst  = Static Friction Force
     * Fdyn = Dynamic Friction Force
     * Ps   = Absolute Supply Pressure
     * Psa  = Maximum Actuator Piston Pressure
     * Pso  = Actuator Outlet Pressure
     * VFP  = Valve Fail Position
     *        [0: No Spring, 1: Spring Close, 2: Spring Open]
     */


    var Vi = actinvolin3
    var Vo = actoutvolin3
    var A = actareain2
    var AT = 0

    if (actmodel == "SCV" || actmodel == "SCVM") {

        Vi = sti_inletActVolume
        Vo = sti_outletActVolume
    }


    if (actmodel == "CCI" && failsprings == "No") { AT = 1 }
    else if (actmodel == "CCI" && failsprings == "Yes") { AT = 2 }
    else if (actmodel == "MSD-III" || actmodel == "MSDIII") { AT = 3 }
    else if (actmodel == "SC/V" || actmodel == "SCV" || actmodel == "SCVM" || actmodel == "STI_SCV" && failsprings == "No") { AT = 4 }
    else if (actmodel == "SC/V" || actmodel == "SCV" || actmodel == "SCVM" || actmodel == "STI_SCV" && failsprings == "Yes") { AT = 5 }
    //else if(actmodel == "STI_SCV" && failsprings == "No"){ AT = 4 }	 
    //else if(actmodel == "STI_SCV" && failsprings == "Yes"){ AT = 5 }
    else if (actmodel == "HE" && failsprings == "No") { AT = 6 }
    else if (actmodel == "HE" && failsprings == "Yes") { AT = 7 }
    else if (actmodel == "SP" && failsprings == "No") { AT = 8 }
    else if (actmodel == "SP" && failsprings == "Yes") { AT = 9 }



    var ASM = 0

    if (springdir == "Open") { ASM = 2 }
    else if (springdir == "Close") { ASM = 1 }

    var FSI = springpreload
    var K = springrate
    var Stk = plugstroke

    var Fst = packMax + sealMax
    var Fdyn = Fst / 1.3

    var Ps = unitconvert("pressure", press_sup_max, 54, 53)

    // alert("-------Fst-->" + Fst)
    // alert("-------Fdyn-->" + Fdyn)
    // alert("-------Ps-->" + Ps)
    // alert("-------Vi-->" + Vi)
    // alert("-------Vo-->" + Vo)
    // alert("-------Stk-->" + Stk)

    var L1 = 0
    var L2 = 0
    var SP = 0
    var SPtemp = 0
    var Ltemp = 0
    var hydrunPsa = 0
    var hydrunPso = 0
    var Psa = 0
    var Pso = 0
    var Res = 0
    var ResMax = 0
    var SPMax = 0
    //Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A

    // NIMA: Revised Resolution section per DS-402 | date: 8/22/2023
    for (var i = 0; i < 11; i++) {
        SP = i * 10 / 100

        L1 = Vi / A
        if (ASM == 2)
            L1 = L1 + Stk * (1 - SP)
        else
            L1 = L1 + Stk * SP

        L2 = Vo / A
        if (ASM == 2)
            L2 = L2 - Stk * (1 - SP)
        else
            L2 = L2 - Stk * SP



        /*	
	
            for (var j = 1; j <= 10; j++) {
                if (j == 1) { Pso = 0; Psa = 1 }
                else {
	
                    if (AT == 3) {
                        Pso = 14.7
                        if (ASM == 1) {
                            Psa = (Pso * A + hydrunMax + FSI + (K * Stk * SP) + Fst) / A;
                            Pso = (Psa * A - hydrunMin - FSI - (K * Stk * SP) - Fst) / A
                        }
                        else {
                            Psa = (Pso * A - hydrunMin + FSI + (K * Stk * (1 - SP)) + Fst) / A;
                            Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A
                        }
                    }
                    else {
                        Psa = Ps * (2 / 3);
                        Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A
	
                        //alert ("-----Psa-->"+Psa)
                        //alert ("-----Pso-->"+Pso)
                        //alert ("-----hydrunMax-->"+hydrunMax)
	
                    }
                }
	
            }
        	
            */



        if (AT == 3) {
            Pso = 14.7
            if (ASM == 1) {
                Psa = (Pso * A + hydrunMax + FSI + (K * Stk * SP) + Fst) / A;
                Pso = (Psa * A - hydrunMin - FSI - (K * Stk * SP) - Fst) / A
            }
            else {
                Psa = (Pso * A - hydrunMin + FSI + (K * Stk * (1 - SP)) + Fst) / A;
                Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1 - SP)) - Fst) / A
            }
        }
        else {
            Psa = Ps * (2 / 3);
            Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (SP)) - Fst) / A		// Revised one, below line commented by Ravi T
            //Pso = (Psa * A + hydrunMax - FSI - (K * Stk * (1-SP)) - Fst) / A   

        }




        Res = (Fst - Fdyn)
        Res = Res / ((1.4 * A * ((Psa / L1) + ((AT == 3) ? 0 : Pso / L2)) + K) * Stk)

        SPMax = SP
        //alert("-------SPMax-->" + SPMax)

        if (Res > ResMax) { ResMax = Res; SPMax = SP }

        //alert("-------ResMax-->" + ResMax)


    }

    ResMax = roundDyn(ResMax * 100)
    SPMax = SPMax * 100


    //alert("-------ResMax-->" + ResMax)
    //alert("-------SPMax-->" + SPMax)

    //----------------Resolution Warning-----------------------

    // DS402 Logic: =IF('DS101'!F41=1,IF(MAXA(F114:F115)>0.011,"Max Resolution for Teflon is 1.1%","Resolution is Acceptable"),IF(MAXA(F114:F115)>0.022,"Max Resolution for Grafoil is 2.2%","Resolution is Acceptable"))
    // CAUTION - Actuator resolution exceeds recommended maximum.  (Max should < 1.1% for teflon and < 2.2% for graphoil.)



    var warn_resolution = ""
    if (packingmaterial == "Teflon") {

        if (ResMax > 1.1) {
            warn_resolution = "Actuator resolution exceeds recommended maximum (Max Resolution for Teflon is 1.1%)."
        }
        else {
            warn_resolution = "Resolution is Acceptable."
        }

    }

    else if (packingmaterial == "Graphite") {

        if (ResMax > 2.2) {
            warn_resolution = "Actuator resolution exceeds recommended maximum (Max Resolution for Grafoil is 2.2%)."
        }
        else {
            warn_resolution = "Resolution is Acceptable."
        }
    }
    else {
        warn_resolution = "Undefined Packing Material."
    }


    var avail_pli = []
    var pli_warn = ""
    var pli_caution = ""
    //var pli_warn_start = "Est. PLI from Actuator is Less than " // NM: revised date: 10/22/2023
    var pli_warn_start = "Estimated PLI from Actuator is More than 5% Below ("
    var pli_warn_end = ") Required"
    var pli_caution_start = "Estimated PLI from Actuator is 5% or Less Below ("
    var pli_caution_end = ") Required"

    var MyTempVar = []
    var Thrust_Generated_Main_Seat = []

    for (var i = 0; i < numconds; i++) {

        if (AT == 3) {

            if (springdir == 'Close')
                MyTempVar[i] = 0
            else
                MyTempVar[i] = press_sup_max * actareain2
        }
        else
            MyTempVar[i] = press_sup_max * actareain2

        MyTempVar[i] = MyTempVar[i] + plugweight - packfricmax - sealfrictionload + springpreload

        if (plugtype == 3)
            MyTempVar[i] = MyTempVar[i] + Math.PI / 4 * ((Po[i] - 14.7) * (Math.pow(plugseatdia, 2) - Math.pow(stemdia, 2)) - (Pu[i] - 14.7) * Math.pow(plugseatdia, 2))
        else
            MyTempVar[i] = MyTempVar[i] + Math.min(hyd_run[i], hyd_seat[i])

        Thrust_Generated_Main_Seat[i] = MyTempVar[i]
        avail_pli[i] = roundDyn(Thrust_Generated_Main_Seat[i] / (plugseatdia * Math.PI))

        /*if(avail_pli[i] < pli){ pli_warn = pli_warn_start.concat(pli,pli_warn_end)}*/  // NM: revised date: 10/22/2023

        if (avail_pli[i] < pli * (1 - 5 / 100)) { pli_warn = pli_warn_start.concat(pli, pli_warn_end) }
        if (avail_pli[i] < pli && avail_pli[i] >= pli * (1 - 5.00 / 100)) { pli_caution = pli_caution_start.concat(pli, pli_caution_end) }

    }

    //-----------DEFINE WARNINGS-------------------------------

    var warn_ftcseat = ""
    var warn_ftcrunning = ""
    var warn_ftlseat = ""
    var warn_ftlrunning = ""
    var warn_shutoff = ""
    var warn_actsize = ""
    var warn_combo = ""

    if (check_actsize == 0) { warn_actsize = "Actuator is undersized!" }
    if (check_ftcseat == 0) {
        if (actaction == "Single" && springdir == "Close") { warn_ftcseat = " Insufficient spring to close on seat." }
        else { warn_ftcseat = " Insufficient thrust to close on seat." }
    }
    if (check_ftcrunning == 0) {
        if (actaction == "Single" && springdir == "Close") { warn_ftcrunning = " Insuffcient spring to close at full stroke." }
        else { warn_ftcrunning = " Insuffcient thrust to close at full stroke." }
    }
    if (check_ftlseat == 0) {
        if (actaction == "Single" && springdir == "Open") { warn_ftlseat = " Insufficient spring to lift off seat." }
        else { warn_ftlseat = " Insufficient thrust to lift off seat." }
    }
    if (check_ftlrunning == 0) {
        if (actaction == "Single" && springdir == "Open") { warn_ftlrunning = " Insufficient spring to open to full stroke." }
        else { warn_ftlrunning = " Insufficient thrust to open to full stroke." }
    }
    if (check_shutoff == 0) {
        if (actaction == "Single" && springdir == "Close") { warn_shutoff = "Insufficient spring to shutoff." }
        else { warn_shutoff = " Insufficient thrust to shutoff." }
    }
    warn_combo = warn_actsize.concat(warn_ftcseat, warn_ftcrunning, warn_ftlseat, warn_ftlrunning, warn_shutoff)


    //-----------CREATE JSON OUTPUT----------------------------


    if (actType != "Pneumatic") {
        ftcseat = 0; ftcrunning = 0; ftlseat = 0; ftlrunning = 0;
        thrusttoseat = 0; springpreload = 0; springcompload = 0; springrate = 0;
        reqactarea_ftcseat = 0; reqactarea_ftcrunning = 0; reqactarea_ftlseat = 0; reqactarea_ftlrunning = 0;
        reqactarea_shutoff = 0; reqactarea = 0; availactforce_ftcseat = 1; availactforce_ftcrunning = 1;
        availactforce_ftlseat = 1; availactforce_ftlrunning = 1; availactforce_shutoff = 1; check_ftcseat = 1;
        check_ftcrunning = 1; check_ftlseat = 1; check_ftlrunning = 1; check_shutoff = 1;
        check_actsize = 1; warn_combo = ""; springP1 = 0; springP2 = 0;
        check_suppressmax = 1;
    }


    var reqactsizeJSON = ""

    // alert ("------shutoffthrust"+shutoffthrust)

    var reqactsizeObj = {

        actmodel:actmodel,
        springdir:springdir,
        actaction:actaction,
        shutoffthrust: shutoffthrust,
        ftlrunning: ftlrunning,
        ftlseat: ftlseat,
        ftcseat: ftcseat,
        thrusttoseat: thrusttoseat,
        ftcrunning: ftcrunning,

        FSI,
        failsprings:failsprings, 
        springpreload,
        springrate: springrate,
        springcompload: springcompload,
        ValveFailPosition: springdir,
        sti_SpringRate: sti_SpringRate,
        sti_springInstalledLoad: sti_springInstalledLoad,
        press_sup_min: press_sup_min,
        press_sup_max: press_sup_max,
        actareain2: actareain2,


        reqactarea_ftcseat: reqactarea_ftcseat,
        reqactarea_ftcrunning: reqactarea_ftcrunning,
        reqactarea_ftlseat: reqactarea_ftlseat,
        reqactarea_ftlrunning: reqactarea_ftlrunning,
        reqactarea_shutoff: reqactarea_shutoff,
        reqactarea: reqactarea,

        availactforce_ftcseat: availactforce_ftcseat, availactforce_ftcrunning: availactforce_ftcrunning,
        availactforce_ftlseat: availactforce_ftlseat, availactforce_ftlrunning: availactforce_ftlrunning,
        availactforce_shutoff: availactforce_shutoff, availactforce_thrusttoseat: availactforce_thrusttoseat,

        check_ftcseat: check_ftcseat, check_ftcrunning: check_ftcrunning, check_ftlseat: check_ftlseat,
        check_ftlrunning: check_ftlrunning, check_shutoff: check_shutoff, check_actsize: check_actsize,

        warn_combo: warn_combo,
        springP1: springP1,
        springP2: springP2,

        avail_pli: Math.min(...avail_pli),
        //avail_pli:avail_pli,
        //asdf:actsizeoutObj.Conds[3].hydforcerun,
        Vi: Vi,
        Vo: Vo,
        spmax: SPMax,
        L1: L1,
        L2: L2,
        Fst: Fst,
        Fdyn: Fdyn,
        Ps: Ps,
        Psa: Psa,
        Pso: Pso,
        resmax: ResMax,

        pli_warn: pli_warn,
        warn_presssupmax: warn_presssupmax, check_suppressmax: check_suppressmax,
        pli_caution: pli_caution,
        warn_resolution: warn_resolution,
    }

    reqactsizeJSON = JSON.stringify(reqactsizeObj)
    return reqactsizeJSON


}
