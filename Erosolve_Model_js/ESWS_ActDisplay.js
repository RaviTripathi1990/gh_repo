function Act_press_inlet(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); 
return (roundResult(obj.Conds[cond_num-1].arraypressin, 1))
}

function Act_press_outlet(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); 
return (roundResult(obj.Conds[cond_num-1].arraypressout,1))
}

function Act_p1_cagepress(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); 
return (roundResult(obj.Conds[cond_num-1].p1_cagepress,1))
}

function Act_array_CagePress(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); 
return (roundResult(obj.Conds[cond_num-1].array_cagePress,1))
}

function Act_pressaboveplug(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); 
return (roundResult(obj.Conds[cond_num-1].pressaboveplug,1))
}

function Act_Force_closeonseat(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].closeonseat, 1))  }

function Act_Force_liftoffseat(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].liftoffseat, 1) ) }

function Act_Force_runningopen(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].runningopen, 1)  )}

function Act_Force_runningclose(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].runningclose, 1)  )}

function Act_Force_hydforceseatpilotopen(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].hydforceseatpilotopen, 1)  )}

function Act_Force_hydforceseatplugopen(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].hydforceseatplugopen, 1)  )}

function Act_Force_closeonseat_mainplug(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].closeonseat_mainplug, 1)  )}

function Act_Force_packfrictionload(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].packfrictionload, 1)  )}

function Act_Force_pilotopenforce(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].pilotopenforce, 1)  )}

function Act_Force_minactopenforcemainplug(PlugJSON, cond_num)
{ let obj = JSON.parse(PlugJSON); return ( roundResult(obj.Conds[cond_num-1].minactopenforcemainplug, 1)  )}

