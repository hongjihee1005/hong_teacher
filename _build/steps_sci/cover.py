"""첫 화면 차시 카드의 그림(묶음 KEY → 묶음 이름표 → 차시마다 img/<IMG>/ 안의 파일 이름). 'n:'은 밤하늘 바탕, 'w:'는 흰 바탕, '_s'·'cv_'는 칸을 가득 채움"""
COVER = {
 'sky': {'s1': ['n:moon7.5', 'n:saturn', 'n:jupiter', 'n:sun', 'cv_s1-5'], 's2': ['cv_s2-1', 'cv_s2-2', 'cv_s2-3', 'cv_s2-4', 'cv_s2-5'], 's3': ['cv_s3-1', 'cv_s3-2', 'cv_s3-3', 'cv_s3-4']},
 'force': {'f1': ['cart1_i', 'seesaw_i', 'w:cvb_f1-3', 'melon_i', 'rampS_i'], 'f2': ['bus_i', 'turtle_i', 'train_i', 'plane_i', 'zone_s']},
 'light': {'l1': ['drum_i', 'glock_i', 'uke_i', 'speaker_i'], 'l2': ['light_s', 'lake_s', 'straw1_i', 'lvx_i']},
 'bio': {'b1': ['bfly_i', 'bean4_i'], 'b2': ['pond_s', 'hawk_i'], 'b3': ['bbone_i', 'bdig_i', 'bcir_i', 'bkid_i'], 'b4': ['onion1_i', 'flower_i']},
 'land': {'d1': ['rup_s', 'rdn_s', 'vol_s', 'granite_i'], 'd2': ['cliff_s', 'congl_i', 'clamf_i', 'dinof_i'], 'd3': ['rainy_s', 'dew_s', 'sunny_s', 'shore_s']},
 'matter': {'m1': ['cupw_i', 'stone_i', 'juice_i', 'balloon_i'], 'm2': ['icec_i', 'tb1_i', 'laundry_i', 'bo1_i', 'cw1_i'], 'm3': ['sball_i', 'hotair_i', 'sy0_i']},
 'solution': {'s1': ['js_i', 'ssc0_i', 'sugar_i', 'thi_i'], 's2': ['siev_i', 'oil0_i', 'filt_i'], 's3': ['bcab_i', 'litbr_i', 'eshac_i', 'wg_i']},
 'elec': {'e1': ['clipb_i', 'mpole_i', 'ringf_i', 'comp_i'], 'e2': ['c1on_i', 'c1cut_i', 'hold2_i', 'em1b_i', 'em2_i', 'plgout_i']},
 'heat': {'h1': ['thp_i', 'canh_i', 'panf_i', 'potw_i', 'flask_i'], 'h2': ['cndl_i', 'plm1_i', 'cob1_i', 'extg_i']}}
COVER['econ'] = {'e1': ['wal_i', 'sho2_i', 'bread_i', 'pota_i'], 'e2': ['marketq_i', 'fac_i', 'hhat_i', 'blnc_i'], 'e3': ['city_s', 'bins_i', 'harbor_s', 'cshi_i']}
COVER['demo'] = {'d1': ['clsr_s', 'tally_i', 'townm_s', 'alley_s'], 'd2': ['bbox_i', 'booth_i', 'natl_i', 'govb_i', 'cort_i', 'blnc_i'], 'd3': ['studi_s', 'phoq_i']}
COVER['wild'] = {'w1': ['rabbit_i', 'mole_i', 'sea_s', 'camel_i'], 'w2': ['lfma_i', 'dand_i', 'wpond_s', 'cact_i']}
