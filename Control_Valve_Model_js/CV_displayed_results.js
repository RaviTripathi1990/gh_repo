// last update: 2026-06-30
// updated by: Ravi Tripathi

//-------------KCV COST MODEL OUTPUTS------------------------------------------------------

function KCV_body(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_BodyTotalCst; return output }
function KCV_IBR(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_IBRcertiCst; return output }
function KCV_PMI(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PMIcertiCst; return output }
function KCV_Ship(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_SHIPcertiCst; return output }
function KCV_CEPED(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_CEPEDcertiCst; return output }
function KCV_TRCU(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_TRCUcertiCst; return output }
function KCV_ATEX(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_ATEXcertiCst; return output }
function KCV_CRN(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_CRNcertiCst; return output }
function KCV_CEPED_III(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_CRNcertiCst; return output }
function KCV_CRN_New(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_CRNcertiCst; return output }
function KCV_bonnet(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_BonnetTotalCst; return output }
function KCV_seat(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_SeatTotalCst; return output }
function KCV_plugAssy(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PlugAssmTotalCst; return output }
function KCV_pce(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PCEAssmTotalCst; return output }


function KCV_SoftGoods(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_softGoodsCst; return output }
function KCV_FlushOut(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_BlowOutKit; return output }
function KCV_FlushThru(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_BlowThroughKit; return output }
function KCV_HydroTestKit(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_HydroKit; return output }

function KCV_BalCylOrGuide(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = (Obj.CPQ_BalCylOrGuideTotalCst); return output }
function KCV_Gasket(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_GasketCsts; return output }
//function KCV_Bolting(KCV_JSON){	var Obj = JSON.parse(KCV_JSON);		var output = Obj.CPQ_BoltingCst;				return output}

function KCV_bodyAssy(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_BalCylOrGuideTotalCst = Obj.CPQ_BalCylOrGuideTotalCst; var CPQ_SpacerTotalCst = Obj.CPQ_SpacerTotalCst;
    var CPQ_FlangeTotalCst = Obj.CPQ_FlangeTotalCst; var CPQ_GasketCsts = Obj.CPQ_GasketCsts; var CPQ_BoltingCst = Obj.CPQ_BoltingCst;
    //var CPQ_bodyAssyCst = CPQ_BalCylOrGuideTotalCst + CPQ_SpacerTotalCst + CPQ_FlangeTotalCst + CPQ_GasketCsts + CPQ_BoltingCst
    var CPQ_bodyAssyCst = CPQ_SpacerTotalCst + CPQ_FlangeTotalCst + CPQ_BoltingCst
    return CPQ_bodyAssyCst
}

function KCV_seal(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_BalSealCsts; return output }
function KCV_packing(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PackingAssmCsts; return output }

function KCV_actuator(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_ActMatnLabTotalCst = Obj.CPQ_ActMatnLabTotalCst;
    var CPQ_TravelStopperCst = Obj.CPQ_TravelStopperCst; var CPQ_StemBootCst = Obj.CPQ_StemBootCst;
    var CPQ_ActTotalCst = CPQ_ActMatnLabTotalCst + CPQ_TravelStopperCst + CPQ_StemBootCst;
    if (CPQ_ActMatnLabTotalCst == 0) { CPQ_ActTotalCst = 0 }
    return CPQ_ActTotalCst
}

function KCV_positioner(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PositionerCst; return output }
function KCV_filterReg(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_FilterRegCst; return output }
function KCV_solenoid(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_SolenoidCst; return output }
function KCV_transmitter(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_TransmitterCst; return output }
function KCV_limitSwitch(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_LimitSwitchCst; return output }
function KCV_valve3Way(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_Valve3WayCst; return output }
function KCV_volumeBooster(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_VolumeBoosterCst; return output }
function KCV_quickExhaust(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_QuickExhaustCst; return output }
function KCV_tripValve(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_TripValveCst; return output }
function KCV_junctionBox(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_JunctionBoxCst; return output }
function KCV_volumeTank(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_VolumeTankCst; return output }
function KCV_linkages(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_AccMounting_BrakcetLineageCst; return output }
function KCV_Motion_Converter(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_MotionConvertorCst; return output }

function KCV_schematic(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_MotionConvertorCst = Obj.CPQ_MotionConvertorCst;
    var CPQ_AccMounting_FittingMatCst = Obj.CPQ_AccMounting_FittingMatCst; var CPQ_AccMounting_TubingmatCst = Obj.CPQ_AccMounting_TubingmatCst;
    var CPQ_schematicCst = CPQ_AccMounting_FittingMatCst + CPQ_AccMounting_TubingmatCst //+CPQ_MotionConvertorCst (12th June - kept it as a seperate cost)
    return CPQ_schematicCst
}

function KCV_assembly(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_ValveAssmCst = Obj.CPQ_ValveAssmCst;
    var CPQ_AccMounting_LaborCst = Obj.CPQ_AccMounting_LaborCst; var CPQ_ActMountingCst = Obj.CPQ_ActMountingCst;
    var CPQ_TARelatedCst = Obj.CPQ_TARelatedCst;

    var CPQ_InwardChargesCst = (Obj.CPQ_InwardChargesCst === undefined) ? 0 : Obj.CPQ_InwardChargesCst;  //for SriCity
    var CPQ_TotalShopHrsCst = (Obj.CPQ_TotalShopHrsCst === undefined) ? 0 : Obj.CPQ_TotalShopHrsCst;     //for SriCity
    var CPQ_OSPCst = (Obj.CPQ_OSPCst === undefined) ? 0 : Obj.CPQ_OSPCst;                                //for SriCity 

    var CPQ_AssemblyCst = CPQ_ValveAssmCst + CPQ_AccMounting_LaborCst + CPQ_ActMountingCst + CPQ_TARelatedCst + CPQ_InwardChargesCst + CPQ_TotalShopHrsCst + CPQ_OSPCst
    return CPQ_AssemblyCst
}

function KCV_DE(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_DERelatedTotalCst; return output }
function KCV_QA(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_QARelatedTotalCst; return output }
function KCV_PM(KCV_JSON) { var Obj = JSON.parse(KCV_JSON); var output = Obj.CPQ_PMRelatedTotalCst; return output }

function KCV_stdTest(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_HydroTestCst = Obj.CPQ_HydroTestCst;
    var CPQ_LeakTestCst = Obj.CPQ_LeakTestCst; var CPQ_CalibrationTestCst = Obj.CPQ_CalibrationTestCst;
    var CPQ_stdTestCst = CPQ_HydroTestCst + CPQ_LeakTestCst + CPQ_CalibrationTestCst;
    return CPQ_stdTestCst
}

function KCV_inspect(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_NDELaborCst = Obj.CPQ_NDELaborCst;
    var CPQ_LPILaborCst = Obj.CPQ_LPILaborCst; var CPQ_PMILaborCst = Obj.CPQ_PMILaborCst;
    var CPQ_WallThkCst = Obj.CPQ_WallThkCst;
    var CPQ_FatWitnesCst = Obj.CPQ_FatWitnesCst;
    var CPQ_specNDECst = CPQ_NDELaborCst + CPQ_LPILaborCst + CPQ_PMILaborCst + CPQ_WallThkCst + CPQ_FatWitnesCst
    return CPQ_specNDECst
}

function KCV_specTest(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_CvTestCst = Obj.CPQ_CvTestCst;
    var CPQ_ActHyseresisTestCst = Obj.CPQ_ActHyseresisTestCst; var CPQ_SourceInspCst = Obj.CPQ_SourceInspCst;
    var CPQ_DynamicTestCst = Obj.CPQ_DynamicTestCst; var CPQ_SignatureTestCst = Obj.CPQ_SignatureTestCst;
    var CPQ_IPAHeliumLeakTestCst = Obj.CPQ_IPAHeliumLeakTestCst; var CPQ_TAInspectionCst = Obj.CPQ_TAInspectionCst;
    var CPQ_HardnessTestCst = Obj.CPQ_HardnessTestCst;
    var CPQ_FerritContentCost = Obj.CPQ_FerritContentCost;
    var CPQ_ImpactTestCost = Obj.CPQ_ImpactTestCost;
    var CPQ_ImpactTestCryoCost = Obj.CPQ_ImpactTestCryoCost;
    var CPQ_IntergranularCorrosTestCost = Obj.CPQ_IntergranularCorrosTestCost;
    var CPQ_CryoTestCst = Obj.CPQ_CryoTestCst;
    var CPQ_FugEmisTestCst = Obj.CPQ_FugEmisTestCst;
    var CPQ_10204PressBoundCst = Obj.CPQ_10204PressBoundCst;

    var CPQ_specTestCst = CPQ_CvTestCst + CPQ_ActHyseresisTestCst + CPQ_SourceInspCst + CPQ_DynamicTestCst + CPQ_SignatureTestCst + CPQ_IPAHeliumLeakTestCst + CPQ_TAInspectionCst + CPQ_HardnessTestCst + CPQ_FerritContentCost + CPQ_ImpactTestCost + CPQ_ImpactTestCryoCost + CPQ_IntergranularCorrosTestCost + CPQ_CryoTestCst + CPQ_FugEmisTestCst + CPQ_10204PressBoundCst
    return CPQ_specTestCst
}


function KCV_specDocs(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_QualityPlanDocCst = Obj.CPQ_QualityPlanDocCst;
    var CPQ_JQRDocCst = Obj.CPQ_JQRDocCst; var CPQ_TPDocCst = Obj.CPQ_TPDocCst;
    var CPQ_QVD_DocCst = Obj.CPQ_QVD_DocCst;
    var CPQ_specDocsCst = CPQ_QualityPlanDocCst + CPQ_JQRDocCst + CPQ_TPDocCst + CPQ_QVD_DocCst
    return CPQ_specDocsCst
}

function KCV_tagPaintCrate(KCV_JSON) {
    var Obj = JSON.parse(KCV_JSON); var CPQ_SpcailTaggingCst = Obj.CPQ_SpcailTaggingCst;
    var CPQ_ValvePaitingCst = Obj.CPQ_ValvePaitingCst; var CPQ_CratingTotalCst = Obj.CPQ_CratingTotalCst;
    var CPQ_NACEPaintCst = (Obj.CPQ_NACEPaintCst === undefined) ? 0 : Obj.CPQ_NACEPaintCst;
    var CPQ_TagPaintCrateCst = CPQ_SpcailTaggingCst + CPQ_ValvePaitingCst + CPQ_CratingTotalCst + CPQ_NACEPaintCst
    return CPQ_TagPaintCrateCst
}


//-------------ACTUATOR THRUST, RESOLUTION, PLI & BUCKLING---------------------------------

function disp_act_hunting_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var hunting_warn = Obj.hunting_warn;
    return hunting_warn;
}
function disp_act_hunting(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var hunting = Obj.hunting;
    return hunting;
}

function disp_req_shutoff_thrust(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var shutoff = Obj.shutoffthrust;
    shutoff = roundDyn(unitconvert("force", shutoff, 20, unit_force));
    return shutoff;
}

function disp_req_thrust_toseat(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var thrustseat = Obj.thrusttoseat;
    thrustseat = Math.abs(roundDyn(unitconvert("force", thrustseat, 20, unit_force)));
    return thrustseat;
}

function disp_avail_shutoff_thrust(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var shutoff = Obj.availactforce_shutoff;
    shutoff = roundDyn(unitconvert("force", shutoff, 20, unit_force));
    return shutoff;
}

//------ACTDatasheet-----------------------------------

function disp_req_ftlrunning(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var req_ftlrunning = Obj.ftlrunning;
    req_ftlrunning = roundDyn(unitconvert("force", req_ftlrunning, 20, unit_force));
    return req_ftlrunning;
}

function disp_req_ftlseat(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var req_ftlseat = Obj.ftlseat;
    req_ftlseat = roundDyn(unitconvert("force", req_ftlseat, 20, unit_force));
    return req_ftlseat;
}

function disp_req_ftcrunning(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var req_ftcrunning = Obj.ftcrunning;
    req_ftcrunning = roundDyn(unitconvert("force", req_ftcrunning, 20, unit_force));
    return req_ftcrunning;
}

function disp_req_ftcseat(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var req_ftcseat = Obj.ftcseat;
    req_ftcseat = roundDyn(unitconvert("force", req_ftcseat, 20, unit_force));
    return req_ftcseat;
}

// available act force------

function disp_avl_ftlrunning(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var avl_ftlrunning = Obj.availactforce_ftlrunning;
    avl_ftlrunning = roundDyn(unitconvert("force", avl_ftlrunning, 20, unit_force));
    return avl_ftlrunning;
}

function disp_avl_ftlseat(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var avl_ftlseat = Obj.availactforce_ftlseat;
    avl_ftlseat = roundDyn(unitconvert("force", avl_ftlseat, 20, unit_force));
    return avl_ftlseat;
}

function disp_avl_ftcrunning(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var avl_ftcrunning = Obj.availactforce_ftcrunning;
    avl_ftcrunning = roundDyn(unitconvert("force", avl_ftcrunning, 20, unit_force));
    return avl_ftcrunning;
}

function disp_avl_ftcseat(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var avl_ftcseat = Obj.availactforce_ftcseat;
    avl_ftcseat = roundDyn(unitconvert("force", avl_ftcseat, 20, unit_force));
    return avl_ftcseat;
}

//  available Spring Load

function disp_avl_spring_preload(JSONoutput, unit_force) {

    const unit_force_N = 19;
    const unit_force_lbf = 20;

    var Obj = JSON.parse(JSONoutput);
    var avl_spring_preload = Obj.springpreload;
    avl_spring_preload = roundDyn(unitconvert("force", avl_spring_preload, unit_force_lbf, unit_force));
    return avl_spring_preload;
}

function disp_avl_spring_compload(JSONoutput, unit_force) {
    const unit_force_N = 19;
    const unit_force_lbf = 20;
    var Obj = JSON.parse(JSONoutput);
    var avl_spring_compload = Obj.springcompload;
    avl_spring_compload = roundDyn(unitconvert("force", avl_spring_compload, unit_force_lbf, unit_force));
    return avl_spring_compload;
}

function disp_avl_spring_rate(JSONoutput, unit_spring_rate) {


    const unit_springrate_N_mm = 79;
    const unit_springrate_lbf_in = 80;

    var Obj = JSON.parse(JSONoutput);
    var avl_spring_rate = Obj.springrate;
    avl_spring_rate = roundDyn(unitconvert("spring rate", avl_spring_rate, unit_springrate_lbf_in, unit_spring_rate));
    return avl_spring_rate;
}

function disp_plugfricmax(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var force_plugfricmax = Obj.plugfricmax;
    force_plugfricmax = roundDyn(unitconvert("force", force_plugfricmax, 20, unit_force));
    return force_plugfricmax;
}

function disp_packfricmax(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var force_packfricmax = Obj.packfricmax;
    force_packfricmax = roundDyn(unitconvert("force", force_packfricmax, 20, unit_force));
    return force_packfricmax;
}

function disp_hydrunmax(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var force_hydrunmax = Obj.hydrunmax;
    force_hydrunmax = roundDyn(unitconvert("force", force_hydrunmax, 20, unit_force));
    return force_hydrunmax;
}

function disp_hydrunmin(JSONoutput, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var force_hydrunmin = Obj.hydrunmin;
    force_hydrunmin = roundDyn(unitconvert("force", force_hydrunmin, 20, unit_force));
    return force_hydrunmin;
}

function disp_plugweight(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var plugweight = Obj.plugweight;
    return plugweight;
}

//------------------------------------------------

function disp_req_pli(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var pli = Obj.pli;
    return pli;
}

function disp_act_buckle_warn(actType, reqPLI, elecPLI, JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var buckling_warning = "";
    if (actType == "Pneumatic") {
        buckling_warning = Obj.buckling_warning;
    }
    if (actType == "Electric") {
        if (elecPLI >= 2 * reqPLI) {
            buckling_warning = "No";
        }
    }
    return buckling_warning;
}

function disp_act_pli_warn(actType, reqPLI, elecPLI, JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var pli_warn = "";
    if (actType == "Pneumatic") {
        pli_warn = Obj.pli_warn;
    }
    if (actType == "Electric") {
        if (elecPLI < reqPLI) {
            pli = "No";
        }
    }
    return pli_warn;
}

function disp_act_pli(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var avail_pli = Obj.avail_pli;
    return avail_pli;
}

function disp_act_resolution(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var output = "";
    var AT = Obj.AT;
    var ResMax = Obj.resmax;

    if (AT != 0) {
        output = ResMax;
    } else {
        output = "-";
    }
    return output;
}

function disp_act_res_stroke(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var output = "";
    var AT = Obj.AT;
    var SPMax = Obj.spmax;

    if (AT != 0) {
        output = SPMax;
    } else {
        output = "-";
    }
    return output;
}

//----------------WARNINGS-------------------------------------------------------------------------------------------------

function disp_limit_M_gas_bore(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasMborelimit;
    return limit;
}

function disp_limit_M_gas_run(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasMrunlimit;
    return limit;
}

function disp_limit_M_gas_pipe(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasMpipelimit;
    return limit;
}

function disp_limit_KE_gas_trim(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasKEdischlimit;
    return limit;
}

function disp_limit_KE_gas_bore(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasKEborelimit;
    return limit;
}

function disp_limit_KE_gas_run(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasKErunlimit;
    return limit;
}

function disp_limit_KE_gas_pipe(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasKEpipelimit;
    return limit;
}

function disp_limit_vel_gas_pipe(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.gasvelpipelimit;
    return limit;
}

function disp_limit_vel_liq_trim(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.liqveldischlimit;
    return limit;
}

function disp_limit_vel_liq_bore(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.liqvelborelimit;
    return limit;
}

function disp_limit_vel_liq_trimMaxMMT(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.liqveltrimMaxMMTlimit;
    return limit;
}

function disp_limit_vel_liq_run(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.liqvelrunlimit;
    return limit;
}

function disp_limit_vel_liq_pipe(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var limit = Obj.liqvelpipelimit;
    return limit;
}

function gasflag(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var gasflag = Obj.gasflag;
    return gasflag;
}

function liqflag(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var liqflag = Obj.liqflag;
    return liqflag;
}

function disp_warn_CAV(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var cavflag = "";
    var cavmsg = "";
    var warning = "";
    cavflag = Obj.cavflag;
    cavmsg = Obj.cavmessage;
    if (cavflag == 1) {
        warning = cavmsg;
    }
    return warning;
}

function disp_warn_flash(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var flashflag = "";
    var flashmsg = "";
    var warning = "";
    flashflag = Obj.flashflag;
    flashmsg = Obj.flashmessage;
    if (flashflag == 1) {
        warning = flashmsg;
    }
    return warning;
}

function disp_warn_Mpout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.Mpoutsoftflag : Obj.Mpouthardflag;
    const msg = isSoft ? Obj.Mpoutsoftmsg : Obj.Mpouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_Mrout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.Mroutsoftflag : Obj.Mrouthardflag;
    const msg = isSoft ? Obj.Mroutsoftmsg : Obj.Mrouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_Mb(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.Mbsoftflag : Obj.Mbhardflag;
    const msg = isSoft ? Obj.Mbsoftmsg : Obj.Mbhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_Mrin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.Mrinsoftflag : Obj.Mrinhardflag;
    const msg = isSoft ? Obj.Mrinsoftmsg : Obj.Mrinhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_Mpin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.Mpinsoftflag : Obj.Mpinhardflag;
    const msg = isSoft ? Obj.Mpinsoftmsg : Obj.Mpinhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KEpout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KEpoutsoftflag : Obj.KEpouthardflag;
    const msg = isSoft ? Obj.KEpoutsoftmsg : Obj.KEpouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KErout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KEroutsoftflag : Obj.KErouthardflag;
    const msg = isSoft ? Obj.KEroutsoftmsg : Obj.KErouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KEt(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KEtsoftflag : Obj.KEthardflag;
    const msg = isSoft ? Obj.KEtsoftmsg : Obj.KEthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KEb(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KEbsoftflag : Obj.KEbhardflag;
    const msg = isSoft ? Obj.KEbsoftmsg : Obj.KEbhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KErin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KErinsoftflag : Obj.KErinhardflag;
    const msg = isSoft ? Obj.KErinsoftmsg : Obj.KErinhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_KEpin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.KEpinsoftflag : Obj.KEpinhardflag;
    const msg = isSoft ? Obj.KEpinsoftmsg : Obj.KEpinhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velpout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.velpoutsoftflag : Obj.velpouthardflag;
    const msg = isSoft ? Obj.velpoutsoftmsg : Obj.velpouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velrout(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.velroutsoftflag : Obj.velrouthardflag;
    const msg = isSoft ? Obj.velroutsoftmsg : Obj.velrouthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velt(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.veltsoftflag : Obj.velthardflag;
    const msg = isSoft ? Obj.veltsoftmsg : Obj.velthardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velb(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.velbsoftflag : Obj.velbhardflag;
    const msg = isSoft ? Obj.velbsoftmsg : Obj.velbhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_veltMaxMMT(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.veltMaxMMTsoftflag : Obj.veltMaxMMThardflag;
    const msg = isSoft ? Obj.veltMaxMMTsoftmsg : Obj.veltMaxMMThardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velrin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.velrinsoftflag : Obj.velrinhardflag;
    const msg = isSoft ? Obj.velrinsoftmsg : Obj.velrinhardmsg;
    return flag === 1 ? msg : "";
}

function disp_warn_velpin(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));

    const isSoft = level === "soft";
    const flag = isSoft ? Obj.velpinsoftflag : Obj.velpinhardflag;
    const msg = isSoft ? Obj.velpinsoftmsg : Obj.velpinhardmsg;

    return flag === 1 ? msg : "";
}

function disp_warn_noise(warningsNVKEMJSON, level) {
    const Obj = /** @type {WarningsNVKEM} */ (JSON.parse(warningsNVKEMJSON));
    const isSoft = level === "soft";
    const flag = isSoft ? Obj.noisesoftflag : Obj.noisehardflag;
    const msg = isSoft ? Obj.noisesoftmsg : Obj.noisehardmsg;
    return flag === 1 ? msg : "";
}

//---HARDWARE MIN PLUG AND RATED CAPACITY-----
function disp_min_plug(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var min_plug = Obj.reqplugin;
    return min_plug;
}

function disp_min_plug_mm(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var min_plug = Obj.reqplugmm;
    return min_plug;
}

function disp_reqcap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var reqcap = Obj.CapMax;
    return reqcap;
}

function disp_minreqcap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var reqcap = Obj.CapMin;
    return reqcap;
}

function disp_ratecap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var ratecap = Obj.ratedcap;
    return ratecap;
}

function disp_mincontrolcap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var mincap = Obj.mincontcap;
    return mincap;
}

function disp_caution_bodycap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var ratecap = Obj.ratedcap;
    var bodycap = Obj.bodycap;
    var maxRatecap = bodycap / Math.pow(2, 0.5);
    var caution = "ok";
    if (ratecap > maxRatecap) {
        caution = "Stack Cv exceeds Body Cv!";
    }
    return caution;
}

function disp_bodycap(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var bodycap = Obj.bodycap;
    return bodycap;
}

//---NOISE RESULTS----------------------------
function disp_noise_1m(JSONoutput, cutoff, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_1m = 0;
    var noise_1m_n = "-";
    var noiseless = "< ";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_1m) == true) {
        return noise_1m_n;
    } else {
        noise_1m = Obj.Conds[cond_num - 1].Lpe_1m;
        if (noise_1m < cutoff) {
            noise_1m_n = noiseless.concat(cutoff);
            return noise_1m_n;
        } else {
            return noise_1m;
        }
    }
}

function disp_noise_32(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_32 = 0;
    var noise_32_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_32) == true || Obj.Conds[cond_num - 1].Lpe_32 === null) {
        return noise_32_n;
    } else {
        noise_32 = Obj.Conds[cond_num - 1].Lpe_32;
        return noise_32;
    }
}

function disp_noise_63(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_63 = 0;
    var noise_63_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_63) == true || Obj.Conds[cond_num - 1].Lpe_63 === null) {
        return noise_63_n;
    } else {
        noise_63 = Obj.Conds[cond_num - 1].Lpe_63;
        return noise_63;
    }
}

function disp_noise_125(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_125 = 0;
    var noise_125_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_125) == true || Obj.Conds[cond_num - 1].Lpe_125 === null) {
        return noise_125_n;
    } else {
        noise_125 = Obj.Conds[cond_num - 1].Lpe_125;
        return noise_125;
    }
}

function disp_noise_250(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_250 = 0;
    var noise_250_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_250) == true || Obj.Conds[cond_num - 1].Lpe_250 === null) {
        return noise_250_n;
    } else {
        noise_250 = Obj.Conds[cond_num - 1].Lpe_250;
        return noise_250;
    }
}

function disp_noise_500(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_500 = 0;
    var noise_500_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_500) == true || Obj.Conds[cond_num - 1].Lpe_500 === null) {
        return noise_500_n;
    } else {
        noise_500 = Obj.Conds[cond_num - 1].Lpe_500;
        return noise_500;
    }
}

function disp_noise_1000(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_1000 = 0;
    var noise_1000_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_1000) == true || Obj.Conds[cond_num - 1].Lpe_1000 === null) {
        return noise_1000_n;
    } else {
        noise_1000 = Obj.Conds[cond_num - 1].Lpe_1000;
        return noise_1000;
    }
}

function disp_noise_2000(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_2000 = 0;
    var noise_2000_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_2000) == true || Obj.Conds[cond_num - 1].Lpe_2000 === null) {
        return noise_2000_n;
    } else {
        noise_2000 = Obj.Conds[cond_num - 1].Lpe_2000;
        return noise_2000;
    }
}

function disp_noise_4000(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_4000 = 0;
    var noise_4000_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_4000) == true || Obj.Conds[cond_num - 1].Lpe_4000 === null) {
        return noise_4000_n;
    } else {
        noise_4000 = Obj.Conds[cond_num - 1].Lpe_4000;
        return noise_4000;
    }
}

function disp_noise_8000(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var noise_8000 = 0;
    var noise_8000_n = "-";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_8000) == true || Obj.Conds[cond_num - 1].Lpe_8000 === null) {
        return noise_8000_n;
    } else {
        noise_8000 = Obj.Conds[cond_num - 1].Lpe_8000;
        return noise_8000;
    }
}

function disp_noise_d(JSONoutput, cutoff, cond_num) {
    var Obj = JSON.parse(JSONoutput);

    var noise_d = 0;
    var noise_d_n = "-";
    var noiseless = "< ";
    if (isNaN(Obj.Conds[cond_num - 1].Lpe_d) == true) {
        return noise_d_n;
    } else {
        noise_d = Obj.Conds[cond_num - 1].Lpe_d;
        if (noise_d < cutoff) {
            noise_d_n = noiseless.concat(cutoff);
            return noise_d_n;
        } else {
            return noise_d;
        }
    }
}

//---STROKE TIME RESULTS AND WARNINGS---------
//---Modulating Open--------------------------
function disp_stroke_open_full(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var time_modopen = Obj.time_modopen;
    return time_modopen;
}

function disp_stroke_open_dead(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var dead_modopen = Obj.dead_modopen;
    return dead_modopen;
}

function disp_stroke_open_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check_modopen = Obj.check_modopen;
    return check_modopen;
}

function disp_stroke_open_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var warn_modopen = Obj.warn_modopen;
    return warn_modopen;
}

//---Modulating Close--------------------------
function disp_stroke_close_full(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var time_modclose = Obj.time_modclose;
    return time_modclose;
}

function disp_stroke_close_dead(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var dead_modclose = Obj.dead_modclose;
    return dead_modclose;
}

function disp_stroke_close_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check_modclose = Obj.check_modclose;
    return check_modclose;
}

function disp_stroke_close_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var warn_modclose = Obj.warn_modclose;
    return warn_modclose;
}

//---Trip Open--------------------------
function disp_trip_open_full(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var time_tripopen = Obj.time_tripopen;
    return time_tripopen;
}

function disp_trip_open_dead(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var dead_tripopen = Obj.dead_tripopen;
    return dead_tripopen;
}

function disp_trip_open_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check_tripopen = Obj.check_tripopen;
    return check_tripopen;
}

function disp_trip_open_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var warn_tripopen = Obj.warn_tripopen;
    return warn_tripopen;
}

//---Trip Close--------------------------
function disp_trip_close_full(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var time_tripclose = Obj.time_tripclose;
    return time_tripclose;
}

function disp_trip_close_dead(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var dead_tripclose = Obj.dead_tripclose;
    return dead_tripclose;
}

function disp_trip_close_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check_tripclose = Obj.check_tripclose;
    return check_tripclose;
}

function disp_trip_close_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var warn_tripclose = Obj.warn_tripclose;
    return warn_tripclose;
}

//---ACT SIZE WARNING----------------------------
function disp_actsize_warn(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var warning = Obj.warn_combo;
    return warning;
}

function disp_actsize_warn_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check = Obj.check_actsize;
    return check;
}

//---ACT SPRING WARNING----------------------------
function disp_act_spring_warn_check(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var check = Obj.check_springForce;
    return check;
}

//---MIN REQ ACTUATOR AREA--------------------------
function disp_act_reqarea(JSONoutput, unitarea, reqArea_LST) {
    var Obj = JSON.parse(JSONoutput);
    var reqarea = 0;
    reqarea = Math.max(Obj.reqactarea, reqArea_LST);
    reqarea = roundDyn(unitconvert("area", reqarea, 3, unitarea));
    return reqarea;
}

//---ACTUAL ACTUATOR AREA---------------------------
function disp_act_actarea(JSONoutput, unitarea) {
    var Obj = JSON.parse(JSONoutput);
    var actarea = 0;
    actarea = roundDyn(unitconvert("area", Obj.actareain2, 3, unitarea));
    return actarea;
}

//---ACTUATOR SIZING REQUIREMENTS - FORCE TO CLOSE ON SEAT--------------------
function disp_act_ftcseat(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var ftcseat = 0;
    ftcseat = Obj.Conds[cond_num - 1].closeonseat;
    ftcseat = roundDyn(unitconvert("force", ftcseat, 20, unit_force));
    return ftcseat;
}

//---ACTUATOR SIZING REQUIREMENTS - FORCE TO CLOSE ON SEAT SHUT-OFF--------------------
function disp_act_ftcseatshut(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var ftcseatshut = 0;
    ftcseatshut = Obj.Conds[cond_num - 1].closeonseatshut;
    ftcseatshut = roundDyn(unitconvert("force", ftcseatshut, 20, unit_force));
    return ftcseatshut;
}

//---ACTUATOR SIZING REQUIREMENTS - FORCE TO CLOSE RUNNING--------------------
function disp_act_ftcrun(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var ftcrun = 0;
    ftcrun = Obj.Conds[cond_num - 1].runningclose;
    ftcrun = roundDyn(unitconvert("force", ftcrun, 20, unit_force));
    return ftcrun;
}

//---ACTUATOR SIZING REQUIREMENTS - FORCE TO LIFT OFF SEAT--------------------
function disp_act_ftlseat(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var ftlseat = 0;
    ftlseat = Obj.Conds[cond_num - 1].liftoffseat;
    ftlseat = roundDyn(unitconvert("force", ftlseat, 20, unit_force));
    return ftlseat;
}

//---ACTUATOR SIZING REQUIREMENTS - FORCE TO LIFT RUNNING--------------------
function disp_act_ftlrun(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var ftlrun = 0;
    ftlrun = Obj.Conds[cond_num - 1].runningopen;
    ftlrun = roundDyn(unitconvert("force", ftlrun, 20, unit_force));
    return ftlrun;
}

//---ACTUATOR SIZING REQUIREMENTS - THRUST ON SEAT--------------------
function disp_act_thrustseat(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var thrustseat = 0;
    thrustseat = Obj.Conds[cond_num - 1].thrustonseat;
    thrustseat = roundDyn(unitconvert("force", thrustseat, 20, unit_force));
    return thrustseat;
}

//---ACTUATOR SIZING REQUIREMENTS - PACKING FRICTION--------------------
function disp_pack_friction(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var pack_friction = 0;
    pack_friction = Obj.Conds[cond_num - 1].packfrictionload;
    pack_friction = roundDyn(unitconvert("force", pack_friction, 20, unit_force));
    return pack_friction;
}

//---ACTUATOR SIZING REQUIREMENTS - BALANCE SEAL FRICTION--------------------
function disp_seal_friction(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var seal_friction = 0;
    seal_friction = Obj.Conds[cond_num - 1].sealfrictionload;
    seal_friction = roundDyn(unitconvert("force", seal_friction, 20, unit_force));
    return seal_friction;
}

//---ACTUATOR SIZING REQUIREMENTS - HYDRAULIC FORCE RUNNING--------------------
function disp_hydroforce_run(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var hydroforce_run = 0;
    hydroforce_run = Obj.Conds[cond_num - 1].hydforcerun;
    hydroforce_run = roundDyn(unitconvert("force", hydroforce_run, 20, unit_force));
    return hydroforce_run;
}

//---ACTUATOR SIZING REQUIREMENTS - HYDRAULIC FORCE SEATED--------------------
function disp_hydroforce_seat(JSONoutput, cond_num, unit_force) {
    var Obj = JSON.parse(JSONoutput);
    var hydroforce_seat = 0;
    hydroforce_seat = Obj.Conds[cond_num - 1].hydforceseat;
    hydroforce_seat = roundDyn(unitconvert("force", hydroforce_seat, 20, unit_force));
    return hydroforce_seat;
}

//---RESULTS - MACH----------------------------------------------------------
function disp_Mach(JSONoutput, cond_num, location) {
    var Obj = JSON.parse(JSONoutput);
    var M = 0;
    switch (location) {
        case "pipein":
            if (Obj.Conds[cond_num - 1].pipein_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].pipein_M;
            }
            break;
        case "runin":
            if (Obj.Conds[cond_num - 1].runin_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].runin_M;
            }
            break;
        case "seatbore":
            if (Obj.Conds[cond_num - 1].seatbore_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].seatbore_M;
            }
            break;
        case "trimdisch":
            if (Obj.Conds[cond_num - 1].trimdisch_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].trimdisch_M;
            }
            break;
        case "runout":
            if (Obj.Conds[cond_num - 1].runout_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].runout_M;
            }
            break;
        case "pipeout":
            if (Obj.Conds[cond_num - 1].pipeout_vel == 0) {
                M = "-";
            } else {
                M = Obj.Conds[cond_num - 1].pipeout_M;
            }
            break;
    }
    return M;
}

//---RESULTS - KINETIC ENERGY----------------------------------------------------------
function disp_KE(JSONoutput, cond_num, location) {
    var Obj = JSON.parse(JSONoutput);
    var KE = 0;
    switch (location) {
        case "pipein":
            if (Obj.Conds[cond_num - 1].pipein_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].pipein_KE;
            }
            break;
        case "runin":
            if (Obj.Conds[cond_num - 1].runin_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].runin_KE;
            }
            break;
        case "seatbore":
            if (Obj.Conds[cond_num - 1].seatbore_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].seatbore_KE;
            }
            break;
        case "trimdisch":
            if (Obj.Conds[cond_num - 1].trimdisch_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].trimdisch_KE;
            }
            break;
        case "runout":
            if (Obj.Conds[cond_num - 1].runout_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].runout_KE;
            }
            break;
        case "pipeout":
            if (Obj.Conds[cond_num - 1].pipeout_KE == 0) {
                KE = "-";
            } else {
                KE = Obj.Conds[cond_num - 1].pipeout_KE;
            }
            break;
    }
    return KE;
}

//---RESULTS - VELOCITY----------------------------------------------------------
function disp_velocity(JSONoutput, cond_num, location) {
    var Obj = JSON.parse(JSONoutput);
    var velocity = 0;
    switch (location) {
        case "pipein":
            if (Obj.Conds[cond_num - 1].pipein_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].pipein_vel;
            }
            break;
        case "runin":
            if (Obj.Conds[cond_num - 1].runin_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].runin_vel;
            }
            break;
        case "seatbore":
            if (Obj.Conds[cond_num - 1].seatbore_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].seatbore_vel;
            }
            break;
        case "trimdisch":
            if (Obj.Conds[cond_num - 1].trimdisch_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].trimdisch_vel;
            }
            break;
        case "runout":
            if (Obj.Conds[cond_num - 1].runout_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].runout_vel;
            }
            break;
        case "pipeout":
            if (Obj.Conds[cond_num - 1].pipeout_vel == 0) {
                velocity = "-";
            } else {
                velocity = Obj.Conds[cond_num - 1].pipeout_vel;
            }
            break;
        case "trimMaxMMT":
            velocity = Obj.Conds[cond_num - 1].trimMaxMMT_vel;
            break;
    }
    return velocity;
}

//---RESULTS - RATED RANGEABILITY-------------------------------------------------------------
function disp_raterange(valveSizingInputJSON) {
    var /** @type {ValveSizingInput} */ Obj = JSON.parse(valveSizingInputJSON);
    var range = Obj.range;
    return range;
}

function disp_ratedRangeability(valveSizingOutputJSON) {
    const /** @type {ValveSizingOutput} */ obj = JSON.parse(valveSizingOutputJSON);
    const { ratedcap, mincontcap } = obj;
    const ratedRangeability = ratedcap / mincontcap;
    return `${Math.round(ratedRangeability) - 1}:1`;
}

//---RESULTS - REQUIRED RANGEABILITY-------------------------------------------------------------
function disp_reqrange(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var capmax = Obj.CapMax;
    var capmin = Obj.CapMin;
    var range = 1;
    if (capmax != 0 && capmin != 0) {
        range = Math.round(capmax / capmin);
    }
    return range;
}

//---RESULTS - STAGES-------------------------------------------------------------
function disp_stages(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var stages = Obj.Conds[cond_num - 1].stages;
    return stages;
}

//---RESULTS - RECOMMENDED STAGES-------------------------------------------------------------
function disp_rec_stages(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var rec_stages = Obj.Conds[cond_num - 1].rec_stages;
    return rec_stages;
}

//---RESULTS - TRIM HOLE DIAMETER-------------------------------------------------------------
function disp_holedia(JSONoutput, cond_num, unit_length) {
    var Obj = JSON.parse(JSONoutput);
    var holedia = Obj.Conds[cond_num - 1].holedia;
    holedia = roundDyn(unitconvert("length", holedia * 1000, 33, unit_length));
    return holedia;
}

//---RESULTS - RATIO OF SPECIFIC HEATS-------------------------------------------------------------
function disp_k(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var k = Obj[cond_num - 1].ratioSHuser1;
    return k;
}

//---RESULTS - COMPRESSIBILITY-------------------------------------------------------------
function disp_Z(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var Z = Obj[cond_num - 1].compress;
    return Z;
}

//---RESULTS - VAPOR PRESSURE-------------------------------------------------------------
function disp_vapor_pressure(JSONinput, JSONoutput, cond_num, unit_pressure, fluidnum) {
    var Obj = JSON.parse(JSONoutput);
    var input = JSON.parse(JSONinput);
    var pressvap = 0;
    dual = input.dual;
    fluidgroup = input.fluidgroup;
    if (fluidnum == 1) {
        pressvap = Obj[cond_num - 1].pressvap_1;
    } else if (fluidnum == 2 && dual == "Yes" && fluidgroup == "Liquid/Gas") {
        pressvap = Obj[cond_num - 1].pressvap_2;
    }
    pressvap = roundDyn(unitconvert("pressure", pressvap, 51, unit_pressure));
    return pressvap;
}

//---RESULTS - DENSITY IN/OUT-------------------------------------------------------------
function disp_density(JSONoutput, cond_num, unit_density, fluidnum, inout) {
    var Obj = JSON.parse(JSONoutput);
    var density = 0;
    if (fluidnum == 1 && inout == 1) {
        density = Obj[cond_num - 1].density_in_1;
    } else if (fluidnum == 1 && inout == 2) {
        density = Obj[cond_num - 1].density_out_1;
    } else if (fluidnum == 2 && inout == 1) {
        density = Obj[cond_num - 1].density_in_2;
    } else if (fluidnum == 2 && inout == 2) {
        density = Obj[cond_num - 1].density_out_2;
    }
    density = roundDyn(unitconvert("density", density, 7, unit_density));
    return density;
}

//---RESULTS - ENTHALPY-------------------------------------------------------------
function disp_enthalpy(JSONoutput, cond_num, unit_enthalpy) {
    var Obj = JSON.parse(JSONoutput);
    var enthalpy = Obj[cond_num - 1].enthalpy;
    enthalpy = roundDyn(unitconvert("enthalpy", enthalpy, 14, unit_enthalpy));
    return enthalpy;
}

//---RESULTS - MASS FLOW-------------------------------------------------------------
function disp_massflow(JSONoutput, cond_num, unit_massflow, fluidnum) {
    var Obj = JSON.parse(JSONoutput);
    var massflow = 0;
    if (fluidnum == 1) {
        massflow = Obj[cond_num - 1].massflow_1;
    } else {
        massflow = Obj[cond_num - 1].massflow_2;
    }
    massflow = roundDyn(unitconvert("mass flow", massflow, 46, unit_massflow));
    return massflow;
}

//---RESULTS - FLUIDSTATE-------------------------------------------------------------
function disp_fluidstate(JSONoutput, cond_num, fluidnum) {
    var Obj = JSON.parse(JSONoutput);
    /** @type {FluidState} */
    var fs_index = 0;
    var fluidstate = "";
    if (fluidnum == 1) {
        fs_index = Obj.Conds[cond_num - 1].fluidstate_1;
    } else {
        fs_index = Obj.Conds[cond_num - 1].fluidstate_2;
    }
    switch (fs_index) {
        case 0:
            fluidstate = "";
            break;
        case 1:
            fluidstate = "Liquid";
            break;
        case 2:
            fluidstate = "Gas";
            break;
        case 3:
            fluidstate = "Cavitating";
            break;
        case 4:
            fluidstate = "Flashing";
            break;
        case 5:
            fluidstate = "Superheated Steam";
            break;
        case 6:
            fluidstate = "Saturated Steam";
            break;
    }
    return fluidstate;
}

//---RESULTS - STROKE-------------------------------------------------------------
function disp_stroke(JSONoutput, cond_num, pceChar) {
    var Obj = JSON.parse(JSONoutput);
    var stroke = Obj.Conds[cond_num - 1].stroke;
    if (pceChar == "Quick Open") {
        stroke = "-";
    }
    return stroke;
}

//---RESULTS - REQUIRED CAPACITY-------------------------------------------------------------
function disp_req_cap(JSONoutput, cond_num, unit_cap) {
    var Obj = JSON.parse(JSONoutput);
    var reqcapacity = Obj.Conds[cond_num - 1].reqcapacity;
    return reqcapacity;
}

//---RESULTS - Cav Index-------------------------------------------------------------
function disp_est_CavIndex(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var CavIndex = Obj.Conds[cond_num - 1].cavindex;
    return CavIndex;
}

//---RESULTS - TEMPERATURE IN-------------------------------------------------------------
function disp_temp_in(JSONinput, JSONoutput, cond_num) {
    var input = JSON.parse(JSONinput);
    var Obj = JSON.parse(JSONoutput);
    var dual = input.dual;
    var fluidgroup = input.fluidgroup;
    var press_unit = input.unitpressserv;
    var temp_unit = input.unittemp;
    var press = Obj[cond_num - 1].pressin;
    var phase = Obj[cond_num - 1].multiphase;
    var temp = 0;

    if (dual == "Yes" && fluidgroup == "Water/Steam" && phase == 0) {
        temp = wtrPT(press, press_unit, temp_unit);
    } else {
        temp = Obj[cond_num - 1].temp;
    }
    temp = roundDyn(temp);

    return temp;
}

//---RESULTS - PRESSURE DIFF-------------------------------------------------------------
function disp_press_diff(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var pressdiff = Obj[cond_num - 1].pressdiff;
    return pressdiff;
}

//---RESULTS - PRESSURE OUT-------------------------------------------------------------
function disp_press_out(JSONoutput, cond_num, unit_press) {
    var Obj = JSON.parse(JSONoutput);
    var pressout = Obj[cond_num - 1].pressout;
    pressout = Math.round(unitconvert("pressure", pressout, 51, unit_press) * 1000) / 1000;
    return pressout;
}

//---RESULTS - PRESSURE IN-------------------------------------------------------------
function disp_press_in(JSONoutput, cond_num, unit_press) {
    var Obj = JSON.parse(JSONoutput);
    var pressin = Obj[cond_num - 1].pressin;
    pressin = Math.round(unitconvert("pressure", pressin, 51, unit_press) * 1000) / 1000;
    return pressin;
}

//---RESULTS - QUALITY------------------------------------------------------------------
function disp_quality(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var quality = Obj[cond_num - 1].quality;
    return quality;
}

//----RESULTS - MASS FLOW TOTAL-------------------------------------------------------------
function disp_totmassflow(JSONoutput, cond_num, unit_massflow) {
    var Obj = JSON.parse(JSONoutput);
    var totmass = Obj[cond_num - 1].massflow_total;
    totmass = roundDyn(unitconvert("mass flow", totmass, 46, unit_massflow));
    return totmass;
}

//-----DEFAULT INLET ASME RATING------------------------------------------------------
function defASMErating(JSONrating) {
    var ratingObj = JSON.parse(JSONrating);
    var rateSTRin = ratingObj.ratingInSTR;
    return rateSTRin;
}

//-----REQUIRED ASME RATING-----------------------------------------------------------
function reqASMErating(JSONrating, ratingoption) {
    var ratingObj = JSON.parse(JSONrating);

    var rateINTin = ratingObj.ratingInINT;
    var rateINTout = ratingObj.ratingOutINT;
    var rateSTRin = ratingObj.ratingInSTR;
    var rateSTRout = ratingObj.ratingOutSTR;
    var ratingdisplay = "";

    var rateINTinS = rateINTin.toString();
    var rateINToutS = rateINTout.toString();
    var rateSTRinS = rateSTRin.toString();
    var rateSTRoutS = rateSTRout.toString();

    if (ratingoption == "Standard - Straight" || ratingoption == "Special - Straight") {
        ratingdisplay = rateSTRinS.concat(" X ", rateSTRoutS);
    } else if (ratingoption == "Standard - Interpolated" || ratingoption == "Special - Interpolated") {
        ratingdisplay = rateINTinS.concat(" X ", rateINToutS);
    }
    return ratingdisplay;
}

//----FLUIDSTATE---------------------------------------------------------------------
function fluidstate(JSONresults, cond_num, fluid_num) {
    var Obj = JSON.parse(JSONresults);
    var fs_index = 0;
    if (fluid_num == 1) {
        fs_index = Obj[cond_num - 1].fluidstate_1;
    } else {
        fs_index = Obj[cond_num - 1].fluidstate_2;
    }
    var fluidstate = "";

    switch (fs_index) {
        case 0:
            fluidstate = "";
            break;
        case 1:
            fluidstate = "Liquid";
            break;
        case 2:
            fluidstate = "Gas";
            break;
        case 3:
            fluidstate = "Cavitating";
            break;
        case 4:
            fluidstate = "Flashing";
            break;
        case 5:
            fluidstate = "Superheated Steam";
            break;
        case 6:
            fluidstate = "Saturated Steam";
            break;
    }
    return fluidstate;
}
//----PRELIMINARY CAPACITY ESTIMATE (PER CONDICTION)----------------------------------------------------------------------
function prelimCapacity(JSONresults, cond_num, unit_cap) {
    var Obj = JSON.parse(JSONresults);
    var preCap = 0;
    if (isNaN(Obj[cond_num - 1].capacity) == true) {
        preCap = 0.0;
    } else {
        preCap = Obj[cond_num - 1].capacity;
    }
    preCap = roundDyn(unitconvert("capacity", preCap, 5, unit_cap));
    return preCap;
}

//--Esitmation of Cav index(per condition)
function CavIndex(JSONresults, cond_num) {
    var Obj = JSON.parse(JSONresults);
    var val_CavIndex = 0;
    if (isNaN(Obj[cond_num - 1].capacity) == true) {
        val_CavIndex = 0.0;
    } else {
        val_CavIndex = Obj[cond_num - 1].cav_index_1;
    }
    if (isNaN(val_CavIndex) == true) {
        val_CavIndex = val_CavIndex;
    } else {
        val_CavIndex = roundDyn(val_CavIndex);
    }
    return val_CavIndex;
}

function disp_density_condsPage(JSONoutput, unit_density, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var density = 0;
    if (isNaN(Obj[cond_num - 1].capacity) == true) {
        density = 0.0;
    } else {
        density = Obj[cond_num - 1].density_in_1;
    }
    density = roundDyn(unitconvert("density", density, 7, unit_density));
    return density;
}

//--Esitmation of vapor pressure(per condition)
function disp_VapPressure_InCondsPage(JSONresults, unit_pressure, cond_num) {
    var Obj = JSON.parse(JSONresults);
    var val_VapPressure = 0;
    if (isNaN(Obj[cond_num - 1].capacity) == true) {
        val_VapPressure = 0.0;
    } else {
        val_VapPressure = Obj[cond_num - 1].pressvap_1;
    }
    val_VapPressure = roundDyn(unitconvert("pressure", val_VapPressure, 51, unit_pressure));

    return val_VapPressure;
}

//----MAX / MIN PRELIMINARY CAPACITY & RANGEABILITY---------------------------------------------------------------------
function minmaxCapacity(JSONresults, unit_cap, cond_num, value) {
    var Obj = JSON.parse(JSONresults);
    var result = 0;
    var range = 1;
    var CapHigh = 0;
    var CapLow = 100000000;
    var CapNew = 0;
    for (var i = 1; i < cond_num + 1; i++) {
        if (isNaN(Obj[i - 1].capacity) == true) {
            CapNew = 0.0;
        } else {
            CapNew = Obj[i - 1].capacity;
        }
        if (CapNew > CapHigh) {
            CapHigh = CapNew;
        }
        if (CapNew < CapLow) {
            CapLow = CapNew;
        }
    }
    if (CapLow == 0) {
        range = 1;
    } else {
        range = CapHigh / CapLow;
    }

    if (value == "max") {
        result = roundDyn(unitconvert("capacity", CapHigh, 5, unit_cap));
    } else if (value == "min") {
        result = roundDyn(unitconvert("capacity", CapLow, 5, unit_cap));
    } else if (value == "range") {
        result = Math.round(Math.min(1000, range));
    }
    return result;
}
//----MAX / MIN DEFAULT ACTUATOR SUPPLY PRESSURE--------------------------------------------------------------------------
function defactsupply(acttype, actsys, press_unit, maxmin) {
    var defmax = 0;
    var defmin = 0;
    var defout = 0;
    //--Defaults shown in psiG
    if (acttype == "Pneumatic" && actsys == "Diaphragm" && press_unit == 62) {
        defmax = 99.56;
        defmin = 71.12;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm") {
        defmax = 100;
        defmin = 72.52;
    } else if (acttype == "Pneumatic" && actsys == "Piston") {
        defmax = 100;
        defmin = 80;
    } else if (acttype == "Hydraulic") {
        defmax = 2000;
        defmin = 2000;
    } else {
        defmax = 0;
        defmin = 0;
    }

    if (maxmin == "max") {
        defout = roundDyn(unitconvert("pressure", defmax, 54, press_unit));
    } else if (maxmin == "min") {
        defout = roundDyn(unitconvert("pressure", defmin, 54, press_unit));
    }
    return defout;
}
//-------------------------------------------------------------------------------------------------------------------------

//----ACTUATOR SET PRESSURE (BENCH SET)--------------------------------------------------------------------------
function actsetpressure(acttype, actsys, actsetpress, press_unit) {
    var actsetp = 0;
    var actsetpout = 0;

    //--Actuator Set Pressure in psig
    if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "3.2 kg/cm2") {
        actsetp = 45.5;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "4 kg/cm2") {
        actsetp = 56.8;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "4.2 kg/cm2") {
        actsetp = 59.7;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "5 kg/cm2") {
        actsetp = 71.1;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "6.9 kg/cm2") {
        actsetp = 98.1;
    } else if (acttype == "Pneumatic" && actsys == "Diaphragm" && actsetpress == "51 psi") {
        actsetp = 51;
    } else {
        actsetp = 30;
    }

    actsetpout = roundDyn(unitconvert("pressure", actsetp, 54, press_unit));

    return actsetpout;
}

//---- REQUIRED VOLUME TANK SIZE - OUTPUT ----
function disp_voltank_size(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var volumeTank_size = Obj.volumeTank_size;
    return volumeTank_size;
}

//---- MOQ REQUIREMENT FOR BODY / BONNET MATERIAL
function disp_caution_bdyMat(bdyMat) {
    var Moq = 0;
    if (
        bdyMat == "ASTM A217 C5" ||
        bdyMat == "ASTM A217 C12A" ||
        bdyMat == "ASTM A351 CF8C" ||
        bdyMat == "ASTM A352 LC3" ||
        bdyMat == "ASTM A352 LC1" ||
        bdyMat == "ASTM A494 CW6MC" ||
        bdyMat == "ASTM A995 6A" ||
        bdyMat == "ASTM A995 4A" ||
        bdyMat == "ASTM A995 CD4MCuN"
    ) {
        Moq = 1;
    } else {
        Moq = 0;
    }
    return Moq;
}

//---- SPRING Date for Spring Range & Installed Spring Load ----
function disp_actuator_springData(JSONoutput, actModel, unit_force_index) {
    var Obj = JSON.parse(JSONoutput);
    var springP1 = unitconvert("pressure drop", Obj.springP1, 68, 70); // convert to kg/cm2
    var springP2 = unitconvert("pressure drop", Obj.springP2, 68, 70); // convert to kg/cm2
    springP1 = Math.round(springP1 * 10) / 10;
    springP2 = Math.round(springP2 * 10) / 10;
    var springRange = springP1 + " - " + springP2; // Spring Range (kgf/cm2)
    var springpreload = unitconvert("force", Obj.springpreload, 20, unit_force_index); // Installed Spring Force, converted from lbf to user's
    springpreload = Math.round(springpreload);
    var springData = springpreload;
    if (actModel == "MSD-III") {
        springData = springRange;
    }
    return springData;
}

//Isolation Valve Calculation results
function disp_isoCalc(result_JSON, cond, value) {
    let resultObj = JSON.parse(result_JSON);
    let selectedObj = resultObj[cond - 1];
    return selectedObj[value];
}

function DensityIn(JSONresults, cond_num, unit_den) {
    var Obj = JSON.parse(JSONresults);
    var DenIn = 0;
    if (isNaN(Obj[cond_num - 1].density_in_1) == true) {
        DenIn = 0.0;
    } else {
        DenIn = Obj[cond_num - 1].density_in_1;
    }
    DenIn = roundDyn(unitconvert("density", DenIn, 7, unit_den));
    return DenIn;
}

function spargCapCalc(JSONoutput) {
    var Obj = JSON.parse(JSONoutput);
    var result = Obj[0].spargCap_max;
    return result;
}

function dispCalcOutletPress(serviceCondsOutput_JSON, instance, press_unitIndex) {
    let servOutObj = JSON.parse(serviceCondsOutput_JSON);
    let index = instance - 1;
    let outletPress = 0;
    outletPress = servOutObj[index].pressout;
    return unitconvert("pressure", outletPress, 51, press_unitIndex);
}

function dispCalcPressDiff(serviceCondsOutput_JSON, instance, press_unitIndex) {
    let servOutObj = JSON.parse(serviceCondsOutput_JSON);
    let index = instance - 1;
    let pressDiff = 0;
    pressDiff = unitconvert("pressure", servOutObj[index].pressin, 51, press_unitIndex) - unitconvert("pressure", servOutObj[index].pressout, 51, press_unitIndex);
    return pressDiff;
}

function dispOutletPress(serviceCondsOutput_JSON, instance, press_unitIndex) {
    let servOutObj = JSON.parse(serviceCondsOutput_JSON);
    let index = instance - 1;
    let pressOutlet = 0;
    pressOutlet = unitconvert("pressure", servOutObj[index].pressout, 51, press_unitIndex);
    return pressOutlet.toFixed(3);
}

function dispInletPress(serviceCondsOutput_JSON, instance, press_unitIndex) {
    let servOutObj = JSON.parse(serviceCondsOutput_JSON);
    let index = instance - 1;
    let pressInlet = 0;
    pressInlet = unitconvert("pressure", servOutObj[index].pressin, 51, press_unitIndex);
    return pressInlet.toFixed(3);
}

// Warning for choked flow of isolation valve
function disp_warnChoked_iso(JSONoutput, cond_num) {
    var Obj = JSON.parse(JSONoutput);
    var warn = 0;
    for (let i = 0; i < cond_num; ++i) {
        if (Obj[i].warning_choked_iso == "Choked Flow") {
            warn = 1;
        }
    }
    return warn;
}

function displayResult(nameJSON, nameKey) {
    let obj = JSON.parse(nameJSON);
    return obj[nameKey]
}