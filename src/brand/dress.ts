/** Geometry of the signora's dress, shared by the page and the picture visitors can share. */

/** Inside of her dress, following the line work of the original logo. */
export const DRESS =
   'M1080 668C965 728 778 845 753 985C745 1058 788 1100 820 1112C862 1130 902 1122 932 1118L948 1152C1044 1160 1102 1112 1136 1062C1192 958 1170 780 1080 668Z';
/** Folds that fall from the waist. */
export const FOLDS = ['M1074 690C1000 800 860 880 800 1150', 'M1082 690C1090 840 1060 960 985 1170', 'M1090 700C1150 820 1150 940 1095 1150'];
/** One layer of melting gelato. Its dripping edge sits around y = 0. */
export const LAYER =
   'M690 -1100H1230V-14C1204 -14 1208 30 1182 30C1156 30 1162 -10 1134 -10C1104 -10 1114 62 1084 62C1054 62 1064 -6 1034 -6C1006 -6 1014 34 988 34C962 34 970 -12 940 -12C908 -12 920 54 890 54C860 54 870 -8 842 -8C816 -8 822 26 798 26C774 26 780 -14 754 -14C728 -14 732 20 690 20Z';
/** Where each poured layer ends, for 1 to 4 flavours (the first one fills the whole dress). */
export const CUTS: Record<number, number[]> = { 0: [], 1: [1400], 2: [1400, 945], 3: [1400, 985, 860], 4: [1400, 1005, 905, 810] };
export const MAX_FLAVORS = 4;
