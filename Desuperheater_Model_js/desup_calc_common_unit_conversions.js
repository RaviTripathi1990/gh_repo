//------last update: 2026-12-15 by Ravi Tripathi
//------function unitindex() renamed as function unitIndex()
//==================================================================================================================================================================================
//------unitindex function notes--------
//------This function does not retun index for unit types - 'kinetic energy' and 'temperature drop'

function unitIndex(unit_name){
    var index = 0;

    switch(unit_name){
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

function unitconvert(unit_type,value,orig_unit,new_unit){
    var conto = 0.0;            var confrom = 0.0;          var result = 0;
    value *= 1.0;               orig_unit *= 1;             new_unit *= 1;

    switch(unit_type){
        case "mass flux":
            switch(orig_unit){
                case 145: conto = 1.0;                      break;
                case 146: conto = 4.8824;
            }
            switch(new_unit){
                case 145: confrom = 1.0;                    break;
                case 146: confrom = 1 / 4.8824;
            }
            result = (value * conto * confrom);
            return result;

        case "specific weight":
            switch(orig_unit){
                case 141: conto = 1.0;                      break;
                case 142: conto = 0.00636588;
            }
            switch(new_unit){
                case 141: confrom = 1.0;                    break;
                case 142: confrom = 1 / 0.00636588;
            }
            result = (value * conto * confrom);
            return result;

        case "kinematic viscosity":
            switch(orig_unit){
                case 130: conto = 1.0;                      break;
                case 131: conto = 0.000001;                 break;
                case 132: conto = 0.09290304;               break;
                case 133: conto = 0.00064516;               break;
                case 134: conto = 0.000001;                 break;
                case 135: conto = 0.0001;                   break;
                case 136: conto = 0;
            }
            switch(new_unit){
                case 130: confrom = 1.0;                    break;
                case 131: confrom = 1 / 0.000001;           break;
                case 132: confrom = 1 / 0.09290304;         break;
                case 133: confrom = 1 / 0.00064516;         break;
                case 134: conto = 1 / 0.000001;             break;
                case 135: conto = 1 / 0.0001;               break;
                case 136: conto = 0;
            }
            result = (value * conto * confrom);
            return result;

        case "molar mass":
            switch(orig_unit){
                case 126: conto = 1.0;                      break;
                case 127: conto = 1000;                     break;
                case 128: conto = 1.0;                      break;
                case 129: conto = 1.0;
            }
            switch(new_unit){
                case 126: confrom = 1.0;                    break;
                case 127: confrom = 1 / 1000;               break;
                case 128: confrom = 1.0;                    break;
                case 129: confrom = 1.0;
            }
            result = (value * conto * confrom);
            return result;

        case "kinetic energy":
            switch(orig_unit){
                case 28: conto = 100000;                    break;
                case 29: conto = 9.80665 * 0.45359237 / Math.pow(0.0254,2);         break;
                case 30: conto = 1000;
            }
            switch(new_unit){
                case 28: confrom = 1/100000;                break;
                case 29: confrom = 1/(9.80665 * 0.45359237 / Math.pow(0.0254,2));   break;
                case 30: confrom = 1 / 1000;
            }
            result = (value * conto * confrom);
            return result;

        case "weight":
            switch(orig_unit){
                case 104: conto = 1.0;                      break;
                case 105: conto = 0.45359237;               break;
                case 106: conto = 1000;
            }
            switch(new_unit){
                case 104: confrom = 1.0;                    break;
                case 105: confrom = 1 / 0.45359237;         break;
                case 106: confrom = 1 / 1000;
            }
            result = (value * conto * confrom);
            return result;

        case "velocity":
            switch(orig_unit){
                case 91: conto = 1.0;                       break;
                case 92: conto = 0.3048;                    break;
                case 93: conto = 0.3048 / 60;               break;
                case 94: conto = 1000 / (60 * 60);          break;
                case 95: conto = 5280 * 0.3048 / (60 * 60); break;

            }
            switch(new_unit){
                case 91: confrom = 1.0;                     break;
                case 92: confrom = 1 / 0.3048;              break;
                case 93: confrom = 60 / 0.3048;             break;
                case 94: confrom = 60 * 60 / 1000;          break;
                case 95: confrom = 60 * 60 / (5280 * 0.3048);
            }
            result = (value * conto * confrom);
            return result;

        case "volume":
            switch(orig_unit){
                case 96: conto = 1.0;                                           break;
                case 97: conto = Math.pow(0.3048,3);                            break;
                case 98: conto = Math.pow(0.001,3);                             break;
                case 99: conto = Math.pow(0.0254,3);                            break;
                case 100: conto = Math.pow(0.01,3);                             break;
                case 101: conto = 231 * Math.pow(0.0254,3);                     break;
                case 102: conto = 42 * 231 * Math.pow(0.0254,3);                break;
                case 103: conto = 1 / 1000;
            }
            switch(new_unit){
                case 96: confrom = 1.0;                                         break;
                case 97: confrom = 1 / Math.pow(0.3048,3);                      break;
                case 98: confrom = Math.pow(1000,3);                            break;
                case 99: confrom = 1 / Math.pow(0.0254,3);                      break;
                case 100: confrom = Math.pow(100,3);                            break;
                case 101: confrom = 1 / (231 * Math.pow(0.0254,3));             break;
                case 102: confrom = 1 / (42 * 231 * Math.pow(0.0254,3));        break;
                case 103: confrom = 1000;
            }
            result = (value * conto * confrom);
            return result;

        case "spring rate":
            switch(orig_unit){
                case 79: conto = 1.0;                       break;
                case 80: conto = (4.44822162 / 25.4);
            }
            switch(new_unit){
                case 79: confrom = 1.0;                     break;
                case 80: confrom = (25.4 / 4.44822162)
            }
            result = (value * conto * confrom);
            return result;

        case "temperature drop":
            switch(orig_unit){
                case 89: conto = 1.0;                       break;
                case 87: conto = 1 / 1.8;                   break;
                case 88: conto = 1.0;                       break;
                case 90: conto = 1 / 1.8;
            }
            switch(new_unit){
                case 89: confrom = 1.0;                     break;
                case 87: confrom = 1.8;                     break;
                case 88: confrom = 1.0;                     break;
                case 90: confrom = 1.8;
            }
            result = (value * conto * confrom);
            return result;

        case "power":
            switch(orig_unit){
                case 73: conto = value;                                         break;
                case 74: conto = value * 9.80665 * 0.45359237 * 0.3048;         break;
                case 75: conto = value * 1000;
            }
            switch(new_unit){
                case 73: confrom = conto;                                       break;
                case 74: confrom = conto / (9.80665 * 0.45359237 * 0.3048);     break;
                case 75: confrom = conto / 1000;
            }
            confrom = (confrom);
            return confrom;

        case "pressure drop":
            switch(orig_unit){
                case 67: conto = 1.0;                                               break;
                case 68: conto = 9.80665 * 0.45359237 / Math.pow(0.0254,2);         break;
                case 69: conto = 100000;                                            break;
                case 70: conto = 98066.5;                                           break;
                case 71: conto = 1000;                                              break;
                case 72: conto = 1000000;                                           break;
                case 113: conto = 6894757.2931783;
            }
            switch(new_unit){
                case 67: confrom = 1.0;                                             break;
                case 68: confrom = 1 / (9.80665 * 0.45359237 / Math.pow(0.0254,2)); break;
                case 69: confrom = 1 / 100000;                                      break;
                case 70: confrom = 1 / 98066.5;                                     break;
                case 71: confrom = 1 / 1000;                                        break;
                case 72: confrom = 1 / 1000000;                                     break;
                case 113: confrom = 1 / 6894757.2931783;
            }
            result = (value * conto * confrom);
            return result;

        case "liquid volume flow":
            switch(orig_unit){
                case 40: conto = 1.0;                                               break;
                case 41: conto = 231.0 * Math.pow(0.3048,3) * 60.0 / Math.pow(12.0,3);              break;
                case 42: conto = 60.0 / 1000.0;                                     break;
                case 43: conto = 42.0 * 231.0 * Math.pow(0.3048,3) / (24.0 * Math.pow(12.0,3));     break;
                case 44: conto = 60.0 * 60.0;                                       break;
                case 45: conto = 60.0 / Math.pow(100.0,3);                          break;
                case 117: conto = 0.2727654;                                        break;
                case 118: conto = 0.003785412;                                      break;
                case 119: conto = 0.00454609;                                       break;
                case 120: conto = 60;                                               break;
                case 121: conto = 0.001;                                            break;
                case 172: conto = Math.pow(0.3048,3);                               break;
                case 173: conto = 60 * Math.pow(0.3048,3);                          break;
                case 174: conto = 60 * 60 * Math.pow(0.3048,3);
            }
            switch(new_unit){
                case 40: confrom = 1.0;                                             break;
                case 41: confrom = 1 / (231 * Math.pow(0.3048,3) * 60 / Math.pow(12,3));            break;
                case 42: confrom = 1000 / 60;                                       break;
                case 43: confrom = 1 / (42 * 231 * Math.pow(0.3048,3) / (24 * Math.pow(12,3)));     break;
                case 44: confrom = 1 / (60 * 60);                                   break;
                case 45: confrom = Math.pow(100,3) / 60;                            break;
                case 117: confrom = 1 / 0.2727654;                                  break;
                case 118: confrom = 1 / 0.003785412;                                break;
                case 119: confrom = 1 / 0.00454609;                                 break;
                case 120: confrom = 1 / 60;                                         break;
                case 121: confrom = 1 / 0.001;                                      break;
                case 172: confrom = 1 / Math.pow(0.3048,3);                         break;
                case 173: confrom = 1 / (60 * Math.pow(0.3048,3));                  break;
                case 174: confrom = 1 / (60 * 60 * Math.pow(0.3048,3));
            }
            result = (value * conto * confrom);
            return result;

        case "mass flow":
            switch(orig_unit){
                case 46: conto = 1.0;                       break;
                case 47: conto = 1 / 3600;                  break;
                case 48: conto = 0.45359237 * (1 / 3600);   break;
                case 49: conto = 1000 / 3600;               break;
                case 50: conto = 0.45359237 * (1 / 3.6);    break;
                case 114: conto = 0.45359237;               break;
                case 115: conto = 0.007559873;              break;
                case 116: conto = 1 / 60;
            }
            switch(new_unit){
                case 46: confrom = 1.0;                     break;
                case 47: confrom = 3600;                    break;
                case 48: confrom = 3600 / 0.45359237;       break;
                case 49: confrom = 3600 / 1000;             break;
                case 50: confrom = 3.6 / 0.45359237;        break;
                case 114: confrom = 1 / 0.45359237;         break;
                case 115: confrom = 1 / 0.007559873;        break;
                case 116: confrom = 60;

            }
            result = (value * conto * confrom);
            return result;

        case "length":
            switch(orig_unit){
                case 31: conto = 1.0;                       break;
                case 33: conto = 0.001;                     break;
                case 34: conto = 0.0254;                    break;
                case 36: conto = 0.01;                      break;
                case 39: conto = 1 / 1000000;
            }
            switch(new_unit){
                case 31: confrom = 1.0;                     break;
                case 33: confrom = 1000.0;                  break;
                case 34: confrom = 1 / 0.0254;              break;
                case 36: confrom = 100.0;                   break;
                case 39: confrom = 1000000.0;
            }
            result = (value * conto * confrom);
            return result;

        case "distance":
            switch(orig_unit){
                case 31: conto = 1.0;                       break;
                case 32: conto = 0.3048;                    break;
                case 35: conto = 3 * 0.3048;                break;
                case 37: conto = 1000.0;                    break;
                case 38: conto = 5280 * 0.3048;
            }
            switch(new_unit){
                case 31: confrom = 1.0;                     break;
                case 32: confrom = 1 / 0.3048;              break;
                case 35: confrom = 1 / (3 * 0.3048);        break;
                case 37: confrom = 0.001;                   break;
                case 38: confrom = 1 / (5280 * 0.3048);
            }
            result = (value * conto * confrom);
            return result;

        case "gas volume flow":
            switch(orig_unit){
                case 21: conto = 1.0;                                                                           break;
                case 22: conto = (32 + 459.67) / (60 + 459.67);                                                 break;
                case 23: conto = (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                            break;
                case 24: conto = 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                       break;
                case 25: conto = (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24);                     break;
                case 26: conto = 1000000 * (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24);           break;
                case 27: conto = 60 * 60;                                                                       break;
                case 122: conto = 60 * 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67);                 break;
            }
            switch(new_unit){
                case 21: confrom = 1.0;                                                                         break;
                case 22: confrom = 1 / ((32 + 459.67) / (60 + 459.67));                                         break;
                case 23: confrom = 1 / ((32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));                    break;
                case 24: confrom = 1 / (60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));               break;
                case 25: confrom = 1 / ((32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24));             break;
                case 26: confrom = 1 / (1000000 * (32 + 459.67) * Math.pow(0.3048,3) / ((60 + 459.67) * 24));   break;
                case 27: confrom = 1 / (60 * 60);                                                               break;
                case 122: confrom = 1 / (60 * 60 * (32 + 459.67) * Math.pow(0.3048,3) / (60 + 459.67));         break;
            }
            result = (value * conto * confrom);
            return result;

        case "capacity":
            switch(orig_unit){
                case 6: conto = 1.0;                       break;
                case 5: conto = Math.pow((9.80664 * 0.45359237 / 100000),0.5) / (231 * Math.pow(0.0254,4) * 60);            break;
            }
            switch(new_unit){
                case 6: confrom = 1.0;                     break;
                case 5: confrom = 1 / (Math.pow((9.80664 * 0.45359237 / 100000),0.5) / (231 * Math.pow(0.0254,4) * 60));    break;
            }
            result = (value * conto * confrom);
            return result;

        case "force":
            switch(orig_unit){
                case 19: conto = 1.0;                           break;
                case 20: conto = 9.80665 * 0.45359237;          break;
                case 148: conto = 0.00001;                     break;
                case 149: conto = 9.80665;                      break;
                case 150: conto = 1000;                         break;
                case 151: conto = 9.80665;                      break;
                case 152: conto = 0.278013851;
            }
            switch(new_unit){
                case 19: confrom = 1.0;                         break;
                case 20: confrom = 1 / (9.80665 * 0.45359237);  break
                case 148: confrom = 1 / 0.00001;               break;
                case 149: confrom = 1 / 9.80665;                break;
                case 150: confrom = 1 / 1000;                   break;
                case 151: confrom = 1 / 9.80665;                break;
                case 152: confrom = 1 / 0.278013851;
            }
            result = (value * conto * confrom);
            return result;

        case "enthalpy":
            switch(orig_unit){
                case 14: conto = 1.0;                       break;
                case 15: conto = 2.326;                     break;
                case 16: conto = 4.1868;                    break;
                case 147: conto = 1 / 1000;
            }
            switch(new_unit){
                case 14: confrom = 1.0;                     break;
                case 15: confrom = 1 / 2.326;               break;
                case 16: confrom = 1 / 4.1868;              break;
                case 147: confrom = 1000;
            }
            result = (value * conto * confrom);
            return result;

        case "entropy":
            switch(orig_unit){
                case 17: conto = 1.0;                       break;
                case 18: conto = 1 / 0.23885;
            }
            switch(new_unit){
                case 17: confrom = 1.0;                     break;
                case 18: confrom = 0.23885;
            }
            result = (value * conto * confrom);
            return result;

        case "dynamic viscosity":
            switch(orig_unit){
                case 10: conto = 1.0;                                                           break;
                case 11: conto = 1000 * 0.45359237 / (0.3048 * 60 * 60);                        break;
                case 12: conto = 1000 * 9.80665 * 0.45359237 / Math.pow(0.3048,2);              break;
                case 13: conto = 1000 * 0.45359237 / 0.3048;                                    break;
                case 137: conto = 1000;                                                         break;
                case 138: conto = 1.0;                                                          break;
                case 139: conto = 100;                                                          break;
                case 140: conto = 9806.65 / 3600;
            }
            switch(new_unit){
                case 10: confrom = 1.0;                                                         break;
                case 11: confrom = 1 / (1000 * 0.45359237 / (0.3048 * 60 * 60));                break;
                case 12: confrom = 1 / (1000 * 9.80665 * 0.45359237 / Math.pow(0.3048,2));      break;
                case 13: confrom = 1 / (1000 * 0.45359237 / 0.3048);                            break;
                case 137: confrom = 1 / 1000;                                                   break;
                case 138: confrom = 1.0;                                                        break;
                case 139: confrom = 1 / 100;                                                    break;
                case 140: confrom = 1 / (9806.65 / 3600);
            }
            result = (value * conto * confrom);
            return result;

        case "specific volume":
            switch(orig_unit){
                case 76: conto = 1.0;                                       break;
                case 77: conto = 1.0 / (0.45359237 / Math.pow(0.3048,3));   break;
                case 78: conto = 1.0 / 1000.0;                              break;
                case 143: conto = 0.06242796 / Math.pow(12,3);              break;
                case 144: conto = 0.06242796 / Math.pow(12,3) / 16;
            }
            switch(new_unit){
                case 76: confrom = 1.0;                                     break;
                case 77: confrom = 0.45359237 / Math.pow(0.3048,3);         break;
                case 78: confrom = 1000.0;                                  break;
                case 143: confrom = Math.pow(12,3) / 0.06242796;            break;
                case 144: confrom = 16 * Math.pow(12,3) / 0.06242796;
            }
            result = (value * conto * confrom);
            return result;

        case "density":
            switch(orig_unit){
                case 7: conto = 1.0;                                        break;
                case 8: conto = 0.45359237 / Math.pow(0.3048,3);            break;
                case 9: conto = 1000.0;                                     break;
                case 123: conto = 1.0;                                      break;
                case 124: conto = 27679.904710191;                          break;
                case 125: conto = 1729.994044387;
            }
            switch(new_unit){
                case 7: confrom = 1.0;                                      break;
                case 8: confrom = 1.0 / (0.45359237 / Math.pow(0.3048,3));  break;
                case 9: confrom = 0.001;                                    break;
                case 123: confrom = 1.0;                                    break;
                case 124: confrom = 1 / 27679.904710191;                    break;
                case 125: confrom = 1 / 1729.994044387;
            }
            result = (value * conto * confrom);
            return result;

        case "area":
            switch(orig_unit){
                case 0: conto = 1.0;                            break;
                case 1: conto = Math.pow(0.3048,2);             break;
                case 2: conto = 1.0 / Math.pow(1000.0,2);       break;
                case 3: conto = Math.pow(0.0254,2);             break;
                case 4: conto = 1.0 / Math.pow(100.0,2);
            }
            switch(new_unit){
                case 0: confrom = 1.0;                          break;
                case 1: confrom = 1.0 / Math.pow(0.3048,2);     break;
                case 2: confrom = Math.pow(1000.0,2);           break;
                case 3: confrom = 1.0 / Math.pow(0.0254,2);     break;
                case 4: confrom = Math.pow(100.0,2);
            }
            result = (value * conto * confrom);
            return result;

        case "pressure":
            switch(orig_unit){
                case 51: conto = value * 100000;                                                    break;
                case 52: conto = value * 100000 + 101325;                                           break;
                case 53: conto = value * 9.80665 * 0.45359237 / Math.pow(0.0254,2);                 break;
                case 54: conto = value * 9.80665 * 0.45359237 / (Math.pow(0.0254,2)) + 101325;      break;
                case 55: conto = value * 1000;                                                      break;
                case 56: conto = value * 1000 + 101325;                                             break;
                case 57: conto = value * 1000000;                                                   break;
                case 58: conto = value * 1000000 + 101325;                                          break;
                case 59: conto = value;                                                             break;
                case 60: conto = value + 101325;                                                    break;
                case 61: conto = value * 98066.5;                                                   break;
                case 62: conto = value * 98066.5 + 101325;                                          break;
                case 153: conto = value * 101325;                                                   break;
                case 154: conto = value * 101325 + 101325;                                          break;
                case 155: conto = value * 998.278282 * 0.3048 * 9.80665;                            break;
                case 156: conto = value * 998.278282 * 0.3048 * 9.80665 + 101325;                   break;
                case 157: conto = value * 998.278282 * 0.3048 * 9.80665 / 12;                       break;
                case 158: conto = value * 998.278282 * 0.3048 * 9.80665 / 12 + 101325;              break;
                case 159: conto = value * 13.5950889 * 0.254 * 980.665;                             break;
                case 160: conto = value * 13.5950889 * 0.254 * 980.66 + 101325;                     break;
                case 167: conto = value * 133.322;                                                  break;
                case 168: conto = value * 133.322 + 101325;                                         break;
                case 165: conto = value * 133.322;                                                  break;
                case 166: conto = value * 133.322 + 101325;                                         break;
                case 112: conto = value * 6894757.2931783;                                          break;
                case 161: conto = value * 6894757.2931783 + 101325;
            }
            switch(new_unit){
                case 51: confrom = conto / 100000;                                                  break;
                case 52: confrom = (conto - 101325) / 100000;                                       break;
                case 53: confrom = conto / (9.80665 * 0.45359237 / Math.pow(0.0254,2));             break;
                case 54: confrom = (conto - 101325) / (9.80665 * 0.45359237 / Math.pow(0.0254,2));  break;
                case 55: confrom = conto / 1000;                                                    break;
                case 56: confrom = (conto - 101325) / 1000;                                         break;
                case 57: confrom = conto / 1000000;                                                 break;
                case 58: confrom = (conto - 101325) / 1000000;                                      break;
                case 59: confrom = conto;                                                           break;
                case 60: confrom = conto - 101325;                                                  break;
                case 61: confrom = conto / 98066.5;                                                 break;
                case 62: confrom = (conto - 101325) / 98066.5;                                      break;
                case 153: confrom = conto / 101325;                                                 break;
                case 154: confrom = (conto - 101325) / 101325;                                      break;
                case 155: confrom = conto / (998.278282 * 0.3048 * 9.80665);                        break;
                case 156: confrom = (conto - 101325) / (998.278282 * 0.3048 * 9.80665);             break;
                case 157: confrom = conto / (998.278282 * 0.3048 * 9.80665 / 12);                   break;
                case 158: confrom = (conto - 101325) / (998.278282 * 0.3048 * 9.80665 / 12);        break;
                case 159: confrom = conto / (13.5950889 * 0.254 * 980.665);                         break;
                case 160: confrom = (conto - 101325) / (13.5950889 * 0.254 * 980.665);              break;
                case 167: confrom = conto * 0.007500617;                                            break;
                case 168: confrom = (conto - 101325) * 0.007500617;                                 break;
                case 165: confrom = conto * 0.007500617;                                            break;
                case 166: confrom = (conto - 101325) * 0.007500617;                                 break;
                case 112: confrom = conto * 1 / 6894757.2931783;                                    break;
                case 161: confrom = (conto - 101325) * 1 / 6894757.2931783;
            }
            confrom = (confrom);
            return confrom;

        case "temperature":
            switch(orig_unit){
                case 85: conto = value;                             break;
                case 84: conto = (value - 32) / 1.8 + 273.15;       break;
                case 83: conto = value + 273.15;                    break;
                case 86: conto = value / 1.8;
            }
            switch(new_unit){
                case 85: confrom = conto;                           break;
                case 84: confrom = 1.8 * (conto - 273.15) + 32;     break;
                case 83: confrom = conto - 273.15;                  break;
                case 86: confrom = conto * 1.8;                     break;
            }
            confrom = (confrom);
            return confrom;

        case "specific heat capacity":
            switch(orig_unit){
                case 107: conto = value;                break;
                case 108: conto = value / 0.23884;
            }
            switch(new_unit){
                case 107: confrom = conto;              break;
                case 108: confrom = 0.23884 * conto;
            }
            confrom = (confrom);
            return confrom;
    }
}

//==================================================================================================================================================================================