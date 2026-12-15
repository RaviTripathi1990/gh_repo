/**
 * @author Ravi Tripathi
 * @lastModified 2026-05-11
 * 
 * @param {string} actModel - Actuator Model
 * @param {string} actSize - Actuator Size
 * @param {string} actStroke - Actuator Stroke
 * @param {string} springPackage 
 * @param {string} actMat 
 * @param {boolean} paintOpt 
 * @param {boolean} stemBootOpt 
 * @param {boolean} yokeOpt 
 * @param {string} paintType 
 * @param {boolean} manOver 
 * @param {string} failDir
 * @param {boolean} failWithSpring
 * @returns {string} JSON string containing actuator cost details
 */

    const standardStrokes = [40, 65, 80, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600];

function stiActCostModel(actModel, actSize, actStroke, springPackage, actMat, paintOpt, stemBootOpt, yokeOpt, paintType, manOver, failDir,customStrokeOpt,customStroke,unit_lengthName,failWithSpring,ambientTemp) {
    
    // NOTE: This cost model calculate the cost for STI actuator as per the data given on Year 2025.
    

    var totalActCost = 0;
    var mpCost = 0;
    var eslCost = 0;
    var mountCost = 0;
    var paintCost = 0;
    var manoverrideCost = 0;
    var stemBootCost = 0;
    var yokecost = 0;
    var springCost = 0;
    var springModelCost = 0;

    var bareActCost = 0;

    var mpCost_bare = 0;
    var eslCost_bare = 0;
    var mountCost_bare = 0;
    let actStrokeForCosting=actStroke.replace(" mm", "");
    

    actSize = actSize.replace("n", "")

    // bareActCost=mpCost_bare+eslCost_bare+mountCost_bare

    alert("***actSize:"+actSize)
    alert("***actModel:"+actModel)
    alert("***actStroke:"+actStroke)

    



    if (actModel == "SCV" || actModel == "SCVM") {

        //---------Cutom Stroke adjustment----------------------

        if (customStrokeOpt == "Yes") {

            customStroke=(unit_lengthName === "in")?Math.round(customStroke * 25.4):customStroke
            //customStroke=(unit_lengthName === "in")? MyTwoWayLookup(Table_Size_In_to_mm, customStroke, "Size_mm"):customStroke
            actStrokeForCosting = getNextHigherStroke(actStroke, customStroke, standardStrokes);

        }

        


        //---------- Bare Actuator cost ------------------------- 
        if (actMat == "Aluminium"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")) {

            mpCost_bare=MyTwoWayLookup(Table02_BA_MPCost_SH_A, actSize, actStrokeForCosting);
            eslCost_bare=MyTwoWayLookup(Table02_BA_ESLCost_SH_A, actSize, actStrokeForCosting);
            mountCost_bare=MyTwoWayLookup(Table02_BA_MOUNTCost_SH_A, actSize, "MountingCost");

            bareActCost = mpCost_bare+eslCost_bare+mountCost_bare;

            //bareActCost = MyTwoWayLookup(Table02_BA_MPCost_SH_A, actSize, actStrokeForCosting) + MyTwoWayLookup(Table02_BA_ESLCost_SH_A, actSize, actStrokeForCosting) +
            //    MyTwoWayLookup(Table02_BA_MOUNTCost_SH_A, actSize, "MountingCost")

        } else if (actMat == "Carbon Steel"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")) {

            mpCost_bare=MyTwoWayLookup(Table01_BA_MPCost_SH_C, actSize, actStrokeForCosting);
            eslCost_bare=MyTwoWayLookup(Table01_BA_ESLCost_SH_C, actSize, actStrokeForCosting);
            mountCost_bare=MyTwoWayLookup(Table01_BA_MOUNTCost_SH_C, actSize, "MountingCost");

            bareActCost = mpCost_bare+eslCost_bare+mountCost_bare;


        }else if (actMat == "Aluminium"&&(ambientTemp=="Low Temp")) {

            mpCost_bare=MyTwoWayLookup(Table04_BA_MPCost_L_A, actSize, actStrokeForCosting);
            eslCost_bare=MyTwoWayLookup(Table04_BA_ESLCost_L_A, actSize, actStrokeForCosting);
            mountCost_bare=MyTwoWayLookup(Table04_BA_MOUNTCost_L_A, actSize, "MountingCost");

            bareActCost = mpCost_bare+eslCost_bare+mountCost_bare;


        }
        else if(actMat == "Carbon Steel"&&(ambientTemp=="Low Temp")){

            mpCost_bare=MyTwoWayLookup(Table03_BA_MPCost_L_C, actSize, actStrokeForCosting);
            eslCost_bare=MyTwoWayLookup(Table03_BA_ESLCost_L_C, actSize, actStrokeForCosting);
            mountCost_bare=MyTwoWayLookup(Table03_BA_MOUNTCost_L_C, actSize, "MountingCost");

            bareActCost = mpCost_bare+eslCost_bare+mountCost_bare;

        }

        //---------- Painting cost ------------------------- 

        var paintLookupColmn_1 = ""
        var paintLookupColmn_2 = ""

        if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

            paintLookupColmn_1 = "MP_C1-C4"; paintLookupColmn_2 = "APP_C1-C4"

            if (actMat == "Aluminium"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")){

            paintCost = MyTwoWayLookup(Table02_BA_PAINTCost_SH_A, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table02_BA_PAINTCost_SH_A, actSize, paintLookupColmn_2)

            }else if(actMat == "Carbon Steel"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")){

                paintCost = MyTwoWayLookup(Table01_BA_PAINTCost_SH_C, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table01_BA_PAINTCost_SH_C, actSize, paintLookupColmn_2)

            }else if(actMat == "Aluminium"&&(ambientTemp=="Low Temp")){

                paintCost = MyTwoWayLookup(Table04_BA_PAINTCost_L_A, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table04_BA_PAINTCost_L_A, actSize, paintLookupColmn_2)

            }else if (actMat == "Carbon Steel"&&(ambientTemp=="Low Temp")){

                paintCost = MyTwoWayLookup(Table03_BA_PAINTCost_L_C, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table03_BA_PAINTCost_L_C, actSize, paintLookupColmn_2)

            }

            

        } else if (paintType == "C5" || paintType == "CX") {

            paintLookupColmn_1 = "MP_C5-CX"; paintLookupColmn_2 = "APP_C5-CX"

            if (actMat == "Aluminium"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")){

            paintCost = MyTwoWayLookup(Table02_BA_PAINTCost_SH_A, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table02_BA_PAINTCost_SH_A, actSize, paintLookupColmn_2)

            }else if(actMat == "Carbon Steel"&&(ambientTemp=="Standard"||ambientTemp=="High Temp")){

                paintCost = MyTwoWayLookup(Table01_BA_PAINTCost_SH_C, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table01_BA_PAINTCost_SH_C, actSize, paintLookupColmn_2)

            }else if(actMat == "Aluminium"&&(ambientTemp=="Low Temp")){

                paintCost = MyTwoWayLookup(Table04_BA_PAINTCost_L_A, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table04_BA_PAINTCost_L_A, actSize, paintLookupColmn_2)

            }else if (actMat == "Carbon Steel"&&(ambientTemp=="Low Temp")){

                paintCost = MyTwoWayLookup(Table03_BA_PAINTCost_L_C, actSize, paintLookupColmn_1) + MyTwoWayLookup(Table03_BA_PAINTCost_L_C, actSize, paintLookupColmn_2)

            }
            

        } else if (paintType == "None") {

            paintCost = 0;

        }

        //---------- Manual Override  cost -------------------------

        var manOverCost_comp1 = 0;
        var manOverCost_comp2 = 0;

        if (manOver == "Yes") {



            manOverCost_comp1 = MyTwoWayLookup(TableA0_GR_MPCost, actSize, actStrokeForCosting) + MyTwoWayLookup(TableA0_GR_ESLCost, actSize, actStrokeForCosting) +
                MyTwoWayLookup(TableA0_GR_MOUNTCost, actSize, "MountingCost") + MyTwoWayLookup(TableA0_GR_MOUNTONCost, actSize, "MountingCost")


            var manOverpaintLookupColmn_1 = ""
            var manOverpaintLookupColmn_2 = ""

            if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

                manOverpaintLookupColmn_1 = "MP_C1-C4"; manOverpaintLookupColmn_2 = "APP_C1-C4"
                manOverCost_comp2 = MyTwoWayLookup(TableA0_GR_PAINTCost, actSize, manOverpaintLookupColmn_1) + MyTwoWayLookup(TableA0_GR_PAINTCost, actSize, manOverpaintLookupColmn_2)

            } else if (paintType == "C5" || paintType == "CX") {

                manOverpaintLookupColmn_1 = "MP_C5-CX"; manOverpaintLookupColmn_2 = "APP_C5-CX"
                manOverCost_comp2 = MyTwoWayLookup(TableA0_GR_PAINTCost, actSize, manOverpaintLookupColmn_1) + MyTwoWayLookup(TableA0_GR_PAINTCost, actSize, manOverpaintLookupColmn_2)

            } else if (paintType == "None") {

                manOverCost_comp2 = 0;

            }

            manoverrideCost = manOverCost_comp1 + manOverCost_comp2;


        }




        //---------- Stem Boot  cost ------------------------- 

        if (stemBootOpt == "Yes") {

            var stemBootCost_comp1 = 0;
            var stemBootCost_comp2 = 0;

            stemBootCost_comp1 = MyTwoWayLookup(TableA0_BL_MPCost, actSize, actStrokeForCosting) + MyTwoWayLookup(TableA0_BL_ESLCost, actSize, actStrokeForCosting) +
                MyTwoWayLookup(TableA0_BL_MOUNTCost, actSize, "MountingCost") + MyTwoWayLookup(TableA0_BL_MOUNTONCost, actSize, "MountingCost")

            var stemBootpaintLookupColmn_1 = ""
            var stemBootpaintLookupColmn_2 = ""


            if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

                stemBootpaintLookupColmn_1 = "MP_C1-C4"; stemBootpaintLookupColmn_2 = "APP_C1-C4"
                stemBootCost_comp2 = MyTwoWayLookup(TableA0_BL_PAINTCost, actSize, stemBootpaintLookupColmn_1) + MyTwoWayLookup(TableA0_BL_PAINTCost, actSize, stemBootpaintLookupColmn_2)

            } else if (paintType == "C5" || paintType == "CX") {

                stemBootpaintLookupColmn_1 = "MP_C5-CX"; stemBootpaintLookupColmn_2 = "APP_C5-CX"
                stemBootCost_comp2 = MyTwoWayLookup(TableA0_BL_PAINTCost, actSize, stemBootpaintLookupColmn_1) + MyTwoWayLookup(TableA0_BL_PAINTCost, actSize, stemBootpaintLookupColmn_2)

            } else if (paintType == "None") {

                stemBootCost_comp2 = 0;

            }

            stemBootCost = stemBootCost_comp1 + stemBootCost_comp2;


        }

        //---------- Yoke  cost -----------------------------

        if (yokeOpt == "Yes") {

            var yokeCost_comp1 = 0;
            var yokeCost_comp2 = 0;

            yokeCost_comp1 = MyTwoWayLookup(TableA0_YK_MPCost, actSize, actStrokeForCosting) + MyTwoWayLookup(TableA0_YK_ESLCost, actSize, actStrokeForCosting) +
                MyTwoWayLookup(TableA0_YK_MOUNTCost, actSize, "MountingCost") + MyTwoWayLookup(TableA0_YK_MOUNTONCost, actSize, "MountingCost")

            var yokepaintLookupColmn_1 = ""
            var yokepaintLookupColmn_2 = ""


            if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

                yokepaintLookupColmn_1 = "MP_C1-C4"; yokepaintLookupColmn_2 = "APP_C1-C4"
                yokeCost_comp2 = MyTwoWayLookup(TableA0_YK_PAINTCost, actSize, yokepaintLookupColmn_1) + MyTwoWayLookup(TableA0_YK_PAINTCost, actSize, yokepaintLookupColmn_2)

            } else if (paintType == "C5" || paintType == "CX") {

                yokepaintLookupColmn_1 = "MP_C5-CX"; yokepaintLookupColmn_2 = "APP_C5-CX"
                yokeCost_comp2 = MyTwoWayLookup(TableA0_YK_PAINTCost, actSize, yokepaintLookupColmn_1) + MyTwoWayLookup(TableA0_YK_PAINTCost, actSize, yokepaintLookupColmn_2)

            } else if (paintType == "None") {

                yokeCost_comp2 = 0;

            }

            yokecost = yokeCost_comp1 + yokeCost_comp2;


        }

        //---------- Spring  cost -----------------------------

       

        if (failWithSpring =="Yes") {

            if (actMat == "Carbon Steel") {


                var springCost_Carbon_comp1 = 0;
                var springCost_Carbon_comp2 = 0;

                springCost_Carbon_comp1 = MyTwoWayLookup(TableA0_FA_MPCost_Carbon, actSize, actStrokeForCosting) + MyTwoWayLookup(TableA0_FA_ESLCost_Carbon, actSize, actStrokeForCosting) +
                    MyTwoWayLookup(TableA0_FA_MOUNTCost_Carbon, actSize, "MountingCost") + MyTwoWayLookup(TableA0_FA_MOUNTONCost_Carbon, actSize, "MountingCost")

                var springCost_Carbon_PaintLookupColmn_1 = ""
                var springCost_Carbon_PaintLookupColmn_2 = ""


                if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

                    springCost_Carbon_PaintLookupColmn_1 = "MP_C1-C4"; springCost_Carbon_PaintLookupColmn_2 = "APP_C1-C4"
                    springCost_Carbon_comp2 = MyTwoWayLookup(TableA0_FA_PAINTCost_Carbon, actSize, springCost_Carbon_PaintLookupColmn_1) + MyTwoWayLookup(TableA0_FA_PAINTCost_Carbon, actSize, springCost_Carbon_PaintLookupColmn_2)

                } else if (paintType == "C5" || paintType == "CX") {

                    springCost_Carbon_PaintLookupColmn_1 = "MP_C5-CX"; springCost_Carbon_PaintLookupColmn_2 = "APP_C5-CX"
                    springCost_Carbon_comp2 = MyTwoWayLookup(TableA0_FA_PAINTCost_Carbon, actSize, springCost_Carbon_PaintLookupColmn_1) + MyTwoWayLookup(TableA0_FA_PAINTCost_Carbon, actSize, springCost_Carbon_PaintLookupColmn_2)

                } else if (paintType == "None") {

                    springCost_Carbon_comp2 = 0;

                }

                springCost = springCost_Carbon_comp1 + springCost_Carbon_comp2;


            } else if (actMat == "Aluminium") {


                var springCost_Al_comp1 = 0;
                var springCost_Al_comp2 = 0;

                springCost_Al_comp1 = MyTwoWayLookup(TableA0_FA_MPCost_Al, actSize, actStrokeForCosting) + MyTwoWayLookup(TableA0_FA_ESLCost_Al, actSize, actStrokeForCosting) +
                    MyTwoWayLookup(TableA0_FA_MOUNTCost_Al, actSize, "MountingCost") + MyTwoWayLookup(TableA0_FA_MOUNTONCost_Al, actSize, "MountingCost")

                var springCost_Al_PaintLookupColmn_1 = ""
                var springCost_Al_PaintLookupColmn_2 = ""


                if (paintType == "C1" || paintType == "C2" || paintType == "C3" || paintType == "C4") {

                    springCost_Al_PaintLookupColmn_1 = "MP_C1-C4"; springCost_Al_PaintLookupColmn_2 = "APP_C1-C4"
                    springCost_Al_comp2 = MyTwoWayLookup(TableA0_FA_PAINTCost_Al, actSize, springCost_Al_PaintLookupColmn_1) + MyTwoWayLookup(TableA0_FA_PAINTCost_Al, actSize, springCost_Al_PaintLookupColmn_2)

                } else if (paintType == "C5" || paintType == "CX") {

                    springCost_Al_PaintLookupColmn_1 = "MP_C5-CX"; springCost_Al_PaintLookupColmn_2 = "APP_C5-CX"
                    springCost_Al_comp2 = MyTwoWayLookup(TableA0_FA_PAINTCost_Al, actSize, springCost_Al_PaintLookupColmn_1) + MyTwoWayLookup(TableA0_FA_PAINTCost_Al, actSize, springCost_Al_PaintLookupColmn_2)

                } else if (paintType == "None") {

                    springCost_Al_comp2 = 0;

                }

                springCost = springCost_Al_comp1 + springCost_Al_comp2;


            }


        }


        //---------- Spring Model  cost ----------------------------- 

        if(failWithSpring=="Yes"){
            springModelCost = MyTwoWayLookup(Table_SpringDetail, springPackage, "springCost")
        }
        


        //---------- Total Actuator  cost ----------------------------- 


        totalActCost = bareActCost + paintCost + manoverrideCost + stemBootCost + yokecost + springCost + springModelCost;




    }



    var stiCostobj = {
        unit_lengthName:unit_lengthName,
        actModel: actModel,
        actSize: actSize,
        actStroke: actStroke,
        customStrokeOpt:customStrokeOpt,
        customStroke:customStroke,
        actStrokeForCosting:actStrokeForCosting,
        ambientTemp:ambientTemp,
        actMat: actMat,
        manOver: manOver,
        springPackage:springPackage,
        currency:"EUR",

        mpCost_bare:mpCost_bare,
        eslCost_bare:eslCost_bare,
        mountCost_bare:mountCost_bare,

        bareActCost: bareActCost,
        paintCost: paintCost,
        manoverrideCost: manoverrideCost,
        stemBootCost: stemBootCost,
        yokecost: yokecost,
        springCost: springCost,
        springModelCost: springModelCost,
        totalActCost: totalActCost,


    }

    //mpCost_bare=1000;

    return JSON.stringify(stiCostobj)

}




function getNextHigherStroke(selectedStroke, customStroke, standardStrokes) {

    // Ensure numeric & sorted
    const sortedStrokes = standardStrokes
        .map(Number)
        .sort((a, b) => a - b);

    // If custom stroke does not exceed selected
    if (customStroke <= selectedStroke) {
        return selectedStroke;
    }

    // Find next higher stroke
    for (let stroke of sortedStrokes) {
        if (stroke > selectedStroke) {
            return stroke;
        }
    }

    // If no higher stroke exists → return max standard stroke
    return sortedStrokes[sortedStrokes.length - 1];
}

function MyTwoWayLookup(MyArray, rowvariable, colvariable) {

    let rowIndex = 0
    let colIndex = 0
    let i = 0
    let myValue = 0
    let SearchColFlag = "Not Found"
    let SearchRowFlag = "Not Found"
    //Get col Index of given value
    if (MyArray[0].length == 2)	//means table contains only two columns
    { colIndex = 1; SearchColFlag = "Found" }	//Get the data from column-2 or (Columnindex of 1)
    else {
        for (i = 0; i <= MyArray[0].length; i++) {
            if (colvariable == MyArray[0][i]) { colIndex = i; SearchColFlag = "Found"; break; }
        }
    }

    //Get row Index of given value
    for (i = 0; i <= MyArray.length - 1; i++)	//search for the row letiable in the data & identify the suitable rowIndex
    {
        if (rowvariable == MyArray[i][0]) { rowIndex = i; SearchRowFlag = "Found"; break; }
    }
    //alert(SearchColFlag)
    //alert(SearchRowFlag)
    if (SearchRowFlag == "Not Found" || SearchColFlag == "Not Found")	//if in case, table doesnt have values
        myValue = 0
    else {
        myValue = MyArray[rowIndex][colIndex]
        myValue = (isNaN(myValue)) ? myValue : parseFloat(myValue)
    }

    return myValue
}


function ParseSTIActCosts(CostsJSON, MyItemForParse) {
    var Obj = JSON.parse(CostsJSON);
    
    var MyOutput = 0
    if (MyItemForParse == "totalActCost"){MyOutput=Obj.totalActCost}
   
    return MyOutput
}
