//------last update: 2026-12-15 by Ravi Tripathi
//==================================================================================================================================================================================
//------unitIndex function notes--------
//------This function does not retun index for unit types - 'kinetic energy' and 'temperature drop'

function unitIndex(unitName){
    let index = 0;

    switch(unitName){
        case "m2":              index = 0;          break;
        case "ft2":             index = 1;          break;
        case "mm2":             index = 2;          break;
        case "in2":             index = 3;          break;
        case "cm2":	            index = 4;          break;
        case "Kv":              index = 5;          break;
        case "Cv":              index = 6;          break;
        case "kg/m3":           index = 7;          break;
        case "lb/ft3":          index = 8;          break;
        case "g/cm3":           index = 9;          break;
        case "centipoise":      index = 10;         break;
        case "lb/ft-h":         index = 11;         break;
        case "lbf-s/ft2":       index = 12;         break;
        case "lb/ft-s":         index = 13;         break;
        case "kJ/kg":           index = 14;         break;
        case "Btu/lb":          index = 15;         break;
        case "kcal/kg":         index = 16;         break;
        case "kJ/kgC":          index = 17;         break;
        case "Btu/lbF":         index = 18;         break;
        case "N":               index = 19;         break;
        case "lbf":             index = 20;         break;
        case "Nm3/h":           index = 21;         break;
        case "Sm3/h":           index = 22;         break;
        case "SCFH":            index = 23;         break;
        case "SCFM":            index = 24;         break;
        case "SCFD":            index = 25;         break;
        case "MMSCFD":          index = 26;         break;
        case "Nm3/s":           index = 27;         break;
        case "m":               index = 31;         break;
        case "ft":              index = 32;         break;
        case "mm":              index = 33;         break;
        case "in":              index = 34;         break;
        case "yd":              index = 35;         break;
        case "cm":              index = 36;         break;
        case "km":              index = 37;         break;
        case "mi":              index = 38;         break;
        case "micron":          index = 39;         break;
        case "m3/h":            index = 40;         break;
        case "gpm(US)":         index = 41;         break;
        case "L/min":           index = 42;         break;
        case "BPD":             index = 43;         break;
        case "m3/s":            index = 44;         break;
        case "cc/min":          index = 45;         break;
        case "kg/s":            index = 46;         break;
        case "kg/h":            index = 47;         break;
        case "lb/h":            index = 48;         break;
        case "mt/h":            index = 49;         break;
        case "kpph":            index = 50;         break;
        case "barA":            index = 51;         break;
        case "barG":            index = 52;         break;
        case "psiA":            index = 53;         break;
        case "psiG":            index = 54;         break;
        case "kPaA":            index = 55;         break;
        case "kPaG":            index = 56;         break;
        case "MPaA":            index = 57;         break;
        case "MPaG":            index = 58;         break;
        case "PaA":             index = 59;         break;
        case "PaG":             index = 60;         break;
        case "kg/cm2A":         index = 61;         break;
        case "kg/cm2G":         index = 62;         break;
        case "atm":             index = 63;         break;
        case "ftH2O":           index = 64;         break;
        case "inH2O":           index = 65;         break;
        case "inHg":            index = 66;         break;
        case "Pa":              index = 67;         break;
        case "psi":             index = 68;         break;
        case "bar":             index = 69;         break;
        case "kg/cm2":          index = 70;         break;
        case "kPa":             index = 71;         break;
        case "Mpa":             index = 72;         break;
        case "W":               index = 73;         break;
        case "ft-lbf/s":        index = 74;         break;
        case "kW":              index = 75;         break;
        case "m3/kg":           index = 76;         break;
        case "ft3/lb":          index = 77;         break;
        case "cm3/g":           index = 78;         break;
        case "N/mm":            index = 79;         break;
        case "lbf/in":          index = 80;         break;
        case "N/m":             index = 81;         break;
        case "lbf/ft":          index = 82;         break;
        case "degC":            index = 83;         break;
        case "degF":            index = 84;         break;
        case "degK":            index = 85;         break;
        case "degR":            index = 86;         break;
        case "m/s":             index = 91;         break;
        case "ft/s":            index = 92;         break;
        case "ft/min":          index = 93;         break;
        case "km/h":            index = 94;         break;
        case "mi/h":            index = 95;         break;
        case "m3":              index = 96;         break;
        case "ft3":             index = 97;         break;
        case "mm3":             index = 98;         break;
        case "in3":             index = 99;         break;
        case "cm3":             index = 100;        break;
        case "gal(US)":         index = 101;        break;
        case "barrels":         index = 102;        break;
        case "liters":          index = 103;        break;
        case "kg":              index = 104;        break;
        case "lb":              index = 105;        break;
        case "mt":              index = 106;        break;
        case "kJ/kg-C":         index = 107;        break;
        case "Btu/lb-F":        index = 108;        break;
        case "Torr":            index = 109;        break;
        case "mmHg":            index = 110;        break;
        case "mmH2O":           index = 111;        break;
        case "ksiA":            index = 112;        break;
        case "ksi":             index = 113;        break;
        case "lb/s":            index = 114;        break;
        case "lb/min":          index = 115;        break;
        case "kg/min":          index = 116;        break;
        case "gpm(UK)":         index = 117;        break;
        case "gph(US)":         index = 118;        break;
        case "gph(UK)":         index = 119;        break;
        case "m3/min":          index = 120;        break;
        case "L/hr":            index = 121;        break;
        case "SCFS":            index = 122;        break;
        case "g/L":             index = 123;        break;
        case "lb/in3":          index = 124;        break;
        case "oz/in3":          index = 125;        break;
        case "kg/kmol":         index = 126;        break;
        case "g/mol":           index = 127;        break;
        case "lb/lbmol":        index = 128;        break;
        case "lb/mol":          index = 129;        break;
        case "m2/s":            index = 130;        break;
        case "centistokes":     index = 131;        break;
        case "ft2/s":           index = 132;        break;
        case "in2/s":           index = 133;        break;
        case "mm2/s":           index = 134;        break;
        case "stokes":          index = 135;        break;
        case "SUS":             index = 136;        break;
        case "Pa-s":            index = 137;        break;
        case "mPa-s":           index = 138;        break;
        case "poise":           index = 139;        break;
        case "kg/m-h":          index = 140;        break;
        case "N/m3":            index = 141;        break;
        case "lbf/ft3":         index = 142;        break;
        case "in3/lb":          index = 143;        break;
        case "in3/oz":          index = 144;        break;
        case "kg/s-m2":         index = 145;        break;
        case "lb/s-ft2":        index = 146;        break;
        case "J/kg":            index = 147;        break;
        case "dyne":            index = 148;        break;
        case "kgf":             index = 149;        break;
        case "kN":              index = 150;        break;
        case "kp":              index = 151;        break;
        case "ozf":             index = 152;        break;
        case "atmA":            index = 153;        break;
        case "atmG":            index = 154;        break;
        case "ftH2OA":          index = 155;        break;
        case "ftH2OG":          index = 156;        break;
        case "inH2OA":          index = 157;        break;
        case "inH2OG":          index = 158;        break;
        case "inHgA":           index = 159;        break;
        case "inHgG":           index = 160;        break;
        case "ksiG":            index = 161;        break;
        case "lb/ft2":          index = 162;        break;
        case "lb/ft2A":         index = 163;        break;
        case "lb/ft2G":         index = 164;        break;
        case "mmHgA":           index = 165;        break;
        case "mmHgG":           index = 166;        break;
        case "TorrA":           index = 167;        break;
        case "TorrG":           index = 168;        break;
        case "ft3/h":           index = 172;        break;
        case "ft3/min":			index = 173;        break;
        case "ft3/s":           index = 174;        break;
    }
    return index;
}

//==================================================================================================================================================================================

function unitConvert(unitType,value,originalUnit,newUnit){
    let conTo = 0.0;            let conFrom = 0.0;          let result = 0;
    value *= 1.0;               originalUnit *= 1;             newUnit *= 1;

    switch(unitType){
        case "mass flux":
            switch(originalUnit){
                case 145: conTo = 1.0;                      break;
                case 146: conTo = 4.8824;
            }
            switch(newUnit){
                case 145: conFrom = 1.0;                    break;
                case 146: conFrom = 1 / 4.8824;
            }
            result = (value * conTo * conFrom);
            return result;

        case "specific weight":
            switch(originalUnit){
                case 141: conTo = 1.0;                      break;
                case 142: conTo = 0.00636588;
            }
            switch(newUnit){
                case 141: conFrom = 1.0;                    break;
                case 142: conFrom = 1 / 0.00636588;
            }
            result = (value * conTo * conFrom);
            return result;

        case "kinematic viscosity":
            switch(originalUnit){
                case 130: conTo = 1.0;                      break;
                case 131: conTo = 0.000001;                 break;
                case 132: conTo = 0.09290304;               break;
                case 133: conTo = 0.00064516;               break;
                case 134: conTo = 0.000001;                 break;
                case 135: conTo = 0.0001;                   break;
                case 136: conTo = 0;
            }
            switch(newUnit){
                case 130: conFrom = 1.0;                    break;
                case 131: conFrom = 1 / 0.000001;           break;
                case 132: conFrom = 1 / 0.09290304;         break;
                case 133: conFrom = 1 / 0.00064516;         break;
                case 134: conTo = 1 / 0.000001;             break;
                case 135: conTo = 1 / 0.0001;               break;
                case 136: conTo = 0;
            }
            result = (value * conTo * conFrom);
            return result;

        case "molar mass":
            switch(originalUnit){
                case 126: conTo = 1.0;                      break;
                case 127: conTo = 1000;                     break;
                case 128: conTo = 1.0;                      break;
                case 129: conTo = 1.0;
            }
            switch(newUnit){
                case 126: conFrom = 1.0;                    break;
                case 127: conFrom = 1 / 1000;               break;
                case 128: conFrom = 1.0;                    break;
                case 129: conFrom = 1.0;
            }
            result = (value * conTo * conFrom);
            return result;

        case "kinetic energy":
            switch(originalUnit){
                case 28: conTo = 100000;                    break;
                case 29: conTo = 9.80665 * 0.45359237 / Math.pow(0.0254,2);         break;
                case 30: conTo = 1000;
            }
            switch(newUnit){
                case 28: conFrom = 1/100000;                break;
                case 29: conFrom = 1/(9.80665 * 0.45359237 / Math.pow(0.0254,2));   break;
                case 30: conFrom = 1 / 1000;
            }
            result = (value * conTo * conFrom);
            return result;

        case "weight":
            switch(originalUnit){
                case 104: conTo = 1.0;                      break;
                case 105: conTo = 0.45359237;               break;
                case 106: conTo = 1000;
            }
            switch(newUnit){
                case 104: conFrom = 1.0;                    break;
                case 105: conFrom = 1 / 0.45359237;         break;
                case 106: conFrom = 1 / 1000;
            }
            result = (value * conTo * conFrom);
            return result;

        case "velocity":
            switch(originalUnit){
                case 91: conTo = 1.0;                       break;
                case 92: conTo = 0.3048;                    break;
                case 93: conTo = 0.3048 / 60;               break;
                case 94: conTo = 1000 / (60 * 60);          break;
                case 95: conTo = 5280 * 0.3048 / (60 * 60); break;

            }
            switch(newUnit){
                case 91: conFrom = 1.0;                     break;
                case 92: conFrom = 1 / 0.3048;              break;
                case 93: conFrom = 60 / 0.3048;             break;
                case 94: conFrom = 60 * 60 / 1000;          break;
                case 95: conFrom = 60 * 60 / (5280 * 0.3048);
            }
            result = (value * conTo * conFrom);
            return result;

        case "volume":
            switch(originalUnit){
                case 96: conTo = 1.0;                                           break;
                case 97: conTo = Math.pow(0.3048,3);                            break;
                case 98: conTo = Math.pow(0.001,3);                             break;
                case 99: conTo = Math.pow(0.0254,3);                            break;
                case 100: conTo = Math.pow(0.01,3);                             break;
                case 101: conTo = 231 * Math.pow(0.0254,3);                     break;
                case 102: conTo = 42 * 231 * Math.pow(0.0254,3);                break;
                case 103: conTo = 1 / 1000;
            }
            switch(newUnit){
                case 96: conFrom = 1.0;                                         break;
                case 97: conFrom = 1 / Math.pow(0.3048,3);                      break;
                case 98: conFrom = Math.pow(1000,3);                            break;
                case 99: conFrom = 1 / Math.pow(0.0254,3);                      break;
                case 100: conFrom = Math.pow(100,3);                            break;
                case 101: conFrom = 1 / (231 * Math.pow(0.0254,3));             break;
                case 102: conFrom = 1 / (42 * 231 * Math.pow(0.0254,3));        break;
                case 103: conFrom = 1000;
            }
            result = (value * conTo * conFrom);
            return result;

        case "spring rate":
            switch(originalUnit){
                case 79: conTo = 1.0;                       break;
                case 80: conTo = (4.44822162 / 25.4);
            }
            switch(newUnit){
                case 79: conFrom = 1.0;                     break;
                case 80: conFrom = (25.4 / 4.44822162)
            }
            result = (value * conTo * conFrom);
            return result;

        case "temperature drop":
            switch(originalUnit){
                case 89: conTo = 1.0;                       break;
                case 87: conTo = 1 / 1.8;                   break;
                case 88: conTo = 1.0;                       break;
                case 90: conTo = 1 / 1.8;
            }
            switch(newUnit){
                case 89: conFrom = 1.0;                     break;
                case 87: conFrom = 1.8;                     break;
                case 88: conFrom = 1.0;                     break;
                case 90: conFrom = 1.8;
            }
            result = (value * conTo * conFrom);
            return result;

        case "power":
            switch(originalUnit){
                case 73: conTo = value;                                         break;
                case 74: conTo = value * 9.80665 * 0.45359237 * 0.3048;         break;
                case 75: conTo = value * 1000;
            }
            switch(newUnit){
                case 73: conFrom = conTo;                                       break;
                case 74: conFrom = conTo / (9.80665 * 0.45359237 * 0.3048);     break;
                case 75: conFrom = conTo / 1000;
            }
                conFrom = (conFrom);
                return conFrom;

        case "pressure drop":
            switch(originalUnit){
                case 67: conTo = 1.0;                                               break;
                case 68: conTo = 9.80665 * 0.45359237 / Math.pow(0.0254,2);         break;
                case 69: conTo = 100000;                                            break;
                case 70: conTo = 98066.5;                                           break;
                case 71: conTo = 1000;                                              break;
                case 72: conTo = 1000000;                                           break;
                case 113: conTo = 6894757.2931783;
            }
            switch(newUnit){
                case 67: conFrom = 1.0;                                             break;
                case 68: conFrom = 1 / (9.80665 * 0.45359237 / Math.pow(0.0254,2)); break;
                case 69: conFrom = 1 / 100000;                                      break;
                case 70: conFrom = 1 / 98066.5;                                     break;
                case 71: conFrom = 1 / 1000;                                        break;
                case 72: conFrom = 1 / 1000000;                                     break;
                case 113: conFrom = 1 / 6894757.2931783;
            }
            result = (value * conTo * conFrom);
            return result;

        case "liquid volume flow":
            switch(originalUnit){
                case 40: conTo = 1.0;                                               break;
                case 41: conTo = 231.0 * Math.pow(0.3048,3) * 60.0 / Math.pow(12.0,3);              break;
                case 42: conTo = 60.0 / 1000.0;                                     break;
                case 43: conTo = 42.0 * 231.0 * Math.pow(0.3048,3) / (24.0 * Math.pow(12.0,3));     break;
                case 44: conTo = 60.0 * 60.0;                                       break;
                case 45: conTo = 60.0 / Math.pow(100.0,3);                          break;
                case 117: conTo = 0.2727654;                                        break;
                case 118: conTo = 0.003785412;                                      break;
                case 119: conTo = 0.00454609;                                       break;
                case 120: conTo = 60;                                               break;
                case 121: conTo = 0.001;                                            break;
                case 172: conTo = Math.pow(0.3048,3);                               break;
                case 173: conTo = 60 * Math.pow(0.3048,3);                          break;
                case 174: conTo = 60 * 60 * Math.pow(0.3048,3);
            }
            switch(newUnit){
                case 40: conFrom = 1.0;                                             break;
                case 41: conFrom = 1 / (231 * Math.pow(0.3048,3) * 60 / Math.pow(12,3));            break;
                case 42: conFrom = 1000 / 60;                                       break;
                case 43: conFrom = 1 / (42 * 231 * Math.pow(0.3048,3) / (24 * Math.pow(12,3)));     break;
                case 44: conFrom = 1 / (60 * 60);                                   break;
                case 45: conFrom = Math.pow(100,3) / 60;                            break;
                case 117: conFrom = 1 / 0.2727654;                                  break;
                case 118: conFrom = 1 / 0.003785412;                                break;
                case 119: conFrom = 1 / 0.00454609;                                 break;
                case 120: conFrom = 1 / 60;                                         break;
                case 121: conFrom = 1 / 0.001;                                      break;
                case 172: conFrom = 1 / Math.pow(0.3048,3);                         break;
                case 173: conFrom = 1 / (60 * Math.pow(0.3048,3));                  break;
                case 174: conFrom = 1 / (60 * 60 * Math.pow(0.3048,3));
            }
            result = (value * conTo * conFrom);
            return result;

        case "mass flow":
            switch(originalUnit){
                case 46: conTo = 1.0;                       break;
                case 47: conTo = 1 / 3600;                  break;
                case 48: conTo = 0.45359237 * (1 / 3600);   break;
                case 49: conTo = 1000 / 3600;               break;
                case 50: conTo = 0.45359237 * (1 / 3.6);    break;
                case 114: conTo = 0.45359237;               break;
                case 115: conTo = 0.007559873;              break;
                case 116: conTo = 1 / 60;
            }
            switch(newUnit){
                case 46: conFrom = 1.0;                     break;
                case 47: conFrom = 3600;                    break;
                case 48: conFrom = 3600 / 0.45359237;       break;
                case 49: conFrom = 3600 / 1000;             break;
                case 50: conFrom = 3.6 / 0.45359237;        break;
                case 114: conFrom = 1 / 0.45359237;         break;
                case 115: conFrom = 1 / 0.007559873;        break;
                case 116: conFrom = 60;

            }
            result = (value * conTo * conFrom);
            return result;

        case "length":
            switch(originalUnit){
                case 31: conTo = 1.0;                       break;
                case 33: conTo = 0.001;                     break;
                case 34: conTo = 0.0254;                    break;
                case 36: conTo = 0.01;                      break;
                case 39: conTo = 1 / 1000000;
            }
            switch(newUnit){
                case 31: conFrom = 1.0;                     break;
                case 33: conFrom = 1000.0;                  break;
                case 34: conFrom = 1 / 0.0254;              break;
                case 36: conFrom = 100.0;                   break;
                case 39: conFrom = 1000000.0;
            }
            result = (value * conTo * conFrom);
            return result;

        case "distance":
            switch(originalUnit){
                case 31: conTo = 1.0;                       break;
                case 32: conTo = 0.3048;                    break;
                case 35: conTo = 3 * 0.3048;                break;
                case 37: conTo = 1000.0;                    break;
                case 38: conTo = 5280 * 0.3048;
            }
            switch(newUnit){
                case 31: conFrom = 1.0;                     break;
                case 32: conFrom = 1 / 0.3048;              break;
                case 35: conFrom = 1 / (3 * 0.3048);        break;
                case 37: conFrom = 0.001;                   break;
                case 38: conFrom = 1 / (5280 * 0.3048);
            }
            result = (value * conTo * conFrom);
            return result;

        case "gas volume flow":
            switch(originalUnit){
                case 21: conTo = 1.0;                                                                           break;
                case 22: conTo = (32 + 459.67) / (60 + 459.67);                                                 break;
                case 23: conTo = (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                            break;
                case 24: conTo = 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                       break;
                case 25: conTo = (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24);                     break;
                case 26: conTo = 1000000 * (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24);           break;
                case 27: conTo = 60 * 60;                                                                       break;
                case 122: conTo = 60 * 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                 break;
            }
            switch(newUnit){
                case 21: conFrom = 1.0;                                                                         break;
                case 22: conFrom = 1 / ((32 + 459.67) / (60 + 459.67));                                         break;
                case 23: conFrom = 1 / ((32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));                    break;
                case 24: conFrom = 1 / (60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));               break;
                case 25: conFrom = 1 / ((32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24));             break;
                case 26: conFrom = 1 / (1000000 * (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24));   break;
                case 27: conFrom = 1 / (60 * 60);                                                               break;
                case 122: conFrom = 1 / (60 * 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));         break;
            }
            result = (value * conTo * conFrom);
            return result;

        case "capacity":
            switch(originalUnit){
                case 6: conTo = 1.0;                       break;
                case 5: conTo = Math.pow((9.80664 * 0.45359237 / 100000),0.5) / (231 * Math.pow(0.0254,4) * 60);            break;
            }
            switch(newUnit){
                case 6: conFrom = 1.0;                     break;
                case 5: conFrom = 1 / (Math.pow((9.80664 * 0.45359237 / 100000),0.5) / (231 * Math.pow(0.0254,4) * 60));    break;
            }
            result = (value * conTo * conFrom);
            return result;

        case "force":
            switch(originalUnit){
                case 19: conTo = 1.0;                           break;
                case 20: conTo = 9.80665 * 0.45359237;          break;
                case 148: conTo = 0.00001;                     break;
                case 149: conTo = 9.80665;                      break;
                case 150: conTo = 1000;                         break;
                case 151: conTo = 9.80665;                      break;
                case 152: conTo = 0.278013851;
            }
            switch(newUnit){
                case 19: conFrom = 1.0;                         break;
                case 20: conFrom = 1 / (9.80665 * 0.45359237);  break
                case 148: conFrom = 1 / 0.00001;               break;
                case 149: conFrom = 1 / 9.80665;                break;
                case 150: conFrom = 1 / 1000;                   break;
                case 151: conFrom = 1 / 9.80665;                break;
                case 152: conFrom = 1 / 0.278013851;
            }
            result = (value * conTo * conFrom);
            return result;

        case "enthalpy":
            switch(originalUnit){
                case 14: conTo = 1.0;                       break;
                case 15: conTo = 2.326;                     break;
                case 16: conTo = 4.1868;                    break;
                case 147: conTo = 1 / 1000;
            }
            switch(newUnit){
                case 14: conFrom = 1.0;                     break;
                case 15: conFrom = 1 / 2.326;               break;
                case 16: conFrom = 1 / 4.1868;              break;
                case 147: conFrom = 1000;
            }
            result = (value * conTo * conFrom);
            return result;

        case "entropy":
            switch(originalUnit){
                case 17: conTo = 1.0;                       break;
                case 18: conTo = 1 / 0.23885;
            }
            switch(newUnit){
                case 17: conFrom = 1.0;                     break;
                case 18: conFrom = 0.23885;
            }
            result = (value * conTo * conFrom);
            return result;

        case "dynamic viscosity":
            switch(originalUnit){
                case 10: conTo = 1.0;                                                           break;
                case 11: conTo = 1000 * 0.45359237 / (0.3048 * 60 * 60);                        break;
                case 12: conTo = 1000 * 9.80665 * 0.45359237 / Math.pow(0.3048,2);              break;
                case 13: conTo = 1000 * 0.45359237 / 0.3048;                                    break;
                case 137: conTo = 1000;                                                         break;
                case 138: conTo = 1.0;                                                          break;
                case 139: conTo = 100;                                                          break;
                case 140: conTo = 9806.65 / 3600;
            }
            switch(newUnit){
                case 10: conFrom = 1.0;                                                         break;
                case 11: conFrom = 1 / (1000 * 0.45359237 / (0.3048 * 60 * 60));                break;
                case 12: conFrom = 1 / (1000 * 9.80665 * 0.45359237 / Math.pow(0.3048,2));      break;
                case 13: conFrom = 1 / (1000 * 0.45359237 / 0.3048);                            break;
                case 137: conFrom = 1 / 1000;                                                   break;
                case 138: conFrom = 1.0;                                                        break;
                case 139: conFrom = 1 / 100;                                                    break;
                case 140: conFrom = 1 / (9806.65 / 3600);
            }
            result = (value * conTo * conFrom);
            return result;

        case "specific volume":
            switch(originalUnit){
                case 76: conTo = 1.0;                                       break;
                case 77: conTo = 1.0 / (0.45359237 / Math.pow(0.3048,3));   break;
                case 78: conTo = 1.0 / 1000.0;                              break;
                case 143: conTo = 0.06242796 / Math.pow(12,3);              break;
                case 144: conTo = 0.06242796 / Math.pow(12,3) / 16;
            }
            switch(newUnit){
                case 76: conFrom = 1.0;                                     break;
                case 77: conFrom = 0.45359237 / Math.pow(0.3048,3);         break;
                case 78: conFrom = 1000.0;                                  break;
                case 143: conFrom = Math.pow(12,3) / 0.06242796;            break;
                case 144: conFrom = 16 * Math.pow(12,3) / 0.06242796;
            }
            result = (value * conTo * conFrom);
            return result;

        case "density":
            switch(originalUnit){
                case 7: conTo = 1.0;                                        break;
                case 8: conTo = 0.45359237 / Math.pow(0.3048,3);            break;
                case 9: conTo = 1000.0;                                     break;
                case 123: conTo = 1.0;                                      break;
                case 124: conTo = 27679.904710191;                          break;
                case 125: conTo = 1729.994044387;
            }
            switch(newUnit){
                case 7: conFrom = 1.0;                                      break;
                case 8: conFrom = 1.0 / (0.45359237 / Math.pow(0.3048,3));  break;
                case 9: conFrom = 0.001;                                    break;
                case 123: conFrom = 1.0;                                    break;
                case 124: conFrom = 1 / 27679.904710191;                    break;
                case 125: conFrom = 1 / 1729.994044387;
            }
            result = (value * conTo * conFrom);
            return result;

        case "area":
            switch(originalUnit){
                case 0: conTo = 1.0;                            break;
                case 1: conTo = Math.pow(0.3048,2);             break;
                case 2: conTo = 1.0 / Math.pow(1000.0,2);       break;
                case 3: conTo = Math.pow(0.0254,2);             break;
                case 4: conTo = 1.0 / Math.pow(100.0,2);
            }
            switch(newUnit){
                case 0: conFrom = 1.0;                          break;
                case 1: conFrom = 1.0 / Math.pow(0.3048,2);     break;
                case 2: conFrom = Math.pow(1000.0,2);           break;
                case 3: conFrom = 1.0 / Math.pow(0.0254,2);     break;
                case 4: conFrom = Math.pow(100.0,2);
            }
            result = (value * conTo * conFrom);
            return result;

        case "pressure":
            switch(originalUnit){
                case 51: conTo = value * 100000;                                                    break;
                case 52: conTo = value * 100000 + 101325;                                           break;
                case 53: conTo = value * 9.80665 * 0.45359237 / Math.pow(0.0254,2);                 break;
                case 54: conTo = value * 9.80665 * 0.45359237 / (Math.pow(0.0254,2)) + 101325;      break;
                case 55: conTo = value * 1000;                                                      break;
                case 56: conTo = value * 1000 + 101325;                                             break;
                case 57: conTo = value * 1000000;                                                   break;
                case 58: conTo = value * 1000000 + 101325;                                          break;
                case 59: conTo = value;                                                             break;
                case 60: conTo = value + 101325;                                                    break;
                case 61: conTo = value * 98066.5;                                                   break;
                case 62: conTo = value * 98066.5 + 101325;                                          break;
                case 153: conTo = value * 101325;                                                   break;
                case 154: conTo = value * 101325 + 101325;                                          break;
                case 155: conTo = value * 998.278282 * 0.3048 * 9.80665;                            break;
                case 156: conTo = value * 998.278282 * 0.3048 * 9.80665 + 101325;                   break;
                case 157: conTo = value * 998.278282 * 0.3048 * 9.80665 / 12;                       break;
                case 158: conTo = value * 998.278282 * 0.3048 * 9.80665 / 12 + 101325;              break;
                case 159: conTo = value * 13.5950889 * 0.254 * 980.665;                             break;
                case 160: conTo = value * 13.5950889 * 0.254 * 980.66 + 101325;                     break;
                case 167: conTo = value * 133.322;                                                  break;
                case 168: conTo = value * 133.322 + 101325;                                         break;
                case 165: conTo = value * 133.322;                                                  break;
                case 166: conTo = value * 133.322 + 101325;                                         break;
                case 112: conTo = value * 6894757.2931783;                                          break;
                case 161: conTo = value * 6894757.2931783 + 101325;
            }
            switch(newUnit){
                case 51: conFrom = conTo / 100000;                                                  break;
                case 52: conFrom = (conTo - 101325) / 100000;                                       break;
                case 53: conFrom = conTo / (9.80665 * 0.45359237 / Math.pow(0.0254,2));             break;
                case 54: conFrom = (conTo - 101325) / (9.80665 * 0.45359237 / Math.pow(0.0254,2));  break;
                case 55: conFrom = conTo / 1000;                                                    break;
                case 56: conFrom = (conTo - 101325) / 1000;                                         break;
                case 57: conFrom = conTo / 1000000;                                                 break;
                case 58: conFrom = (conTo - 101325) / 1000000;                                      break;
                case 59: conFrom = conTo;                                                           break;
                case 60: conFrom = conTo - 101325;                                                  break;
                case 61: conFrom = conTo / 98066.5;                                                 break;
                case 62: conFrom = (conTo - 101325) / 98066.5;                                      break;
                case 153: conFrom = conTo / 101325;                                                 break;
                case 154: conFrom = (conTo - 101325) / 101325;                                      break;
                case 155: conFrom = conTo / (998.278282 * 0.3048 * 9.80665);                        break;
                case 156: conFrom = (conTo - 101325) / (998.278282 * 0.3048 * 9.80665);             break;
                case 157: conFrom = conTo / (998.278282 * 0.3048 * 9.80665 / 12);                   break;
                case 158: conFrom = (conTo - 101325) / (998.278282 * 0.3048 * 9.80665 / 12);        break;
                case 159: conFrom = conTo / (13.5950889 * 0.254 * 980.665);                         break;
                case 160: conFrom = (conTo - 101325) / (13.5950889 * 0.254 * 980.665);              break;
                case 167: conFrom = conTo * 0.007500617;                                            break;
                case 168: conFrom = (conTo - 101325) * 0.007500617;                                 break;
                case 165: conFrom = conTo * 0.007500617;                                            break;
                case 166: conFrom = (conTo - 101325) * 0.007500617;                                 break;
                case 112: conFrom = conTo * 1 / 6894757.2931783;                                    break;
                case 161: conFrom = (conTo - 101325) * 1 / 6894757.2931783;
            }
            conFrom = (conFrom);
            return conFrom;

        case "temperature":
            switch(originalUnit){
                case 85: conTo = value;                             break;
                case 84: conTo = (value - 32) / 1.8 + 273.15;       break;
                case 83: conTo = value + 273.15;                    break;
                case 86: conTo = value / 1.8;
            }
            switch(newUnit){
                case 85: conFrom = conTo;                           break;
                case 84: conFrom = 1.8 * (conTo - 273.15) + 32;     break;
                case 83: conFrom = conTo - 273.15;                  break;
                case 86: conFrom = conTo * 1.8;                     break;
            }
            conFrom = (conFrom);
            return conFrom;

        case "specific heat capacity":
            switch(originalUnit){
                case 107: conTo = value;                break;
                case 108: conTo = value / 0.23884;
            }
            switch(newUnit){
                case 107: conFrom = conTo;              break;
                case 108: conFrom = 0.23884 * conTo;
            }
            conFrom = (conFrom);
            return conFrom;
    }
}

//==================================================================================================================================================================================