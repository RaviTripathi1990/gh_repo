function CSpathCap_MOF(CS_JSON) {var Obj = JSON.parse(CS_JSON); var MOFcap = Obj.MOFcap; return MOFcap}
function CSpathCap_MOE(CS_JSON) {var Obj = JSON.parse(CS_JSON); var MOEcap = Obj.MOEcap; return MOEcap}
function CSpathCap_MCF(CS_JSON) {var Obj = JSON.parse(CS_JSON); var MCFcap = Obj.MCFcap; return MCFcap}
function CSpathCap_MCE(CS_JSON) {var Obj = JSON.parse(CS_JSON); var MCEcap = Obj.MCEcap; return MCEcap}
function CSpathCap_TOF(CS_JSON) {var Obj = JSON.parse(CS_JSON); var TOFcap = Obj.TOFcap; return TOFcap}
function CSpathCap_TOE(CS_JSON) {var Obj = JSON.parse(CS_JSON); var TOEcap = Obj.TOEcap; return TOEcap}
function CSpathCap_TCF(CS_JSON) {var Obj = JSON.parse(CS_JSON); var TCFcap = Obj.TCFcap; return TCFcap}
function CSpathCap_TCE(CS_JSON) {var Obj = JSON.parse(CS_JSON); var TCEcap = Obj.TCEcap; return TCEcap}

//----Functions for Each unique schematic flow path
//----CSCE = Control Schematic Capacity Equation

function CSCE_E00(){;												var capacity;	capacity = 0;			return capacity;}
function CSCE_E01(ACCCap,ACTCap){;									var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACCCap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E02(ACCCap,ACTCap){;									var capacity;	capacity = roundDyn(2*Math.pow(Math.pow(1/ACCCap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E03(ACCCap,ACTCap){;									var capacity;	capacity = roundDyn(3*Math.pow(Math.pow(1/ACCCap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E04(ACC1Cap,ACC2Cap,ACTCap){;							var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E05(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;					var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACC3Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E06(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;			var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E07(ACC1Cap,ACC2Cap,ACTCap){;							var capacity;	capacity = roundDyn(2*Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E08(ACC1Cap,ACC2Cap,ACTCap){;							var capacity;	capacity = roundDyn(3*Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E09(ACC1Cap,ACC2Cap,ACTCap){;							var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/(2*ACC1Cap),2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E10(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;					var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5) + Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E11(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;					var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5) + 2*Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E12(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;					var capacity;	capacity = roundDyn(2*Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5) + Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E13(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;			var capacity;	capacity = roundDyn(2*Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5) + Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E14(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACC5Cap,ACTCap){;	var capacity;	capacity = roundDyn(2*Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/ACTCap,2),-0.5) + Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/ACC5Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E15(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACC5Cap,ACC6Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity = 0; 
	cap1 = Math.pow(Math.pow(1/ACC2Cap,2) + Math.pow(1/(0.5*ACC3Cap),2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC4Cap,2) + Math.pow(1/ACC5Cap,2) + Math.pow(1/(0.5*ACC6Cap),2) + Math.pow(1/(ACTCap),2),-0.5)
	cap3 = cap1 + cap2
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/cap3,2),-0.5))
	return capacity;
}

function CSCE_E16(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACC5Cap,ACC6Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = Math.pow(Math.pow(1/ACC2Cap,2) + Math.pow(1/ACC3Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC4Cap,2) + Math.pow(1/ACC5Cap,2) + Math.pow(1/ACC6Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap3 = cap1 + cap2
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/cap3,2),-0.5))
	return capacity;
}

function CSCE_E17(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;		
	var cap1; var capacity; 
	cap1 = Math.pow(2*Math.pow(1/ACC2Cap,2) + Math.pow(1/ACC3Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/cap1,2),-0.5))
	return capacity;
}

function CSCE_E18(ACC1Cap,ACC2Cap,ACTCap){;							var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/(2*ACC2Cap),2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}

function CSCE_E19(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = 2*Math.pow(Math.pow(1/ACC2Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap3 = cap1 + cap2
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/cap3,2),-0.5))
	return capacity;
}
function CSCE_E20(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = Math.pow(Math.pow(1/ACC2Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap3 = cap1 + cap2
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/cap3,2),-0.5))
	return capacity;
}
function CSCE_E21(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = 2*Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/cap1,2),-0.5))
	return capacity;
}
function CSCE_E22(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;			var capacity;	capacity = roundDyn(Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/(2*ACC3Cap),2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/ACTCap,2),-0.5));		return capacity;}
function CSCE_E23(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = Math.pow(Math.pow(1/(0.5*ACC1Cap),2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/(0.5*ACC3Cap),2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	capacity = roundDyn(cap1 + cap2)
	return capacity;
}
function CSCE_E24(ACC1Cap,ACC2Cap,ACC3Cap,ACC4Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/ACC2Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC3Cap,2) + Math.pow(1/ACC4Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	capacity = roundDyn(cap1 + cap2)
	return capacity;
}
function CSCE_E25(ACC1Cap,ACC2Cap,ACC3Cap,ACTCap){;		
	var cap1; var cap2; var cap3; var capacity; 
	cap1 = Math.pow(Math.pow(1/ACC1Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	cap2 = Math.pow(Math.pow(1/ACC2Cap,2) + Math.pow(1/ACC3Cap,2) + Math.pow(1/(ACTCap),2),-0.5)
	capacity = roundDyn(cap1 + 2*cap2)
	return capacity;
}
//-----------------------------------

function CSCE_selection(equationCode,AFR_feed,POS_feed,POS_exh,AL_feed,AL_exh,VB_feed,VB_exh,W3_feed,W3_exh,DVB_feed,DVB_exh,QE_feed,QE_exh,SOV_feed,SOV_exh,ACT_cap){;
	var MOFcode = equationCode.substring(0,2);			var MOEcode = equationCode.substring(2,4);			var MCFcode = equationCode.substring(4,6);			var MCEcode = equationCode.substring(6,8);
	var TOFcode = equationCode.substring(8,10);			var TOEcode = equationCode.substring(10,12);		var TCFcode = equationCode.substring(12,14);		var TCEcode = equationCode.substring(14,16);
	var MOFcap = 0;										var MOEcap = 0;										var MCFcap = 0;										var MCEcap = 0;
	var TOFcap = 0;										var TOEcap = 0;										var TCFcap = 0;										var TCEcap = 0;

	MOFcap = CSCE_pathCap(MOFcode,AFR_feed,POS_feed,AL_feed,VB_feed,W3_feed,DVB_feed,QE_feed,SOV_feed,ACT_cap);	
	MOEcap = CSCE_pathCap(MOEcode,AFR_feed,POS_exh,AL_exh,VB_exh,W3_exh,DVB_exh,QE_exh,SOV_exh,ACT_cap);
	MCFcap = CSCE_pathCap(MCFcode,AFR_feed,POS_feed,AL_feed,VB_feed,W3_feed,DVB_feed,QE_feed,SOV_feed,ACT_cap);	
	MCEcap = CSCE_pathCap(MCEcode,AFR_feed,POS_exh,AL_exh,VB_exh,W3_exh,DVB_exh,QE_exh,SOV_exh,ACT_cap);	
	TOFcap = CSCE_pathCap(TOFcode,AFR_feed,POS_feed,AL_feed,VB_feed,W3_feed,DVB_feed,QE_feed,SOV_feed,ACT_cap);	
	TOEcap = CSCE_pathCap(TOEcode,AFR_feed,POS_exh,AL_exh,VB_exh,W3_exh,DVB_exh,QE_exh,SOV_exh,ACT_cap);	
	TCFcap = CSCE_pathCap(TCFcode,AFR_feed,POS_feed,AL_feed,VB_feed,W3_feed,DVB_feed,QE_feed,SOV_feed,ACT_cap);	
	TCEcap = CSCE_pathCap(TCEcode,AFR_feed,POS_exh,AL_exh,VB_exh,W3_exh,DVB_exh,QE_exh,SOV_exh,ACT_cap);	

	var pathCapObj = {MOFcap:MOFcap,MOEcap:MOEcap,MCFcap:MCFcap,MCEcap:MCEcap,TOFcap:TOFcap,TOEcap:TOEcap,TCFcap:TCFcap,TCEcap:TCEcap,}
	var pathCapJSON = ""
	pathCapJSON = JSON.stringify(pathCapObj)
	return pathCapJSON;
}
//-----------------------------------

function CSCE_pathCap(subCode,AFRcap,POScap,ALcap,VBcap,W3cap,DVBcap,QEcap,SOVcap,ACTcap){
	var capacity = 0;

	switch(subCode){
  		case "00":		capacity = CSCE_E00();          									break;
		case "A1":		capacity = CSCE_E01(POScap,ACTcap);									break;
		case "A2":		capacity = CSCE_E01(ALcap,ACTcap);									break;
		case "A3":		capacity = CSCE_E01(VBcap,ACTcap);									break;
		case "A4":		capacity = CSCE_E01(W3cap,ACTcap);									break;
		case "A5":		capacity = CSCE_E01(DVBcap,ACTcap);									break;
		case "A6":		capacity = CSCE_E01(QEcap,ACTcap);									break;
		case "A7":		capacity = CSCE_E01(SOVcap,ACTcap);									break;	
		case "B1":		capacity = CSCE_E02(W3cap,ACTcap);									break;	
		case "B2":		capacity = CSCE_E02(VBcap,ACTcap);									break;	
		case "B3":		capacity = CSCE_E03(W3cap,ACTcap);									break;	
		case "B4":		capacity = CSCE_E03(VBcap,ACTcap);									break;	
		case "C1":		capacity = CSCE_E04(POScap,ALcap,ACTcap);							break;	
		case "C2":		capacity = CSCE_E04(POScap,W3cap,ACTcap);							break;	
		case "C3":		capacity = CSCE_E04(POScap,SOVcap,ACTcap);							break;	
		case "C4":		capacity = CSCE_E04(AFRcap,POScap,ACTcap);							break;	
		case "C5":		capacity = CSCE_E04(AFRcap,W3cap,ACTcap);							break;	
		case "C6":		capacity = CSCE_E04(AFRcap,SOVcap,ACTcap);							break;	
		case "C7":		capacity = CSCE_E04(AFRcap,VBcap,ACTcap);							break;	
		case "D1":		capacity = CSCE_E04(VBcap,W3cap,ACTcap);							break;	
		case "D2":		capacity = CSCE_E04(VBcap,W3cap,ACTcap);							break;	
		case "D3":		capacity = CSCE_E04(VBcap,ALcap,ACTcap);							break;	
		case "D4":		capacity = CSCE_E04(VBcap,QEcap,ACTcap);							break;	
		case "D5":		capacity = CSCE_E04(VBcap,QEcap,ACTcap);							break;	
		case "D6":		capacity = CSCE_E04(DVBcap,W3cap,ACTcap);							break;
		case "E1":		capacity = CSCE_E04(QEcap,W3cap,ACTcap);							break;		
		case "E2":		capacity = CSCE_E04(W3cap,W3cap,ACTcap);							break;		
		case "E3":		capacity = CSCE_E04(W3cap,ALcap,ACTcap);							break;		
		case "E4":		capacity = CSCE_E04(SOVcap,SOVcap,ACTcap);							break;		
		case "F1":		capacity = CSCE_E05(AFRcap,POScap,W3cap,ACTcap);					break;		
		case "F2":		capacity = CSCE_E05(AFRcap,POScap,ALcap,ACTcap);					break;		
		case "F3":		capacity = CSCE_E05(AFRcap,POScap,SOVcap,ACTcap);					break;		
		case "F4":		capacity = CSCE_E05(AFRcap,VBcap,W3cap,ACTcap);						break;		
		case "F5":		capacity = CSCE_E05(AFRcap,VBcap,QEcap,ACTcap);						break;		
		case "F6":		capacity = CSCE_E05(AFRcap,SOVcap,SOVcap,ACTcap);					break;		
		case "G1":		capacity = CSCE_E05(POScap,W3cap,W3cap,ACTcap);						break;		
		case "G2":		capacity = CSCE_E05(POScap,W3cap,ALcap,ACTcap);						break;		
		case "G3":		capacity = CSCE_E05(POScap,SOVcap,ALcap,ACTcap);					break;		
		case "G4":		capacity = CSCE_E05(POScap,SOVcap,SOVcap,ACTcap);					break;		
		case "H1":		capacity = CSCE_E05(VBcap,W3cap,W3cap,ACTcap);						break;		
		case "J1":		capacity = CSCE_E06(AFRcap,POScap,W3cap,W3cap,ACTcap);				break;		
		case "J2":		capacity = CSCE_E06(AFRcap,POScap,W3cap,ALcap,ACTcap);				break;		
		case "J3":		capacity = CSCE_E06(AFRcap,POScap,QEcap,W3cap,ACTcap);				break;		
		case "J4":		capacity = CSCE_E06(AFRcap,POScap,SOVcap,ALcap,ACTcap);				break;		
		case "J5":		capacity = CSCE_E06(AFRcap,POScap,SOVcap,SOVcap,ACTcap);			break;		
		case "J6":		capacity = CSCE_E06(AFRcap,VBcap,QEcap,W3cap,ACTcap);				break;		
		case "J7":		capacity = CSCE_E06(AFRcap,W3cap,VBcap,W3cap,ACTcap);				break;		
		case "K1":		capacity = CSCE_E07(QEcap,W3cap,ACTcap);							break;	
		case "K2":		capacity = CSCE_E07(VBcap,W3cap,ACTcap);							break;	
		case "K3":		capacity = CSCE_E07(VBcap,W3cap,ACTcap);							break;	
		case "K4":		capacity = CSCE_E08(VBcap,W3cap,ACTcap);							break;
		case "K5":		capacity = CSCE_E09(QEcap,W3cap,ACTcap);							break;
		case "K6":		capacity = CSCE_E09(VBcap,QEcap,ACTcap);							break;
		case "K7":		capacity = CSCE_E09(VBcap,QEcap,ACTcap);							break;	
		case "M1":		capacity = CSCE_E10(QEcap,W3cap,W3cap,ACTcap);						break;	
		case "M2":		capacity = CSCE_E10(VBcap,QEcap,VBcap,ACTcap);						break;	
		case "M3":		capacity = CSCE_E11(VBcap,QEcap,VBcap,ACTcap);						break;	
		case "M4":		capacity = CSCE_E12(QEcap,W3cap,W3cap,ACTcap);						break;	
		case "M5":		capacity = CSCE_E13(VBcap,W3cap,QEcap,W3cap,ACTcap);	 			break;	
		case "M6":		capacity = CSCE_E14(VBcap,W3cap,VBcap,QEcap,W3cap,ACTcap);			break;	
		case "N1":		capacity = CSCE_E15(AFRcap,VBcap,W3cap,VBcap,QEcap,W3cap,ACTcap);	break;	
		case "N2":		capacity = CSCE_E16(AFRcap,VBcap,W3cap,VBcap,QEcap,W3cap,ACTcap);	break;	
		case "N3":		capacity = CSCE_E17(AFRcap,VBcap,W3cap,ACTcap);						break;	
		case "N4":		capacity = CSCE_E18(AFRcap,VBcap,ACTcap);							break;
		case "N5":		capacity = CSCE_E19(AFRcap,VBcap,VBcap,QEcap,ACTcap);				break;		
		case "N6":		capacity = CSCE_E20(AFRcap,VBcap,VBcap,QEcap,ACTcap);				break;		
		case "N7":		capacity = CSCE_E21(AFRcap,POScap,QEcap,W3cap,ACTcap);				break;		
		case "N8":		capacity = CSCE_E22(AFRcap,POScap,QEcap,W3cap,ACTcap);				break;		
		case "O1":		capacity = CSCE_E23(W3cap,VBcap,W3cap,QEcap,ACTcap);				break;		
		case "O2":		capacity = CSCE_E24(VBcap,W3cap,QEcap,W3cap,ACTcap);				break;		
		case "O3":		capacity = CSCE_E25(W3cap,VBcap,W3cap,ACTcap);						break;		
	}		
	return capacity;
}


//----------------Actuator Connection CV Selections--------------------------------------------
//-- Actuator Connection Capacity is selected based on fitting connection size (1/4": 0.91, 3/8": 1.99, 1/2": 4.26, 3/4": 9.73}
//-- The capacity is calculated based on KDS-5003, 2.13.2

function actConnectionCv(actModel,actSiz){

    var actConCv = 1000
    
    if(actModel == "SP") {actConCv = 9.73}
    if(actModel == "CCI") {actConCv = 9.73}
    if(actModel == "SCV") {actConCv = 9.73}
    if(actModel == "MSD-III") {
       if(actSiz == "250RA" || actSiz == "250DA") {actConCv = 0.91}
       else if(actSiz == "290RA" || actSiz == "290DA") {actConCv = 1.99}
       else if(actSiz == "370RA" || actSiz == "370DA") {actConCv = 4.26}
       else{actConCv = 9.73}
     }

return actConCv
}
