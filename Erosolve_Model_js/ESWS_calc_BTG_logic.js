//last update: 2024-06-21
/*
-----LINKING BTG FUNCTIONS TOGETHER:
Javascript functions for BTG technology are linked into series where one function produces outputs that are inputs for following functions.

To enable checking and/or special control, functions returning a JSON string typically contain a boolean property 'initialized'.
At their beggining, each function checks if it received valid input JSON from preceeding function.
It is done after parsing the JSON into object literal and then by evaluating its boolean type property "initialized".


-----IMPLEMENTATION: 
if (initialized === false){return BTG_notInitialized()}
    o   if property 'initialized' is false (and if statement is true), the function does not continue past the code line.
    o   if property 'initialized' is true (and if statement is false), the specific function continues.

display functions use ternary operator, however, same check occurs.
    o   if 'initialized' is false (and if statement is true), they return code behind ?, such as 0 or "N/A".
    o   if 'initialized' is true (and if statement is false), they return code behin :, which is the expected property to display its value.

This implementation saves execution time by simply not executing the rest of the code after the check code line.
Such scenario may happen at initialization or when an error is caught (see implementation described in js module 'error_handling').


-----COST MODEL FOR BTG:
in similar way as property 'initialized', the boolean property 'runCM' works to control the flow for cost model.


-----EXAMPLE USE:

//link: TC studio --> BTG_detailsJSON() --> BTG_sizingJSON() --> BTG_displayFunction() --> TC studio

function BTG_detailsJSON(args){
    let obj = {
        "initialized": true,
        //...other key:value pairs
    }
    let detailsJSON = JSON.stringify(obj)
    return detailsJSON
}
function BTG_sizingJSON(detailsJSON, args){
    let details = JSON.parse(detailsJSON)
    if (details.initialized === false) {return BTG_notInitialized()}

    //...code continues

    let conds = [],
    //...for loop to fill in conds, parameter "req_capacity" is of our interest

    let obj = {
        "initialized": true,
        "sizing": conds,
        //...other key:value pairs
    }
    let sizingJSON = JSON.stringify(obj)
    return sizingJSON 
}

function BTG_displayFunction(sizingJSON, cond){
    let obj = JSON.parse(sizingJSON)
    return (obj.initialized === false) ? 0 : obj.sizing[conds].req_capacity
}

*/


/**
 * (BTG) Creates a serialized control logic state where all parameters are set to false,
 * and optionally appends an 'inspect' property if an argument is provided.
 * This is typically used to represent a 'not initialized' state in BTG series linked functions.
 * If a JSON string is provided as the argument, it is parsed into a JSON object before being used
 * as the value for the 'inspect' property. For other types, the argument is used as is.
 *
 * @param {any} [optionalArg] - Optional argument that can be of any type. If provided,
 *                              it is used as the value for the 'inspect' property.
 * @returns {string} A JSON string representing the control logic parameters all set to false,
 *                   optionally including the 'inspect' property.
 */
function BTG_notInitialized(optionalArg) {
    const state = { "initialized": false, "runCM": false };

    if (optionalArg !== undefined) {
        if (typeof optionalArg === 'string') {
            try {
                const parsedArg = JSON.parse(optionalArg);
                state.inspect = parsedArg;
            } catch (error) {
                state.inspect = optionalArg;
            }
        } else {
            state.inspect = optionalArg;
        }
    }

    return JSON.stringify(state);
}
