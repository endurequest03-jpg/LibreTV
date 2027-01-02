/**
 * BJ 切片数据：主播名单来自 kkakd.com 韩舞归档（ID / 中文名 / 平台 / 日期档）。
 * 切片全部站内内嵌播放，来源 youtube / soop 官网 VOD（B站切片因打码已全部移除），
 * 页面不留任何外站跳转链接。avatar 为主播本人真人照片（kkakd 主播封面等），
 * 空字符串时页面用首字母占位。tags 可覆盖默认标签 ['BJ', 主播名, 平台]，
 * 更新方法：改 BJ_STREAMERS 数组后重新部署。
 */

export interface BjClip {
  source: 'youtube' | 'soop' | 'odysee';
  /** youtube=视频ID，soop=VOD数字ID，odysee=名称/claimId */
  vid: string;
  title: string;
}

export interface BjStreamer {
  id: string;
  name: string;
  platform: 'SOOP' | 'PandaTV' | 'Twitch' | '合集' | '斗鱼' | '虎牙';
  archives: number;
  avatar: string;
  clips: BjClip[];
  dates: string[];
  /** 覆盖默认标签；不填则为 ['BJ', name, platform] */
  tags?: string[];
}

export const BJ_STREAMERS: BjStreamer[] = [
  {
    "id": "bks1004",
    "name": "巴卡斯",
    "platform": "SOOP",
    "archives": 15,
    "clips": [
      {
        "source": "youtube",
        "vid": "9WeR-GuCf0E",
        "title": "#帕卡 #bks1004 手动摇乳抖胸@@bigboobs1192"
      },
      {
        "source": "youtube",
        "vid": "YEzNUPGxvTY",
        "title": "바카스♥ bks1004 Afreecatv sexygirl sexydance 韩国热舞"
      },
      {
        "source": "youtube",
        "vid": "ycGEsSsRp40",
        "title": "[BJ KR] @bks1004 2 Phut Hon Sexy Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "xAr9GCDa2IA",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "Rb5ONuJiS80",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "D7D-yllYfxE",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "geM_8c5RZBA",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "LnpK-5S1gKc",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "GfBb3O2DyDI",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "YySX7-mcOX0",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "6fbhwD4VkmQ",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "osGfj06Z0_k",
        "title": "KBJ  | Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV  PandaTV | sexy bj dance 韩国女主播 | 抖音 tictok 网易CC"
      },
      {
        "source": "youtube",
        "vid": "w_yodLx6r50",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "ghvwj2YQyZk",
        "title": "KBJ  | Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV  PandaTV | sexy bj dance 韩国女主播 | 抖音 tic"
      },
      {
        "source": "youtube",
        "vid": "AubjOiPFhAk",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "O7_OrZNDJZY",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "UOuge8CKqGs",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "pAVviimEkas",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "C1YyFWRg6nU",
        "title": "바카스(bks1004) 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "oCrAhctKCO4",
        "title": "바카스(bks1004) 261208 dance"
      },
      {
        "source": "youtube",
        "vid": "loZxfpRdNHA",
        "title": "【KBJ】바카스♡bks1004 #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "ge_eAfBwt74",
        "title": "【KBJ】　바카스♡bks1004 Dance Medley × costume #pandalive   #korean   #dance   #pandaclass  #jcrew"
      },
      {
        "source": "youtube",
        "vid": "jCYTs7ppeNg",
        "title": "bks1004 259887424 바카스♥ 20240324200451 1 12 大摆锤"
      },
      {
        "source": "youtube",
        "vid": "_XB0QQb-020",
        "title": "bks1004 259887424 바카스♥ 20240324200451 1 0 大摆锤"
      },
      {
        "source": "youtube",
        "vid": "GJ076f0WW8c",
        "title": "bks1004 20260911"
      },
      {
        "source": "youtube",
        "vid": "FiRh1sAjZPk",
        "title": "#KR #bks1004 #Afreeca  短舞 Q弹 #黄豆芽"
      },
      {
        "source": "youtube",
        "vid": "zKS5190yuVE",
        "title": "KBJ Korean BJ #soop #bks1004 #帕卡 #2026 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "Fhjqvilw8Cs",
        "title": "bks1004 20260904 P3"
      },
      {
        "source": "youtube",
        "vid": "QR4K0mEBgPI",
        "title": "BJ ( bks1004 ) - Daisuki  X  pocket locket  [ 4K ]"
      },
      {
        "source": "youtube",
        "vid": "oHclF0sTqD4",
        "title": "Korean BJ bks1004"
      },
      {
        "source": "youtube",
        "vid": "yiMdXc3pK4w",
        "title": "BJ ( bks1004 ) - WAP  (feat. Megan Thee Stallion)  [ 4K ]"
      },
      {
        "source": "youtube",
        "vid": "RAm6ijGiG9M",
        "title": "bks1004 02 06 2024  22 38 4 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "5OotsUEV9es",
        "title": "黄豆芽 바카스 bks1004 20240527 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "EMV_11irVxQ",
        "title": "黄豆芽 바카스 bks1004 20251108 11 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "mCiHg8_NMNU",
        "title": "bks1004 20260902"
      },
      {
        "source": "youtube",
        "vid": "YvFL-RJaSbc",
        "title": "bks1004 20260908 P3"
      },
      {
        "source": "youtube",
        "vid": "qo86tvWdk4Q",
        "title": "AfreecaTv 巴卡斯 #bks1004 2024 01 29 01 性感诱惑舞蹈"
      },
      {
        "source": "youtube",
        "vid": "Tr2Xjm4WOfI",
        "title": "【KBJ】 bks1004  바카스♥ 20240512   BGM：Give Me L.S.D  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "uT2Ewmcg61A",
        "title": "bks1004 01 27 2024  23 13 4+ 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "hRtGVnx4WM8",
        "title": "BJ ( bks1004 ) - RAIDER (Original Mix)  摩托摇  [ 4K portrait  ]"
      },
      {
        "source": "youtube",
        "vid": "co4C2SKiUr4",
        "title": "bks1004 20260904 P1"
      },
      {
        "source": "youtube",
        "vid": "gMc1pHeWCCo",
        "title": "bks1004 02 03 2024  22 16 8 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "xOgzuGkfJhE",
        "title": "黄豆芽 바카스 bks1004 20240328 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "5ShZozoDhpM",
        "title": "바카스♥ bks1004 2026 11 27 20 03 45"
      },
      {
        "source": "youtube",
        "vid": "kfGjDbwbS90",
        "title": "bj巴卡斯"
      },
      {
        "source": "youtube",
        "vid": "ouIU5sdRQ3Y",
        "title": "bks1004 20260903"
      },
      {
        "source": "youtube",
        "vid": "uY1s-W8C-Bk",
        "title": "Bks1004"
      },
      {
        "source": "youtube",
        "vid": "fJM4LEvw7Ow",
        "title": "黄豆芽 바카스 bks1004 20240418 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "VBGqSvFZcyE",
        "title": "바카스♥ bks1004 2026 12 01 19 32 54"
      },
      {
        "source": "youtube",
        "vid": "nsdbbpXFgYg",
        "title": "黄豆芽 바카스 bks1004 20251016 07 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "fg0FpfoaGFA",
        "title": "bks1004 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "60lRFQXwoV8",
        "title": "bks1004 04 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "WkScJ0VzrXE",
        "title": "黄豆芽 바카스 bks1004 20240706 大擺錘"
      },
      {
        "source": "youtube",
        "vid": "1YgL-7pZK18",
        "title": "bks1004 20260820"
      },
      {
        "source": "youtube",
        "vid": "4qHx6uv7m_o",
        "title": "bks1004 20260819"
      },
      {
        "source": "youtube",
        "vid": "e4b_dLzu3OA",
        "title": "黄豆芽 바카스 bks1004 20240322 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "BQOuzkjr8lk",
        "title": "bks1004 20260908 P2"
      },
      {
        "source": "youtube",
        "vid": "ZA42TDb-cJc",
        "title": "黄豆芽 바카스 bks1004 20240614 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "beUu9x21mMc",
        "title": "Korean BJ 바카스 bks1004 2024 01 14 7"
      },
      {
        "source": "youtube",
        "vid": "c0IBsRES95M",
        "title": "bks1004 20260827"
      },
      {
        "source": "youtube",
        "vid": "soTAYzz3R4E",
        "title": "bks1004 02 02 2024  20 20 3+ 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "_ib7DTi4_C8",
        "title": "bks1004 20260909"
      },
      {
        "source": "youtube",
        "vid": "_33a8JB64_A",
        "title": "bks1004 20260907"
      },
      {
        "source": "youtube",
        "vid": "aB9xE6L_ExQ",
        "title": "韩国主播 #bks1004  诱惑骚舞💋完整福利已更新电报群💋"
      },
      {
        "source": "youtube",
        "vid": "EDAebctqpSU",
        "title": "bks1004 20260309 2"
      },
      {
        "source": "youtube",
        "vid": "q8ayoECcnn4",
        "title": "bks1004 20260309 1"
      },
      {
        "source": "youtube",
        "vid": "bGILHGPjwyE",
        "title": "bks1004"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-14",
      "2026-12-11",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-07",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/edd693743f88ec37665802af.jpg"
  },
  {
    "id": "20000song",
    "name": "百万颂",
    "platform": "SOOP",
    "archives": 13,
    "clips": [
      {
        "source": "youtube",
        "vid": "PBqn1LcOteo",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈 20000song"
      },
      {
        "source": "youtube",
        "vid": "HfuRuZlSuf8",
        "title": "백만송(20000song) dance"
      },
      {
        "source": "youtube",
        "vid": "SvAUPDLD3nI",
        "title": "Dance Cut 20000song   2026 04 09"
      },
      {
        "source": "youtube",
        "vid": "foZJwqHSYBI",
        "title": "1 Million Songs 20000song 20261122 dance02"
      },
      {
        "source": "youtube",
        "vid": "p-e27y3dElQ",
        "title": "Dance Cut 20000song   2026 05 27"
      },
      {
        "source": "youtube",
        "vid": "w8h_KWdsgVY",
        "title": "korean dance 20000song백만송♥"
      },
      {
        "source": "youtube",
        "vid": "HZyIFArLxw4",
        "title": "20000song 20260915"
      },
      {
        "source": "youtube",
        "vid": "ID4jLw87dSg",
        "title": "KBJ 20000song"
      },
      {
        "source": "youtube",
        "vid": "geMRB1dVeLc",
        "title": "20000song 20261001"
      },
      {
        "source": "youtube",
        "vid": "_LZWrtCpkcg",
        "title": "Www.20000song.com"
      },
      {
        "source": "youtube",
        "vid": "phLBDmkS5DM",
        "title": "2023 08 29 22 00 22   20000song    Korean BJ Video   SKBJ"
      },
      {
        "source": "youtube",
        "vid": "T2TKXJoZQnw",
        "title": "Dj shivam sunaya KONCH 9455729795 zip 20000song ki zip fast dens"
      },
      {
        "source": "youtube",
        "vid": "6LNVn822YD8",
        "title": "KBJ 20000song"
      },
      {
        "source": "youtube",
        "vid": "ocSo-2KqNJk",
        "title": "2023 09 24 00 02 56   20000song   BJ 이만송   SKBJ"
      },
      {
        "source": "youtube",
        "vid": "7n-oxXF2GNI",
        "title": "20000song 20260929"
      },
      {
        "source": "youtube",
        "vid": "4irKcIjsytk",
        "title": "20000song 20260921"
      },
      {
        "source": "youtube",
        "vid": "gnPfHNY_bdE",
        "title": "20000song EDM"
      },
      {
        "source": "youtube",
        "vid": "JiGQM-TWYkc",
        "title": "20000song  2026 08 25"
      },
      {
        "source": "youtube",
        "vid": "qB8ll9cVYmU",
        "title": "20000song   2026 06 28"
      },
      {
        "source": "youtube",
        "vid": "RSwEb47_feo",
        "title": "20000song 20260911"
      },
      {
        "source": "youtube",
        "vid": "s8MwWpa-k8g",
        "title": "20000song 20260922"
      },
      {
        "source": "youtube",
        "vid": "uyQcAxxTDzg",
        "title": "20000song 20260905"
      },
      {
        "source": "youtube",
        "vid": "w8beHJN59f4",
        "title": "20000song  20260527 yoga  workout"
      },
      {
        "source": "youtube",
        "vid": "TSBgAUe3mq8",
        "title": "20000song 20260902"
      },
      {
        "source": "youtube",
        "vid": "-cin4K1GPgE",
        "title": "20000song 20261004"
      },
      {
        "source": "youtube",
        "vid": "xC6KbcRk7Z0",
        "title": "20000song 20260829"
      },
      {
        "source": "youtube",
        "vid": "6Tu4yyexlwM",
        "title": "2023 07 31 22 00 31   20000song   BJ 이만송   SKBJ A"
      },
      {
        "source": "youtube",
        "vid": "5KzSjy2tky4",
        "title": "20000song 20260903"
      },
      {
        "source": "youtube",
        "vid": "F8LL1sZkd_E",
        "title": "KBJ 20000song"
      },
      {
        "source": "youtube",
        "vid": "EKRXN426CHc",
        "title": "KBJ Korean BJ #soop #20000song #李曼颂 2026.05.04"
      },
      {
        "source": "youtube",
        "vid": "TvIbpuLG78k",
        "title": "【백만송☆20000song】SEE SEA - HYOLYN / 3つの衣装で魅せる究極のK-POPダンス"
      },
      {
        "source": "youtube",
        "vid": "2PyocDji6Rk",
        "title": "【色狗嗅韓妞】KBJ｜溢出感太犯規！20000song 鏡頭近距離鎖定，布料極限挑戰！鏡頭張力全面拉滿差點失控！ #SOOPTV #KBJ #sooplive #BJ #soop "
      },
      {
        "source": "youtube",
        "vid": "j_JEagAsZXU",
        "title": "【色狗嗅韓妞】KBJ｜這鏡頭太犯規！20000song 火辣高腰丹寧短褲配吊帶登場，血槽瞬間清空！每一個轉身都讓人倒抽一口氣！ #SOOPTV #KBJ #sooplive #BJ"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-18",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-11",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/e2b14979677325876b29ff61.webp"
  },
  {
    "id": "dbstmf3497",
    "name": "徐允瑟",
    "platform": "SOOP",
    "archives": 13,
    "clips": [
      {
        "source": "youtube",
        "vid": "RoN7xKjf8PI",
        "title": "BJ서윤슬@ (dbstmf3497) - Sexy Twerking Dance 트워킹 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "T7ieM1UkmU0",
        "title": "BJ서윤슬@ (dbstmf3497) - Sexy Dance E:ku 이쿠욧"
      },
      {
        "source": "youtube",
        "vid": "kvQbOqbjxbc",
        "title": "dbstmf3497"
      },
      {
        "source": "youtube",
        "vid": "xgq8EgVbkto",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "9usifi3j-cY",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "GyrCKyZobc0",
        "title": "dbstmf3497"
      },
      {
        "source": "youtube",
        "vid": "Jhji8mDl42s",
        "title": "【Seoyunseul♡-dbstmf3497】The Charm of Korea👀"
      },
      {
        "source": "youtube",
        "vid": "ubBXv0wHTQo",
        "title": "KBJ BEST - dbstmf3497 Dance"
      },
      {
        "source": "youtube",
        "vid": "RfCXqSPM_uE",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "QOOuUXO8ac8",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "LRoNRuxGQAc",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "JKvHRt7UswQ",
        "title": "KBJ Seoyunseul dbstmf3497 Female Streamer Highlight"
      },
      {
        "source": "youtube",
        "vid": "YWMI4VJMuvw",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "gzKk--kdu2k",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "Z4Z4j3aVxKc",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight 1"
      },
      {
        "source": "youtube",
        "vid": "gf-DtbYQeSs",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "76JRi9SZly8",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "cktvt0f4g2Y",
        "title": "KBJ 서윤슬 dbstmf3497 여캠 Highlight"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-16",
      "2026-12-15",
      "2026-12-13",
      "2026-12-12",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/68860229b0979964a4e10786.jpg"
  },
  {
    "id": "m0m099",
    "name": "世妍",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "youtube",
        "vid": "ldv8aHQF0LU",
        "title": "熱舞 뜨거운춤 KBJ Korean BJ #soop #afreeca #tv #dance #fyp #pandatv #m0m099"
      },
      {
        "source": "youtube",
        "vid": "8jDIytaRPOc",
        "title": "M0M099"
      },
      {
        "source": "youtube",
        "vid": "4TdyneVmxIo",
        "title": "果汁世妍的顔值逆襲之路｜Jellyya"
      },
      {
        "source": "youtube",
        "vid": "st3-08cm8V4",
        "title": "曾2年內「抖內果汁世妍16億」！ 最近金額變少就慘遭封鎖粉絲心碎哭了｜小娛樂"
      },
      {
        "source": "youtube",
        "vid": "DydgZZro21M",
        "title": "闵熙珍 方时赫 JYP 果汁世妍万圣节舞蹈 aespa《Next Level》 방시혁 민희진 jyp Juice Seyeon Halloween"
      },
      {
        "source": "youtube",
        "vid": "FrDaltZjE-k",
        "title": "【抖音 - 世妍 - 合集EP7】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "YtnxbYVtDo0",
        "title": "【抖音 - 世妍 - 合集EP8】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "2rcgDfFfUUM",
        "title": "【抖音 - 世妍 - 合集EP5】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "MgnbkcDW5PE",
        "title": "【抖音 - 世妍 - 合集EP4】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "okmAcfQDJfM",
        "title": "【抖音 - 世妍 - 合集EP6】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "mfkLh5necFw",
        "title": "【抖音 - 世妍 - 合集EP9】追气质奶茶店小姐姐 - 世妍 #抖音小姐姐  #抖音合集 #抖音搞笑 #抖音短视频"
      },
      {
        "source": "youtube",
        "vid": "UW4ngS_qxUM",
        "title": "m0m099   2026 12 18"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-18",
      "2026-12-12",
      "2026-12-11",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/396861d30a683cd0b35dbb04.jpg"
  },
  {
    "id": "mj0128",
    "name": "白河",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "youtube",
        "vid": "JRREysYpciU",
        "title": "SOOP 백하 mj0128 dance"
      },
      {
        "source": "youtube",
        "vid": "eXUvhLbL7PI",
        "title": "KBJ 백하 mj0128 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "bww1FZJg-zY",
        "title": "Is That Look Part of the Choreography? | 4K Dance | mj0128"
      },
      {
        "source": "youtube",
        "vid": "ikjd4ds6tDQ",
        "title": "BJ 백하 mj0128 167242323"
      },
      {
        "source": "youtube",
        "vid": "r7zDi1TRTKg",
        "title": "漫游北京潮白河，体会繁华中的静谧舒逸。"
      },
      {
        "source": "youtube",
        "vid": "nOrx5C6u7Z4",
        "title": "沈佳高铁沈阳至白河段开通运营 北京至长白山最快约4个半小时"
      },
      {
        "source": "youtube",
        "vid": "TRNIC2TyFig",
        "title": "白河景點-萬里長城文化主題館(我在萬里長城想著您)-跟著阿桃阿嬤去七淘(旅遊篇)∣旅遊∣美食∣生活∣#阿萍阿裕玩樂誌#台南旅遊 #台南景點 #萬里長城"
      },
      {
        "source": "youtube",
        "vid": "C8h-gMgCZ3g",
        "title": "北京白河攀岩 Beijing Baihe Rock Climbing"
      },
      {
        "source": "youtube",
        "vid": "Gs1fdQS3RQU",
        "title": "北京周边自驾游——白河湾大峡谷"
      },
      {
        "source": "youtube",
        "vid": "8jE-wWLAXd4",
        "title": "北京白河湾，35人团建170元管吃管住三顿饭，露营趟水钓鱼团建！"
      },
      {
        "source": "youtube",
        "vid": "7K76IlWBIFs",
        "title": "BJ mj0128-Kokain"
      },
      {
        "source": "youtube",
        "vid": "FnV_NXuXpf4",
        "title": "Korean BJ smj0128 - 2026-1-29.SPBJTV  [1080P]"
      },
      {
        "source": "youtube",
        "vid": "TEYIJKaQMAg",
        "title": "MasterClimbing播客 EP001｜北京白河：中国 Slab 圣地・岩与酒的故乡 | 白河为什么值得每个攀岩人来一次？"
      },
      {
        "source": "youtube",
        "vid": "D2P8RBk5T5c",
        "title": "#白河 #bj"
      },
      {
        "source": "youtube",
        "vid": "YInNjXzXJns",
        "title": "BJ 白河"
      },
      {
        "source": "youtube",
        "vid": "JQreK4C0RuI",
        "title": "印象白河踏冰·北京"
      },
      {
        "source": "youtube",
        "vid": "7glhN3dLK1E",
        "title": "4K 中国 北京 白河 流水声 冥想  白噪音，睡眠，放松，治疗，专注，学习，正念，助眠，入睡，减压，"
      },
      {
        "source": "youtube",
        "vid": "wpaDQ6d_joM",
        "title": "大厂潮白河｜一扇窗，望见北京 潮白河一线河景大平层，落地窗直面运河CBD、中国尊。落日、大河、城景尽收眼底，养老自住，视野心境双开阔。严选好房，售前美化、整装代卖。 #大厂潮白河 #河景大平层 #环京"
      },
      {
        "source": "youtube",
        "vid": "iigatoZo1zs",
        "title": "北京昌平潮白河公园"
      },
      {
        "source": "youtube",
        "vid": "qTz50sCAyMs",
        "title": "大美北京丨冬日的北京顺义潮白河，美不胜收，别有一番风韵！"
      },
      {
        "source": "youtube",
        "vid": "Z2ngOszywtM",
        "title": "中国北京密云捧河湾白河，村落，三人行，原视频未剪辑"
      },
      {
        "source": "youtube",
        "vid": "dKgaS1GK0yI",
        "title": "#三立獨家 白河牛肉湯換招牌! 同名多年揭\"非老店連鎖\" 輝旺更名\"旺輝\"意外掀出彼此不為人知關係｜記者 薛仁宏 謝文彥 朱怡蓉｜【LIVE大現場】20230922｜三立新聞台"
      },
      {
        "source": "youtube",
        "vid": "CznLVh2SxAs",
        "title": "4K，中国北京  白河  流水，冥想，助眠，10小时，。"
      },
      {
        "source": "youtube",
        "vid": "1lN1clnQAMw",
        "title": "北京延庆 白河堡水库"
      },
      {
        "source": "youtube",
        "vid": "8aB5E5uYePQ",
        "title": "台灣美食。白河。北京烙餅。排隊美食。年初二我排了一小時。20250129。#台灣美食 #taiwan #streetfood #food"
      },
      {
        "source": "youtube",
        "vid": "TC7fY92Cg9s",
        "title": "北京顺义潮白河大桥突发火情致部分桥体受损 已双向交通管制"
      },
      {
        "source": "youtube",
        "vid": "VS0n3KBIYwI",
        "title": "太美了！北京昌赤路山花夹道，白河堡苍鹭齐飞"
      },
      {
        "source": "youtube",
        "vid": "GQe1sC1vecA",
        "title": "北京潮白河风光"
      },
      {
        "source": "youtube",
        "vid": "3fdeNIxLD1U",
        "title": "赵凯在北京白河(飞跃疯人院)"
      },
      {
        "source": "youtube",
        "vid": "Jdi9jWN-DNM",
        "title": "悦野来春游，白河湾试驾北京越野BJ60"
      },
      {
        "source": "youtube",
        "vid": "8iRVDY8YUng",
        "title": "开阿维塔11，露营38℃的北京怀柔白河湾，做过冰的炸酱面，熬古法的酸梅汤"
      },
      {
        "source": "youtube",
        "vid": "ZxinNv3KfWs",
        "title": "北京零下10度，燕郊潮白河结冰了吗？大冬天拉老婆晨练就是拉仇恨"
      },
      {
        "source": "youtube",
        "vid": "vCFrmla3FgI",
        "title": "北京末日洪水来袭！严重大暴雨！下游城区危急！潮白河持续泄洪下游胆战心惊！密云水库力挽狂澜！亲临密云潮白河一线探访。密云水库|北京洪水|灾区|救灾|抢险救灾|万分火急|失业潮|未来坍塌|商业凋零"
      },
      {
        "source": "youtube",
        "vid": "DS3w4IVdBc4",
        "title": "悦野来春游，白河湾试驾北京越野BJ60"
      },
      {
        "source": "youtube",
        "vid": "yzF_S36Frb4",
        "title": "北京夫妻开车50公里怀柔白河湾住民宿，170元管吃管住，太值了！"
      },
      {
        "source": "youtube",
        "vid": "WKP9A67yADg",
        "title": "北京密云 望京台上看白河峡谷"
      },
      {
        "source": "youtube",
        "vid": "8LWDMMA5jNE",
        "title": "不在新北萬里的萬里長城，白河萬里長城｜不一樣的風景 EP23"
      },
      {
        "source": "youtube",
        "vid": "8F1z3D05IRI",
        "title": "白河蓮花季如何從沒落走向重生？白河市場爆吃台南美食｜白河美食｜台南景點｜機車旅行一日遊｜環島旅遊日記【江江哥愛七淘】"
      },
      {
        "source": "youtube",
        "vid": "jn-ZnMJudKY",
        "title": "疑火災損結構　北京潮白河大橋崩塌無人傷亡｜52華視國際特區｜20250424"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-17",
      "2026-12-15",
      "2026-12-14",
      "2026-12-13",
      "2026-12-10",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/fa7a9669614815524fd3dcdb.jpg"
  },
  {
    "id": "dleh0824",
    "name": "塔妮",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "8YoZ34oCCQs",
        "title": "🔥    塔妮  流行舞蹈、青春、活力、韵律#热舞#hotdance#绅士"
      },
      {
        "source": "youtube",
        "vid": "oT4BqbCYo1g",
        "title": "韩国 主播 kbj dance 热舞 黑丝（bj dleh0824 )"
      },
      {
        "source": "youtube",
        "vid": "2eb9yZCughM",
        "title": "dleh0824 妩媚身材,热舞, sooplive bj"
      },
      {
        "source": "youtube",
        "vid": "gZJfxPbN6yQ",
        "title": "韩国 主播 kbj dance 热舞 黑丝 （bj dleh0824 )"
      },
      {
        "source": "youtube",
        "vid": "LeOq_z-txrg",
        "title": "塔妮 黑丝 热舞"
      },
      {
        "source": "youtube",
        "vid": "XwplTaMbO1E",
        "title": "韩国 主播 kbj dance 热舞 黑丝（bj dleh0824 )"
      },
      {
        "source": "youtube",
        "vid": "NE8KYsEKuF4",
        "title": "타니(dleh0824) 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "3zG8PONUPHA",
        "title": "SOOP dleh0824 1"
      },
      {
        "source": "youtube",
        "vid": "Iamke67xDyY",
        "title": "SOOP dleh0824 2"
      },
      {
        "source": "youtube",
        "vid": "ekNZNDNvz3U",
        "title": "2020小羊愛妮-卡洛塔妮洗手舞"
      },
      {
        "source": "youtube",
        "vid": "n1UBf1T32Yw",
        "title": "「艾爾登法環｜本體」塔妮絲支線—最新版本（鱗片套裝、熔岩球、克雷普的小瓶子、黑鍵木樁、蛇骨刀、霍斯勞花瓣鞭、霍斯勞套裝、掠奪浮雕墜飾、大蛇狩獵矛、拉卡德的大盧恩"
      },
      {
        "source": "youtube",
        "vid": "GKiJ9IZ7kAM",
        "title": "dleh0824 2024/03/05"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-14",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-08",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/1b15da8db60dbbe144499af6.jpg"
  },
  {
    "id": "golaniyule0",
    "name": "狗兰",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "3Ig-M6Cych0",
        "title": "golaniyule0's Love Me Cat-Ear Hat Reaction #KoreanLivestream #StreamHighlight #StreamerReaction"
      },
      {
        "source": "youtube",
        "vid": "uARRXwN_owI",
        "title": "【golaniyule0】狗兰空中瑜伽"
      },
      {
        "source": "youtube",
        "vid": "eL7vfpPLTp4",
        "title": "Chzzk: 고라니율님 (golaniyule0) chun li Cosplay 💥 \"ZeroTwo Dance\" Highlights"
      },
      {
        "source": "youtube",
        "vid": "bXsog98GUV8",
        "title": "Chzzk 고라니율님 (golaniyule0) Dance Highlights! 💥 \"Do It - Party Train\" Performance"
      },
      {
        "source": "youtube",
        "vid": "ot9ntttH3MM",
        "title": "Twitch 고라니율 (golaniyule0) 🔥 Dances to \"Fast Cars & Superstars\" 💃🚀"
      },
      {
        "source": "youtube",
        "vid": "HySJ8dymaYc",
        "title": "【golaniyule0/混剪】提莫来了~｜TEEMIX（Teemo）｜韩国 kpop｜Twitch｜性感热舞 Korean BJ｜고라니율｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "ivJisvz9bk8",
        "title": "golaniyule0’s Blue Swimsuit Pose | Livestream Dance Moment #LivestreamHighlight #DanceMoment"
      },
      {
        "source": "youtube",
        "vid": "StFBGvdmACo",
        "title": "golaniyule0 2026 12 10"
      },
      {
        "source": "youtube",
        "vid": "Tv-AY6nA-sM",
        "title": "BJ 고라니율(golaniyule0)"
      },
      {
        "source": "youtube",
        "vid": "oCsKH1YAERw",
        "title": "BJ 고라니율 golaniyule0 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "puc5uw_O7v0",
        "title": "golaniyule0   2026 12 19"
      },
      {
        "source": "youtube",
        "vid": "vl0q48K3LxE",
        "title": "ダンス 崇韓 golaniyule0様 Teemo Dance"
      },
      {
        "source": "youtube",
        "vid": "xWmz1RTbTOQ",
        "title": "kbj golaniyule0 2026 11 04 2"
      },
      {
        "source": "youtube",
        "vid": "G3eZplK860Y",
        "title": "BJ 고라니율 golaniyule0 - Bemax - Ahegao [4K ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "gOXmYnd9Xaw",
        "title": "BJ 고라니율 golaniyule0 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "jr2AljYCc-I",
        "title": "golaniyule0 2026 12 05"
      },
      {
        "source": "youtube",
        "vid": "WkpaMuFI9dk",
        "title": "golaniyule0 2026 12 11"
      },
      {
        "source": "youtube",
        "vid": "YuPk3nakOeQ",
        "title": "Bow Chi Bow dance by golaniyule0 shake butt"
      },
      {
        "source": "youtube",
        "vid": "TxbXh3mwNRc",
        "title": "狗兰 고라니율 golaniyule0 260504"
      },
      {
        "source": "youtube",
        "vid": "wrSLKAYdoGw",
        "title": "Twitch streamer BJ 고라니율 Golaniyule0 DANCE reaction - LSD"
      },
      {
        "source": "youtube",
        "vid": "ISa5kjuAq1E",
        "title": "Twitch streamer BJ 고라니율 Golaniyule0 DANCE reaction  - BAD challenge"
      },
      {
        "source": "youtube",
        "vid": "m3AjSSHFCUU",
        "title": "Twitch streamer BJ 고라니율 Golaniyule0 DANCE reaction - Atomic Bomb"
      },
      {
        "source": "youtube",
        "vid": "2iuDGXTFDs0",
        "title": "Twitch streamer BJ 고라니율 Golaniyule0 DANCE reaction - Motto Hayaku"
      },
      {
        "source": "youtube",
        "vid": "pzKBDGZ3L-4",
        "title": "Twitch streamer BJ 고라니율 Golaniyule0 DANCE reaction - Holy Moly, Catch Catch, Kitty Kat"
      },
      {
        "source": "youtube",
        "vid": "Vt33q3P8OE8",
        "title": "great bounce 💕  BJ 고라니율 ❤ golaniyule0    Ahegao BeMax"
      },
      {
        "source": "youtube",
        "vid": "DGYgFS5JaMo",
        "title": "golaniyule0 live new"
      },
      {
        "source": "youtube",
        "vid": "noxDyrf4qxw",
        "title": "golaniyule0 live new"
      },
      {
        "source": "youtube",
        "vid": "-GgHOwfZKi0",
        "title": "고라니율 (golaniyule0) Drops Stunning “Do It” Dance | SOOP Clip Highlights"
      },
      {
        "source": "youtube",
        "vid": "3kCViDwwJSw",
        "title": "고라니율 (golaniyule0) Dances “E:ku - Dance To The Rhythm” Like a PRO | SOOP Clip"
      },
      {
        "source": "youtube",
        "vid": "xBRC8CEzmj8",
        "title": "Cute & Energetic Dance | 고라니율 (golaniyule0) ✨ “Gambare Gambare Senpai” | SOOP Highlights"
      },
      {
        "source": "youtube",
        "vid": "7EtDn7I7D2k",
        "title": "✨ Korean Streamer Highlights: 고라니율 (golaniyule0) Dance Medley | SOOP"
      },
      {
        "source": "youtube",
        "vid": "TFbGvs1lEwM",
        "title": "SOOP Highlight: golaniyule0 (고라니율) - '오빠달려 붕붕' Dance Cover | Korean Streamer"
      },
      {
        "source": "youtube",
        "vid": "8BYgA0qxc1o",
        "title": "SOOP Highlights: 고라니율 (golaniyule0) Stuns with “Miniskirt” - Korean Dance"
      },
      {
        "source": "youtube",
        "vid": "f-p4_2N0SAs",
        "title": "💖 SOOP Highlights! 고라니율님 (golaniyule0) Shines in \"Fast Cars & Superstars\" Dance 🚗✨"
      },
      {
        "source": "youtube",
        "vid": "Ht5aQgt0g-M",
        "title": "SOOP stream Highlights 고라니율님 (golaniyule0) 💖 \"Joke's On You\""
      },
      {
        "source": "youtube",
        "vid": "_cVGX_oMKf8",
        "title": "KBJ 고라니율 golaniyule0 여캠 Highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "uiaZQ_P2T9E",
        "title": "KBJ 고라니율 golaniyule0 여캠 Highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "a7F1KXjIzyg",
        "title": "golaniyule0 - 跳舞剪輯 黑金繡花洋裝 (2025/10/05)"
      },
      {
        "source": "youtube",
        "vid": "n_ms2U_8gQs",
        "title": "KBJ 고라니율 golaniyule0 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "G5llFEqf05I",
        "title": "고라니율(golaniyule0) 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "pBz5X3yNBFA",
        "title": "golaniyule0 고라니율  Trouble Is a Friend Remix 고라니율   Twitch"
      },
      {
        "source": "youtube",
        "vid": "1ZYpQx6bB5A",
        "title": "golaniyule0 Part 1"
      },
      {
        "source": "youtube",
        "vid": "f_brI-D1ec0",
        "title": "golaniyule0 2026 12 07"
      },
      {
        "source": "youtube",
        "vid": "cFjbyg5Drwk",
        "title": "BJ 고라니율(golaniyule0) 🩷"
      },
      {
        "source": "youtube",
        "vid": "f31z0DV-Ce0",
        "title": "고라니율 golaniyule0 2025-11-14"
      },
      {
        "source": "youtube",
        "vid": "wOzCyuAAA5g",
        "title": "golaniyule0’s Half-Face Close-Up Moment #KoreanLivestream #KoreanStreamer #LivestreamHighlight"
      },
      {
        "source": "youtube",
        "vid": "h5ccEEOfRwc",
        "title": "고라니율 golaniyule0 Do It Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "PDIzRbM1Osc",
        "title": "golaniyule0 Part 2"
      },
      {
        "source": "youtube",
        "vid": "zMlnVK77clM",
        "title": "golaniyule0 Blue Top, Yellow Skirt Dance Moment #golaniyule0 #KoreanLivestream #DanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "-YD92vRrK0A",
        "title": "kbj golaniyule0 2026 11 04 6"
      },
      {
        "source": "youtube",
        "vid": "bFNTrh8zbw4",
        "title": "golaniyule0 Part 3"
      },
      {
        "source": "youtube",
        "vid": "7JAYKyAH0TI",
        "title": "KBJ 고라니율 golaniyule0 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "F-OdpRkcz-U",
        "title": "ダンス 崇韓 golaniyule0様 Party Train"
      },
      {
        "source": "youtube",
        "vid": "POeNFk0GSBA",
        "title": "golaniyule0 2025.11.08"
      },
      {
        "source": "youtube",
        "vid": "xtKQzCfqNA8",
        "title": "kbj golaniyule0 2026 11 02 2"
      },
      {
        "source": "youtube",
        "vid": "0V8OKFurGS4",
        "title": "BJ 고라니율 golaniyule0 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "3RP1wAY76P0",
        "title": "KBJ 고라니율 golaniyule0 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "sjIZ4zkvZKE",
        "title": "Dance Pro-Korean golaniyule0 LSD"
      },
      {
        "source": "youtube",
        "vid": "gCa3r5Ld2qU",
        "title": "#고라니율 #golaniyule0 APT"
      },
      {
        "source": "youtube",
        "vid": "yDYUig1FG5k",
        "title": "golaniyule0 Red Paneled Studio Dance Korean #golaniyule0 #KoreanStreamHighlight #LiveDanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "edFwELTNeKM",
        "title": "golaniyule0 Pink-Lit Studio Dance Moment | Korean #golaniyule0 #KoreanLivestream #DanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "erBabp0ZNik",
        "title": "Twitch   고라니율 golaniyule0  Dance To The Rhythm"
      },
      {
        "source": "youtube",
        "vid": "V--SnFxC08I",
        "title": "고라니율golaniyule0 Booty Bounce 最有自信的舞蹈 Dance Cover  20231104"
      },
      {
        "source": "youtube",
        "vid": "qPSAx8DAA9k",
        "title": "golaniyule0’s Bangs Check in a Gray Knit Top #KoreanStreamer #LivestreamHighlight #BangsCheck"
      },
      {
        "source": "youtube",
        "vid": "fdIE9lacSzg",
        "title": "golaniyule0pandalive2026.04.16#x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "bLfgP6fc08Y",
        "title": "[SOOPLive] BJ 고라니율 (golaniyule0) Bj Dance #2"
      },
      {
        "source": "youtube",
        "vid": "YnjFv6r8V5Y",
        "title": "Korean bj golaniyule0 dance kbj #kpop #reels  #korean #asia #japan #dance #asianbeauty "
      },
      {
        "source": "youtube",
        "vid": "KuSKkPZx3d8",
        "title": "golaniyule0’s White-Blouse Pose and Autograph Moment #KoreanStreamer #FanSigning #CreatorEvent"
      },
      {
        "source": "youtube",
        "vid": "cuBnhgQhr8o",
        "title": "SOOP Highlights 💃 | 고라니율님 (golaniyule0) 댄스 메들리 Dance Medley 💖"
      },
      {
        "source": "youtube",
        "vid": "2p0zQ-G5RoE",
        "title": "고라니율_golaniyule0's Three-Panel Dance Moment #KoreanStreamHighlight #DanceHighlight #LivestreamDance"
      },
      {
        "source": "youtube",
        "vid": "ppyD6g0zPr0",
        "title": "golaniyule0's Gray-Top Hand-Framing Dance Moment #KoreanStreamHighlight #LiveDance #DanceClip"
      },
      {
        "source": "youtube",
        "vid": "xTNb_TNFQcs",
        "title": "Golaniyule0’s Playful Glasses Pose | Korean #KoreanStreamer #StreamerHighlight #LivestreamClip"
      },
      {
        "source": "youtube",
        "vid": "nEYUOp0e1aU",
        "title": "SOOP Highlights 💃 | 고라니율님 (golaniyule0) Dance Medley Showcase 💖"
      },
      {
        "source": "youtube",
        "vid": "-gpCXY0vAUg",
        "title": "[SOOPLive] BJ 고라니율 (golaniyule0) Bj Dance #1"
      },
      {
        "source": "youtube",
        "vid": "Mug9uRqb7dk",
        "title": "Golaniyule0's Glasses & Track Jacket Dance Moment #KoreanLivestream #DanceHighlight #StreamerClip"
      },
      {
        "source": "youtube",
        "vid": "IUcE8DZFodA",
        "title": "golaniyule0's Soft Smile in a Purple-Curtain #KoreanLivestream #StreamerHighlight #KoreanStreamer"
      },
      {
        "source": "youtube",
        "vid": "DR7ooEeRJqo",
        "title": "Golaniyule0’s Numbered 1–4 Prompt Moment | Korean Livestream #KoreanLivestream #StreamerHighlight"
      },
      {
        "source": "youtube",
        "vid": "58IlMJLexhU",
        "title": "Korean bj golaniyule0 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia "
      },
      {
        "source": "youtube",
        "vid": "pBsS5CgZWI0",
        "title": "Korean bj golaniyule0 dance kbj #kpop #asian #korean #japan #dance #shortvideo #reels "
      },
      {
        "source": "youtube",
        "vid": "wGVq7QjdZ3s",
        "title": "Korean bj golaniyule0 dance kbj #kpop #asian #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "Nvibyc2D9Wc",
        "title": "Teal and Violet Curtains Frame golaniyule0’s Dance Moment #KoreanLivestream #DanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "uWLrH6aEnuI",
        "title": "Golaniyule0’s Side-Turn Pose in Pink-Trim Ruffles | Korean #KoreanLivestream #StreamHighlight"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/5357952e4fdcad8554314407.webp"
  },
  {
    "id": "youji5luv",
    "name": "柳智敏",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "youtube",
        "vid": "jOgx6UIQf_o",
        "title": "KBJ 유지민♡ [Yu-jimin | youji5luv] • [PandaTV | AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "RPT5aRTVRVU",
        "title": "NANCY甜甜老师💫MV DANCE课堂视频 🎵：KARINA（aespa） - UP#SDT_Dance #舞蹈课堂随拍 #dancecover #柳智敏 #"
      },
      {
        "source": "youtube",
        "vid": "H6wffvw0Jb8",
        "title": "BJ 유지민 (youji5luv) Dance #34"
      },
      {
        "source": "youtube",
        "vid": "mtH25cBCcwc",
        "title": "BJ 유지민 (youji5luv) Dance #33"
      },
      {
        "source": "youtube",
        "vid": "5xmkADiEITs",
        "title": "BJ 유지민 (youji5luv) Dance #32"
      },
      {
        "source": "youtube",
        "vid": "vhkWBM-o-lk",
        "title": "BJ 유지민 (youji5luv) Dance #31"
      },
      {
        "source": "youtube",
        "vid": "XCQcN1AbMX4",
        "title": "BJ 유지민 (youji5luv) Dance #30"
      },
      {
        "source": "youtube",
        "vid": "kEGrk26et1c",
        "title": "BJ 유지민 (youji5luv) Dance #29"
      },
      {
        "source": "youtube",
        "vid": "Skl1yc8wBsY",
        "title": "BJ 유지민 (youji5luv) Dance #28"
      },
      {
        "source": "youtube",
        "vid": "UXhqTH2A0dE",
        "title": "BJ 유지민 (youji5luv) Dance #27"
      },
      {
        "source": "youtube",
        "vid": "Ce7I3Yuy1qQ",
        "title": "BJ 유지민 (youji5luv) Dance #26"
      },
      {
        "source": "youtube",
        "vid": "aJ8QWEufbLI",
        "title": "BJ 유지민 (youji5luv) Dance #25"
      },
      {
        "source": "youtube",
        "vid": "bhgj-Vi7jtE",
        "title": "BJ 유지민 (youji5luv) Dance #24"
      },
      {
        "source": "youtube",
        "vid": "_YHroyW8fko",
        "title": "BJ 유지민 (youji5luv) Dance #23"
      },
      {
        "source": "youtube",
        "vid": "QONE21flU8o",
        "title": "BJ 유지민 (youji5luv) Dance #22"
      },
      {
        "source": "youtube",
        "vid": "5hwhHr10sXE",
        "title": "BJ 유지민 (youji5luv) Dance #21"
      },
      {
        "source": "youtube",
        "vid": "clmZhPya-0U",
        "title": "BJ 유지민 (youji5luv) Dance #20"
      },
      {
        "source": "youtube",
        "vid": "PzCPbGWyjgY",
        "title": "BJ 유지민 (youji5luv) Dance #19"
      },
      {
        "source": "youtube",
        "vid": "-4PvCYISPCk",
        "title": "BJ 유지민 (youji5luv) Dance #18"
      },
      {
        "source": "youtube",
        "vid": "oEfRcZWaPwg",
        "title": "BJ 유지민 (youji5luv) Dance #17"
      },
      {
        "source": "youtube",
        "vid": "OCVxnEh9wlA",
        "title": "BJ 유지민 (youji5luv) Dance #16"
      },
      {
        "source": "youtube",
        "vid": "VRJfY3Z6ZGI",
        "title": "BJ 유지민 (youji5luv) Dance #15"
      },
      {
        "source": "youtube",
        "vid": "_Q6AHm4Ad-g",
        "title": "BJ 유지민 (youji5luv) Dance #14"
      },
      {
        "source": "youtube",
        "vid": "IUWf5qamk7I",
        "title": "BJ 유지민 (youji5luv) Dance #13"
      },
      {
        "source": "youtube",
        "vid": "EVq7HIYB40o",
        "title": "BJ 유지민 (youji5luv) Dance #12"
      },
      {
        "source": "youtube",
        "vid": "mRSCBbQU0vQ",
        "title": "BJ 유지민 (youji5luv) Dance #13"
      },
      {
        "source": "youtube",
        "vid": "Ty0ULOcp1mY",
        "title": "BJ 유지민 (youji5luv) Dance #11"
      },
      {
        "source": "youtube",
        "vid": "DcZf-r0j-QA",
        "title": "BJ 유지민 (youji5luv) Dance #10"
      },
      {
        "source": "youtube",
        "vid": "G6cQJpaJ5g0",
        "title": "BJ 유지민 (youji5luv) Dance #9"
      },
      {
        "source": "youtube",
        "vid": "3bfCDxSKSoM",
        "title": "BJ 유지민 (youji5luv) Dance #8"
      },
      {
        "source": "youtube",
        "vid": "TQ8o5iEE_xA",
        "title": "BJ 유지민 (youji5luv) Dance #7"
      },
      {
        "source": "youtube",
        "vid": "LSESTtJ32SY",
        "title": "BJ 유지민 (youji5luv) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "0FnTD83epz4",
        "title": "BJ 유지민 (youji5luv) Dance #5"
      },
      {
        "source": "youtube",
        "vid": "YY9DYIFww7E",
        "title": "BJ 유지민 (youji5luv) Dance #4"
      },
      {
        "source": "youtube",
        "vid": "z6U9_ov830Q",
        "title": "BJ 유지민 (youji5luv) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "QBwPuvGR7iw",
        "title": "BJ 유지민 (youji5luv) Dance #2"
      },
      {
        "source": "youtube",
        "vid": "Itl97tUdF6g",
        "title": "BJ 유지민 (youji5luv) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "waJ-ywMH9HI",
        "title": "Korean Dance Compilation youji5luv"
      },
      {
        "source": "youtube",
        "vid": "log9WrjxeBw",
        "title": "Korean Dance Compilation youji5luv SOOP"
      },
      {
        "source": "youtube",
        "vid": "Q3hatqSXOXM",
        "title": "Korean Dance youji5luv Compilation Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "TeviJa--j2w",
        "title": "Korean Dance 유지민 youji5luv SOOP Afreeca"
      },
      {
        "source": "youtube",
        "vid": "c3jNVE-ww1s",
        "title": "BJ 유지민♡youji5luv    Korean BJ dance   JEEHYEOUN KBJ"
      },
      {
        "source": "youtube",
        "vid": "8oZzmRQj9k4",
        "title": "【北京星舞团】柳智敏 认哥 Bola Rebola原版编舞镜面分解，慢速教学，喜欢的可以一起学起来哦！"
      },
      {
        "source": "youtube",
        "vid": "SvXoQIGFmY0",
        "title": "最完美的表演#一键换装#柳智敏#宁艺卓#金玟庭"
      },
      {
        "source": "youtube",
        "vid": "b_-F638vkpw",
        "title": "kpop路演 | 2024-10-19 | 柳智敏－Up #广州k-pop#VIL PARTYx圆周率xNeocode"
      },
      {
        "source": "youtube",
        "vid": "_3p7nQdajB4",
        "title": "【陆璐】柳智敏《Bola Rebola》超详细教学"
      },
      {
        "source": "youtube",
        "vid": "o-OHPGUAh04",
        "title": "子瑜喜訊舒華捐款，一個藤上6個瓜！金採源生日送花圈，柳智敏或將缺席台灣？ SEVENTEEN北京取消變喜訊，kpop大瓜不斷真變天"
      },
      {
        "source": "youtube",
        "vid": "0-c1C8TJSsA",
        "title": "中韩女星齐聚米兰：孟子义碰上韩流女神柳智敏，没对比就没有伤害"
      },
      {
        "source": "youtube",
        "vid": "vT_piBYJaOo",
        "title": "柳智敏：身材十足好，绝美性感，舞姿吸人"
      },
      {
        "source": "youtube",
        "vid": "QPll8Kq_PPs",
        "title": "中文十级的柳智敏 #aespa #karina"
      },
      {
        "source": "youtube",
        "vid": "sjfgzsMJkoo",
        "title": "【帅飞   狼崽编发4K直拍】柳智敏9 2日本TGC BLACK MAMBA 4K直拍   9 2日本TGC BM 4K"
      },
      {
        "source": "youtube",
        "vid": "K5CzjL2pweg",
        "title": "KBJ Compilation Youji5luv SOOP"
      },
      {
        "source": "youtube",
        "vid": "uz7chVF0NIE",
        "title": "KBJ Compilation youji5luv SOOP"
      },
      {
        "source": "youtube",
        "vid": "kXTrBTIb_64",
        "title": "Afreecatv Soop youji5luv Compilation"
      },
      {
        "source": "youtube",
        "vid": "1jS5bUnfxfg",
        "title": "Most KBJ youji5luv 유지민 Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "8PfapQPNKBo",
        "title": "youji5luv"
      },
      {
        "source": "youtube",
        "vid": "8ul75CxIk_E",
        "title": "youji5luv"
      },
      {
        "source": "youtube",
        "vid": "_fS0_T-L1HQ",
        "title": "youji5luv"
      },
      {
        "source": "youtube",
        "vid": "UOjoySMIRK8",
        "title": "youji5luv"
      },
      {
        "source": "youtube",
        "vid": "FUEl0PLz-AE",
        "title": "KBJ 유지민 SOOP youji5luv"
      },
      {
        "source": "youtube",
        "vid": "Q99Vgxyti8M",
        "title": "KBJ 유지민 SOOP youji5luv"
      },
      {
        "source": "youtube",
        "vid": "k4f6dzWlLPc",
        "title": "유지민(youji5luv)"
      },
      {
        "source": "youtube",
        "vid": "O_QB23SLbpw",
        "title": "유지민♡youji5luv0225"
      },
      {
        "source": "youtube",
        "vid": "LGiF46tNJF8",
        "title": "kbj유지민♡youji5luv2【1230】"
      },
      {
        "source": "youtube",
        "vid": "rLYzeffjSgs",
        "title": "kbj유지민♡youji5luv1【1227】"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-18",
      "2026-12-16",
      "2026-12-15",
      "2026-12-14",
      "2026-12-11",
      "2026-12-09",
      "2026-12-04",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/024f2db1c8c234716f6348c8.webp"
  },
  {
    "id": "gusdk2362",
    "name": "黑珍",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "youtube",
        "vid": "8CNg6sIUU8w",
        "title": "BJ 햄찡 黑珍"
      },
      {
        "source": "youtube",
        "vid": "HufgMBT5sYU",
        "title": "BJ 햄찡 黑珍"
      },
      {
        "source": "youtube",
        "vid": "1HnV_x6Zcis",
        "title": "BJ黑珍 gusdk2362 手慢無！這支撐不過今晚 手慢无！这支撑不过今晚 Won't Last Long Save Now"
      },
      {
        "source": "youtube",
        "vid": "OAPcHiH-cDQ",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210911"
      },
      {
        "source": "youtube",
        "vid": "I9-pzPVCFp0",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210910"
      },
      {
        "source": "youtube",
        "vid": "oR7IdWPcKug",
        "title": "BJ햄찡 韩国美女主播BJ（黑珍）风骚迷人 骚气十足直播热舞视频Korean BJ sexy dance 你心动了吗？"
      },
      {
        "source": "youtube",
        "vid": "Re9-qeivSBU",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210909"
      },
      {
        "source": "youtube",
        "vid": "vUPW3MtvnKw",
        "title": "【1080P超清】BJ 햄찡 韓國女神黑珍热舞  Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "ax7pL-rbk_c",
        "title": "BJ 햄찡 韩国女神黑珍慢摇！！"
      },
      {
        "source": "youtube",
        "vid": "KbBFZQOfDN8",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210911"
      },
      {
        "source": "youtube",
        "vid": "m1dPur3K2Hs",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210910"
      },
      {
        "source": "youtube",
        "vid": "NLFKeQPgmXo",
        "title": "BJ햄찡 黑珍 韩国美女主播 Korean BJ sexy dance 20210912"
      },
      {
        "source": "youtube",
        "vid": "EKFWL_h5obI",
        "title": "Afreeca-韩国系列美女主播BJ（햄찡 黑珍）直播热舞视频Korean BJ sexy dance 韩国女主播艳舞短视频精彩绝伦 抖胸舞 抖奶舞蹈"
      },
      {
        "source": "youtube",
        "vid": "kSKztoVvO-M",
        "title": "💥 HOTHAE (핫해) 💥 Dance Cover - Korean BJ햄찡 (gusdk2362)"
      },
      {
        "source": "youtube",
        "vid": "9ve1nyG7xAs",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "tcdttrn9QSs",
        "title": "KoreanBJ Afreecatv VOD 15 Korean BJ햄찡 gusdk2362 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "paDmMpoAz5I",
        "title": "Korean BJ sexy dance | BJ햄찡Haemjjing(gusdk2362)黑珍 (14)"
      },
      {
        "source": "youtube",
        "vid": "pFCkgrhg9ao",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "4DBrOaVVVUI",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "3yELZriUdAE",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "XkqVi9Dn-zI",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "tkmbdQfD2Bg",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Twytw9UK0Ug",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Zv3BTBOTFV8",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "ye24zFGVWCs",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "udh2BV2eixc",
        "title": "KBJ BJ Hamzzing [gusdk2362] • [AfreecaTV | SOOP] • Korean BJ sexy dance"
      },
      {
        "source": "youtube",
        "vid": "lKWjlRWP4oc",
        "title": "Korean Girl Dancing AfreecaTV 43 #dance #sexydance#gusdk2362"
      },
      {
        "source": "youtube",
        "vid": "ni1V0TiDN-0",
        "title": "Afreecatv VOD 4 Korean BJ햄찡 gusdk2362   Sexy Dance  Gái xinh Hàn Quốc Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "dSTi4_-W2I0",
        "title": "Afreecatv VOD 13 Korean BJ햄찡 gusdk2362   Sexy Dance  - Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "23eZgFYB21o",
        "title": "KoreanBJ Afreecatv VOD 15 Korean BJ햄찡 gusdk2362   Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "0RnfDVk__MA",
        "title": "Afreecatv VOD 21 Korean BJ햄찡 gusdk2362   Sexy Dance  Gái xinh Hàn Quốc Sexy Dance   2021 0"
      },
      {
        "source": "youtube",
        "vid": "bFVbclMygv4",
        "title": "Afreecatv VOD 23 Korean BJ햄찡 gusdk2362   Sexy Dance  Gái xinh Hàn Quốc Sexy Dance   2021 0"
      },
      {
        "source": "youtube",
        "vid": "xDCdOFOKG8A",
        "title": "Korean Stream Highlights 💥 |  BJ햄찡 (gusdk2362) – RAIDER Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "hr8idf75rJI",
        "title": "Korean SOOP Dance 💥 BJ햄찡 (gusdk2362) Performs '덜덜덜 (DDD)' 💃"
      },
      {
        "source": "youtube",
        "vid": "xfDxBYwwbIo",
        "title": "BJ햄찡 (gusdk2362) 💃 Décalcomanie (데칼코마니) - Korean SOOP Dance 💥"
      },
      {
        "source": "youtube",
        "vid": "aNXPrgU_Joc",
        "title": "엉덩이가 큰 그녀 (Feat. The Quiett) - Dance Cover Afreecatv BJ햄찡 (gusdk2362)"
      },
      {
        "source": "youtube",
        "vid": "rCivTl_ou70",
        "title": "💥 롤린 (Rollin') 💥 Dance Cover - Korean BJ햄찡 (gusdk2362)"
      },
      {
        "source": "youtube",
        "vid": "iPC-MYavn84",
        "title": "BJ햄찡 (gusdk2362) Dance #27"
      },
      {
        "source": "youtube",
        "vid": "Pxk9Vj6pEEE",
        "title": "BJ햄찡 (gusdk2362) Dance #22"
      },
      {
        "source": "youtube",
        "vid": "9pLPDT6BTaw",
        "title": "\"DDD\" - Dance Highlights by SOOP streamer BJ햄찡 (gusdk2362)! 🎶"
      },
      {
        "source": "youtube",
        "vid": "aaeauTAB_0Q",
        "title": "BJ햄찡 (gusdk2362) TT Dance _ Korean BJ Oct 5th"
      },
      {
        "source": "youtube",
        "vid": "q5aKnOkPtCk",
        "title": "[SOOPLive] BJ 햄찡 (gusdk2362) Bj Dance #2"
      },
      {
        "source": "youtube",
        "vid": "eXge4E8zsko",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "UbgCrRnnJgs",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "RABne_Kk8Ys",
        "title": "BJ햄찡 (gusdk2362) Dance #13"
      },
      {
        "source": "youtube",
        "vid": "L63bRbqv1j0",
        "title": "BJ햄찡 (gusdk2362) Dance #29"
      },
      {
        "source": "youtube",
        "vid": "e5dhCH2ojGk",
        "title": "BJ햄찡 (gusdk2362) Dance #30"
      },
      {
        "source": "youtube",
        "vid": "3at0NC9W_Mc",
        "title": "BJ햄찡 (gusdk2362) Dance #28"
      },
      {
        "source": "youtube",
        "vid": "OU0lr2Is31M",
        "title": "BJ햄찡 (gusdk2362) Dance #26"
      },
      {
        "source": "youtube",
        "vid": "8F-OAT5JwcA",
        "title": "BJ햄찡 (gusdk2362) Dance #25"
      },
      {
        "source": "youtube",
        "vid": "Dnl4B5K7Jco",
        "title": "BJ햄찡 (gusdk2362) Dance #24"
      },
      {
        "source": "youtube",
        "vid": "5MKu_CEgqXk",
        "title": "BJ햄찡 (gusdk2362) Dance #23"
      },
      {
        "source": "youtube",
        "vid": "2HzSA40PY_U",
        "title": "BJ햄찡 (gusdk2362) Dance #21"
      },
      {
        "source": "youtube",
        "vid": "qUrzEk6AeMw",
        "title": "BJ햄찡 (gusdk2362) Dance #20"
      },
      {
        "source": "youtube",
        "vid": "tLqbkfACALY",
        "title": "BJ햄찡 (gusdk2362) Dance #19"
      },
      {
        "source": "youtube",
        "vid": "wNDZ8PlM_Lk",
        "title": "BJ햄찡 (gusdk2362) Dance #16"
      },
      {
        "source": "youtube",
        "vid": "GNO-uPiHrms",
        "title": "BJ햄찡 (gusdk2362) Dance #15"
      },
      {
        "source": "youtube",
        "vid": "_ViK87FLWYg",
        "title": "BJ햄찡 (gusdk2362) Dance #14"
      },
      {
        "source": "youtube",
        "vid": "_rsFlAcocH0",
        "title": "BJ햄찡 (gusdk2362) Dance #12"
      },
      {
        "source": "youtube",
        "vid": "LpByZZs1Rf8",
        "title": "BJ햄찡 (gusdk2362) Dance #11"
      },
      {
        "source": "youtube",
        "vid": "A2-VjI_s1B8",
        "title": "BJ햄찡 (gusdk2362) Dance #10"
      },
      {
        "source": "youtube",
        "vid": "z9ZIUZlQjfs",
        "title": "BJ햄찡 (gusdk2362) Dance #8"
      },
      {
        "source": "youtube",
        "vid": "atCCgdFWqZs",
        "title": "BJ햄찡 (gusdk2362) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "eqypf2ZJhtE",
        "title": "BJ햄찡 (gusdk2362) Dance #5"
      },
      {
        "source": "youtube",
        "vid": "pv2aIHsh5fs",
        "title": "BJ햄찡 (gusdk2362) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "ohE_M4GOsNA",
        "title": "BJ햄찡 (gusdk2362) Dance #2"
      },
      {
        "source": "youtube",
        "vid": "Y60ODXVs09w",
        "title": "BJ햄찡 (gusdk2362) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "Pgxu9_2Bjn4",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "Ny-Qdp4_6R8",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance #remix"
      },
      {
        "source": "youtube",
        "vid": "CUfcnLnJNG0",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "haZF8KLjKJc",
        "title": "2 Phut Hon (Zero Two) Dance by BJ햄찡 (gusdk2362) is Next Level | SOOP Highlights"
      },
      {
        "source": "youtube",
        "vid": "m1_dZgKB4Do",
        "title": "BJ햄찡 (gusdk2362) EXID DDD (덜덜덜) Dance | SOOP Best Moments"
      },
      {
        "source": "youtube",
        "vid": "Aug-hJ0UXYQ",
        "title": "BJ햄찡 (gusdk2362) 💃 DDD Dance Stream | SOOP Highlights"
      },
      {
        "source": "youtube",
        "vid": "ziSW42-F0Tg",
        "title": "SOOP Streamer BJ햄찡 (gusdk2362) 💃 Rocks \"ZeroTwo\" | 10-Minute Dance"
      },
      {
        "source": "youtube",
        "vid": "PsboiUq5Y6g",
        "title": "BJ햄찡 (gusdk2362) Stuns in Pink! 💗 \"덜덜덜\" - Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "SbFv7KBHBLY",
        "title": "AfreecaTv BJ햄찡 (gusdk2362) white shorts - 뚜두뚜두 Dance"
      },
      {
        "source": "youtube",
        "vid": "KXp0xOT0jJU",
        "title": "AfreecaTv BJ햄찡 (gusdk2362) - RAIDER Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "JjKzCtxoaUA",
        "title": "마리오네트 - Dance by BJ햄찡 (gusdk2362) Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "pphZY1ZD2cw",
        "title": "[SOOPLive] BJ 햄찡 (gusdk2362) Bj Dance #3"
      },
      {
        "source": "youtube",
        "vid": "imtLG20U3-k",
        "title": "[SOOPLive] BJ 햄찡 (gusdk2362) Bj Dance #1"
      },
      {
        "source": "youtube",
        "vid": "9jC2dnSOup4",
        "title": "- AfreecaTV BJ햄찡 (gusdk2362) - 마리오네트 (Marionette) Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "_LFyUa6S5Yc",
        "title": "햄찡 gusdk2362 Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "nFm2RL_Nj08",
        "title": "SOOP Stream Highlights 💥 | BJ햄찡 (gusdk2362) – '2 Phut Hon (ZeroTwo)'"
      },
      {
        "source": "youtube",
        "vid": "EpYUxkcQgZw",
        "title": "BJ 햄찡 (Ham Jjing) gusdk2362🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "BTKnd1QTeGg",
        "title": "BJ 햄찡 (Ham Jjing) gusdk2362🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "msqSIzQc5rY",
        "title": "BJ 햄찡 (Ham Jjing) gusdk2362🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "AZVLmVNZL1w",
        "title": "BJ 햄찡 (Ham Jjing) gusdk2362🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "djIqYxM_OoQ",
        "title": "BJ 햄찡 (Ham Jjing) gusdk2362🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "LJoaY0aDgVA",
        "title": "Korean BJ햄찡 (gusdk2362) 💗 - 덜덜덜(DDD) Cover"
      },
      {
        "source": "youtube",
        "vid": "YmN8guRoVdI",
        "title": "啊~BJ gusdk2362 #黑珍"
      },
      {
        "source": "youtube",
        "vid": "1NQta8TGxy4",
        "title": "Highlights AfreecaTv BJ햄찡 (gusdk2362) - 위아래 Cover"
      },
      {
        "source": "youtube",
        "vid": "P4RRBej3hPI",
        "title": "AfreecaTV KBJ 19🚫BJ햄찡 | @gusdk2362"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-18",
      "2026-12-11",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-04",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/d2c390e08a4f705a0ffcae41.jpg"
  },
  {
    "id": "smmms2002",
    "name": "乐雅",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "youtube",
        "vid": "Yp4ayQ2XlBg",
        "title": "【러아/混剪】Kitty Kat~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "JfECZfYtLqU",
        "title": "【러아/混剪】Kitty Kat4~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "cD0Xmu-pQfE",
        "title": "【smmms2002】 可爱女友的手冲教学 /热舞合集/抖胸合集/afreecatv/bj乐啊"
      },
      {
        "source": "youtube",
        "vid": "sjQ-APTgAYE",
        "title": "【러아/混剪】Kitty Kat2~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "gktoRxkkoqg",
        "title": "【러아/混剪】Kitty Kat5~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "6lnQOe3dpJw",
        "title": "【러아/混剪】Kitty Kat3~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "qyJSsZNo8LY",
        "title": "【러아/混剪】Kitty Kat6~ 小猫来咯｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "xBEKnMc8hb8",
        "title": "【러아/混剪】摩托摇2~｜오토바이 RAIDER｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "rWVKKc5XSlU",
        "title": "【러아/混剪】摩托摇5~｜오토바이 RAIDER｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "nJX3q6slNZo",
        "title": "【러아/混剪】摩托摇4~｜오토바이 RAIDER｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "qcIA-4TaV9c",
        "title": "【러아/混剪】摩托摇3~｜오토바이 RAIDER｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "z2LYkwZj858",
        "title": "【러아/混剪】摩托摇~｜오토바이 RAIDER｜smmms2002｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "qBwm_UsU35c",
        "title": "BJ 러아 (smmms2002) - Sexy Twerking Dance"
      },
      {
        "source": "youtube",
        "vid": "s_loPGxGmLg",
        "title": "BJ 러아 (smmms2002) - Sexy Dance [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "bZ-VYTnsCyw",
        "title": "러아♡(smmms2002) booty bounce"
      },
      {
        "source": "youtube",
        "vid": "MpNEQ4bxt4U",
        "title": "KBJ 러아 (smmms2002) 🎈 Booty Bounce [4K60 ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "FCLJoVj3D5U",
        "title": "러아(smmms2002) 261208 dance"
      },
      {
        "source": "youtube",
        "vid": "cuRvGn5awcU",
        "title": "KBJ BEST - smmms2002 Dance"
      },
      {
        "source": "youtube",
        "vid": "KD5YWrMcpDM",
        "title": "BJ 러아 (smmms2002) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "-nZWoPac5Pg",
        "title": "BJ 러아 (smmms2002) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "CdpnDRxmEFs",
        "title": "BJ 러아 (smmms2002) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "kQq8WuK7raM",
        "title": "BJ 러아 (smmms2002) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "3_-dCSQGrn4",
        "title": "BJ 러아 (smmms2002) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "Efkvlj3ZhXA",
        "title": "BJ 러아 (smmms2002) Dance Highlight 20260123 | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "dCf25Exfd-Q",
        "title": "BJ 러아 (smmms2002) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "dm0vBDDG3j4",
        "title": "BJ smmms2002 러아 dance"
      },
      {
        "source": "youtube",
        "vid": "jseLeK8nsvk",
        "title": "smmms2002  - Dance (2025/04/06)"
      },
      {
        "source": "youtube",
        "vid": "chmNfobNMeY",
        "title": "KBJ Korean BJ dance #smmms2002"
      },
      {
        "source": "youtube",
        "vid": "7u8FaM-GGaw",
        "title": "kbj smmms2002-2026-10-21-5"
      },
      {
        "source": "youtube",
        "vid": "FX-3LPbRx2E",
        "title": "kbj smmms2002-2026-10-21-4"
      },
      {
        "source": "youtube",
        "vid": "d3K8DRGoRLc",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 52"
      },
      {
        "source": "youtube",
        "vid": "iLQDc364WPQ",
        "title": "kbj smmms2002 2026 04 20 6"
      },
      {
        "source": "youtube",
        "vid": "GN3EBLu8NT0",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 104"
      },
      {
        "source": "youtube",
        "vid": "x5f83j7GgKI",
        "title": "KBJ 러아 (smmms2002) 🎈 Camel by Camel [4K60 ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "4ayw7Mqie2o",
        "title": "KBJ 러아 smmms2002  여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "3_lE32q2Rhg",
        "title": "KBJ Korean BJ #soop #smmms2002 #拉雅 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "L0EIff57Xrg",
        "title": "BJ 러아 smmms2002 | 2K HD"
      },
      {
        "source": "youtube",
        "vid": "7KeQe1lGKIM",
        "title": "smmms2002 雷亚 20251030 good night kiss"
      },
      {
        "source": "youtube",
        "vid": "HJHrknkXemM",
        "title": "러아♡(smmms2002) - 2 Phút Hơn [2025.10.04]"
      },
      {
        "source": "youtube",
        "vid": "P1O5roaDlhY",
        "title": "[1440p 60fps] smmms2002 E : KU"
      },
      {
        "source": "youtube",
        "vid": "HEC7j4Txs5s",
        "title": "kbj smmms2002 2026 04 20 1"
      },
      {
        "source": "youtube",
        "vid": "hnXqjcbnex0",
        "title": "BJ smmms2002"
      },
      {
        "source": "youtube",
        "vid": "UESldCQo5HE",
        "title": "KBJ 러아 smmms2002 여캠 Highlight 1"
      },
      {
        "source": "youtube",
        "vid": "2QuR87TuuT0",
        "title": "[1440p 60fps] smmms2002 LSD"
      },
      {
        "source": "youtube",
        "vid": "0M4AEpJM4pk",
        "title": "#smmms2002 哨子舞/手铐舞"
      },
      {
        "source": "youtube",
        "vid": "V6Jkgnu3leA",
        "title": "BJ러아♡ (smmms2002) - Ahegao 아헤가오"
      },
      {
        "source": "youtube",
        "vid": "JV1qH7CIMVY",
        "title": "SOOP 러아 smmms2002 3"
      },
      {
        "source": "youtube",
        "vid": "TlOdKjbobE0",
        "title": "kbj smmms2002 2026 04 16 6"
      },
      {
        "source": "youtube",
        "vid": "TIpAakKeOcU",
        "title": "러아♡(smmms2002) - Ahegao [2025.10.04]"
      },
      {
        "source": "youtube",
        "vid": "BgzPPQ0E88g",
        "title": "BJ smmms2002"
      },
      {
        "source": "youtube",
        "vid": "FCB43vQBCbc",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 105"
      },
      {
        "source": "youtube",
        "vid": "nQ9f4ggqFD4",
        "title": "[4K] BJ smmms2002 러아 - Great for Loop Mode"
      },
      {
        "source": "youtube",
        "vid": "XQY-SLhGulc",
        "title": "#smmms2002 摩托摇，大家点赞越多，更新越快"
      },
      {
        "source": "youtube",
        "vid": "ivsHMIEfFsE",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 40"
      },
      {
        "source": "youtube",
        "vid": "BadxJH5cLAg",
        "title": "kbj smmms2002 2026 04 24 6"
      },
      {
        "source": "youtube",
        "vid": "RwMvZtP4Ipk",
        "title": "[1440p 60fps] smmms2002 Ahegao"
      },
      {
        "source": "youtube",
        "vid": "b92nM6sQL1k",
        "title": "Deren Video Production（同乐雅苑）"
      },
      {
        "source": "youtube",
        "vid": "LjgRh6ljPKE",
        "title": "SOOP 러아 smmms2002 6"
      },
      {
        "source": "youtube",
        "vid": "Lje4tuJyAK4",
        "title": "SOOP 러아 smmms2002 10"
      },
      {
        "source": "youtube",
        "vid": "yfRyBdOSaUg",
        "title": "SOOP 러아 smmms2002 9"
      },
      {
        "source": "youtube",
        "vid": "jD_CKLX-ceg",
        "title": "SOOP 러아 smmms2002 8"
      },
      {
        "source": "youtube",
        "vid": "HGtrNezlAIA",
        "title": "SOOP 러아 smmms2002 7"
      },
      {
        "source": "youtube",
        "vid": "CpgTkLV2nzg",
        "title": "SOOP 러아 smmms2002 5"
      },
      {
        "source": "youtube",
        "vid": "ebe2pSufPJo",
        "title": "SOOP 러아 smmms2002 4"
      },
      {
        "source": "youtube",
        "vid": "4LXxB4rpPdU",
        "title": "SOOP 러아 smmms2002 2"
      },
      {
        "source": "youtube",
        "vid": "ohh9cfUl4o8",
        "title": "SOOP 러아 smmms2002 1 摩托搖"
      },
      {
        "source": "youtube",
        "vid": "QjaTTwPx9JI",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 41"
      },
      {
        "source": "youtube",
        "vid": "amKGS042ek4",
        "title": "KBJ | BJ 러아 smmms2002 | Ep. 106"
      },
      {
        "source": "youtube",
        "vid": "2_7vqpASwv0",
        "title": "KBJ Korean BJ #soop #smmms2002 #拉雅 2026.05.05"
      },
      {
        "source": "youtube",
        "vid": "_obFR4bBytA",
        "title": "色狗嗅韓妞】KBJ｜smmms2002 粉嫩緊身開衫扣子快被撐爆！深V雙峰溢出感防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "EQV4gUso30I",
        "title": "4K KBJ | smmms2002 / 스무스2002 | DJ RR & Sixthema - “Raider”"
      },
      {
        "source": "youtube",
        "vid": "-tdBxvImBy4",
        "title": "4K KBJ | smmms2002 | DJ RR & Sixthema “Raider” |"
      },
      {
        "source": "youtube",
        "vid": "R7jxUPV35hU",
        "title": "4K KBJ | smmms2002 / 스무스2002 | DJ RR & Sixthema - “Raider”"
      },
      {
        "source": "youtube",
        "vid": "kgQfCmieBoQ",
        "title": "KBJ 러아 smmms2002  여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "7DH3TsQjn1A",
        "title": "KBJ 러아 smmms2002  여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "mhbR-yDQlqI",
        "title": "KBJ 러아 smmms2002  여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "sCHGFomlsOM",
        "title": "KBJ 러아 smmms2002  여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "uio_-54oOvg",
        "title": "【色狗嗅韓妞】KBJ｜smmms2002 火紅蕾絲睡裙布料告急！前傾俯身極致深溝 瀕臨失守邊緣 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "wab-V9SH4u4",
        "title": "【色狗嗅韓妞】KBJ｜smmms2002 學生制服綁帶襯衫極限大開！手抓深溝核彈級雙峰溢出，防禦力歸零差點失控走光！ #SOOPTV #KBJ #sooplive"
      },
      {
        "source": "youtube",
        "vid": "g7fuBSjnddk",
        "title": "【色狗嗅韓妞】KBJ｜smmms2002 蕾絲拼接深V細肩帶極限重力壓迫！超兇巨乳溢出感炸裂、雙手撩髮防禦力歸零，快走光懸念解禁！ #SOOPTV #KBJ #sooplive #"
      }
    ],
    "dates": [
      "2026-12-18",
      "2026-12-17",
      "2026-12-15",
      "2026-12-14",
      "2026-12-11",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07"
    ],
    "avatar": "https://kkakd.com/media/images/69fbbcf9dc709f9ef9e5abf6.jpg"
  },
  {
    "id": "eunyoung1238",
    "name": "雷颖",
    "platform": "SOOP",
    "archives": 18,
    "clips": [
      {
        "source": "youtube",
        "vid": "jeGmhdFv1hY",
        "title": "kbj eunyoung1238 model bikini sexy dance vlog"
      },
      {
        "source": "youtube",
        "vid": "f2OBl3DZIPM",
        "title": "kbj eunyoung1238 model bikini sexy dance vlog"
      },
      {
        "source": "youtube",
        "vid": "4MpLWnqwp74",
        "title": "kbj eunyoung1238 model bikini sexy dance vlog"
      },
      {
        "source": "youtube",
        "vid": "RLl1k6dmgVM",
        "title": "kbj eunyoung1238 model bikini sexy dance vlog"
      },
      {
        "source": "youtube",
        "vid": "jCYYdS-kLOg",
        "title": "EUNYOUNG1238 Korean Models Hot 🥵 Dance Highlights | EUNYOUNG1238 Korean Models H"
      },
      {
        "source": "youtube",
        "vid": "u4LBfMueZps",
        "title": "EUNYOUNG1238 Korean Models' Hot Dance Highlights | Part09"
      },
      {
        "source": "youtube",
        "vid": "JWFwwLgU8g8",
        "title": "EUNYOUNG1238 한국 모델들의 화끈한 댄스 하이라이트 | EUNYOUNG1238 Korean Models Hot 🥵 Moves Highlights | Pa"
      },
      {
        "source": "youtube",
        "vid": "gxtu5YApx6Q",
        "title": "EUNYOUNG1238 한국 모델들의 화끈한 댄스 하이라이트 | EUNYOUNG1238 Korean Models Hot 🥵 Moves Highlights | Pa"
      },
      {
        "source": "youtube",
        "vid": "gqEoHyGh9Ik",
        "title": "EUNYOUNG1238 한국 모델들의 화끈한 댄스 하이라이트 | EUNYOUNG1238 Korean Models Hot 🥵 Moves Highlights | Pa"
      },
      {
        "source": "youtube",
        "vid": "VfTJy97Xtxs",
        "title": "SOOP Streamer 그릴래영 (eunyoung1238) 🔥 Dance Cover of \"Kokain\" 🎶"
      },
      {
        "source": "youtube",
        "vid": "uYOSqVKZVLU",
        "title": "BJ 그릴래영 (eunyoung1238) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "SDxWlkI_aS4",
        "title": "그릴래영 (eunyoung1238) Dance Compilation 2026-07-17"
      },
      {
        "source": "youtube",
        "vid": "yHE9it-XMzM",
        "title": "그릴래영 (eunyoung1238) Dance Compilation 2026-06-09"
      },
      {
        "source": "youtube",
        "vid": "AfshajnJKTs",
        "title": "그릴래영 (eunyoung1238) Dance Compilation 2026-06-07"
      },
      {
        "source": "youtube",
        "vid": "yEC725WjbYs",
        "title": "Korean Dance Compilation Eunyoung1238"
      },
      {
        "source": "youtube",
        "vid": "OkHlfd7cNyk",
        "title": "그릴래영 (eunyoung1238) Dance Compilation 2026-06-10"
      },
      {
        "source": "youtube",
        "vid": "Zqc8AlEug00",
        "title": "그릴래영(eunyoung1238) 261204 dance"
      },
      {
        "source": "youtube",
        "vid": "WWLSr2rnx0k",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #98"
      },
      {
        "source": "youtube",
        "vid": "8Gof5UcvIFs",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #97"
      },
      {
        "source": "youtube",
        "vid": "9qGH7frhm44",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #95"
      },
      {
        "source": "youtube",
        "vid": "qOYCIljkfjw",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #94"
      },
      {
        "source": "youtube",
        "vid": "TnnR29KF3LA",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #93"
      },
      {
        "source": "youtube",
        "vid": "4LoQpr4nqpA",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #86"
      },
      {
        "source": "youtube",
        "vid": "k1HlX9JI7-Y",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #85"
      },
      {
        "source": "youtube",
        "vid": "Pe3ry5plWC8",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #82"
      },
      {
        "source": "youtube",
        "vid": "NUjscwFQnvo",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #80"
      },
      {
        "source": "youtube",
        "vid": "Vuw2e7ubpx4",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #79"
      },
      {
        "source": "youtube",
        "vid": "Kjpk_UWJSEM",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #78"
      },
      {
        "source": "youtube",
        "vid": "3ST-nc-hOKg",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #76"
      },
      {
        "source": "youtube",
        "vid": "ehpVwzVTljY",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #75"
      },
      {
        "source": "youtube",
        "vid": "1RlkUslhReg",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #74"
      },
      {
        "source": "youtube",
        "vid": "8OP7fWnIijc",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #72"
      },
      {
        "source": "youtube",
        "vid": "0RDlwbATiec",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #71"
      },
      {
        "source": "youtube",
        "vid": "WDClttN87rU",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #70"
      },
      {
        "source": "youtube",
        "vid": "U-ljxvtiyrc",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #69"
      },
      {
        "source": "youtube",
        "vid": "Rmh4MlFuok8",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #68"
      },
      {
        "source": "youtube",
        "vid": "dcnI0RUCLtI",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #67"
      },
      {
        "source": "youtube",
        "vid": "4t-xGikrGdI",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #66"
      },
      {
        "source": "youtube",
        "vid": "GDkJzEd4eKw",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #64"
      },
      {
        "source": "youtube",
        "vid": "rSfRLWU7C_Q",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #63"
      },
      {
        "source": "youtube",
        "vid": "x3E1W6awMA0",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #62"
      },
      {
        "source": "youtube",
        "vid": "zNs9T5U4qn4",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #61"
      },
      {
        "source": "youtube",
        "vid": "g5f_AoSOs0I",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #59"
      },
      {
        "source": "youtube",
        "vid": "XcvTkNhA_SU",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #56"
      },
      {
        "source": "youtube",
        "vid": "OC8Bt020UUA",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #54"
      },
      {
        "source": "youtube",
        "vid": "hfABgh4WgYw",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #53"
      },
      {
        "source": "youtube",
        "vid": "IdVLxs7Xf50",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #52"
      },
      {
        "source": "youtube",
        "vid": "yFxmogRkl_0",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #51"
      },
      {
        "source": "youtube",
        "vid": "ylKq9oVsLrM",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #47"
      },
      {
        "source": "youtube",
        "vid": "ZjRjVMkLbGE",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #46"
      },
      {
        "source": "youtube",
        "vid": "WKelJGFdlkM",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #45"
      },
      {
        "source": "youtube",
        "vid": "n7O-vx_xdf4",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #44"
      },
      {
        "source": "youtube",
        "vid": "vLfDTauSiJo",
        "title": "[SOOPLive] BJ 그릴래영(eunyoung1238) Bj Dance #2"
      },
      {
        "source": "youtube",
        "vid": "YmiWUAhZkpQ",
        "title": "[SOOPLive] BJ 그릴래영 (eunyoung1238) Bj Dance #1"
      },
      {
        "source": "youtube",
        "vid": "3RnQDdDnB5I",
        "title": "SOOP BJ 그릴래영 (eunyoung1238) Slays \"LSD Dance 💃\" | Must-See Highlight!"
      },
      {
        "source": "youtube",
        "vid": "tw-bKg_Tx9k",
        "title": "Dance Highlight BJ 그릴래영 (eunyoung1238) - Saxophone Magic 🎷"
      },
      {
        "source": "youtube",
        "vid": "_d72g9n5_DA",
        "title": "AfreecaTV Dance stream BJ 그릴래영 (eunyoung1238) - Good-night Kiss 🥰"
      },
      {
        "source": "youtube",
        "vid": "p2R1s5td4g4",
        "title": "Korean bj eunyoung1238 dance kbj #kpop #asian #korean #japan #dance #shortvideo "
      },
      {
        "source": "youtube",
        "vid": "JXfcISajInE",
        "title": "Korean bj eunyoung1238 dance kbj #korean  #asia #kpop #japan #dance #shortvideo #reel "
      },
      {
        "source": "youtube",
        "vid": "v9vy_phqCF8",
        "title": "Korean bj eunyoung1238 dance kbj #kpop #asia #korean #japan #dance #shortvideo "
      },
      {
        "source": "youtube",
        "vid": "BCcQcO3272A",
        "title": "Korean bj eunyoung1238 kbj #kpop #korean #asia #japan #dance #shortvideo #asian "
      },
      {
        "source": "youtube",
        "vid": "xck9rJjkwr0",
        "title": "eunyoung1238 korean bj dance kbj #kpop #korean #asia #japan #dance #shortvideo "
      },
      {
        "source": "youtube",
        "vid": "OowzlhQiU2Y",
        "title": "BJ 그릴래영 (eunyoung1238) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "fTngAuYbblk",
        "title": "eunyoung1238 07/10/2026 02 0009"
      },
      {
        "source": "youtube",
        "vid": "qphc-PRb0K4",
        "title": "그릴래영 (eunyoung1238)"
      },
      {
        "source": "youtube",
        "vid": "8G0K95ecCjU",
        "title": "eunyoung1238千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "RXc5eENleOc",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #96"
      },
      {
        "source": "youtube",
        "vid": "vJzRP5JN_Bw",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #92"
      },
      {
        "source": "youtube",
        "vid": "o94lpuwC1Ws",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #91"
      },
      {
        "source": "youtube",
        "vid": "8QeKr8nyP_A",
        "title": "BJ 그릴래영 (eunyoung1238) Workout #90"
      },
      {
        "source": "youtube",
        "vid": "7ZX6FSo3tJY",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #89"
      },
      {
        "source": "youtube",
        "vid": "F1Uk_grfW8U",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #88"
      },
      {
        "source": "youtube",
        "vid": "mOGxoA3x6LU",
        "title": "BJ 그릴래영 (eunyoung1238) Workout & Mukbang #87"
      },
      {
        "source": "youtube",
        "vid": "rYcxuqnhdlM",
        "title": "BJ 그릴래영 (eunyoung1238) Workout #73"
      },
      {
        "source": "youtube",
        "vid": "JJLYGEigtqs",
        "title": "BJ 그릴래영 (eunyoung1238) Gaming #69"
      },
      {
        "source": "youtube",
        "vid": "xViYQTWEUMc",
        "title": "BJ 그릴래영 (eunyoung1238) Workout #59"
      },
      {
        "source": "youtube",
        "vid": "juX1iSF5nnM",
        "title": "BJ 그릴래영 (eunyoung1238) Workout #4"
      },
      {
        "source": "youtube",
        "vid": "L353_2oVuuM",
        "title": "BJ 그릴래영 (eunyoung1238) Workout #4"
      },
      {
        "source": "youtube",
        "vid": "h5zaALfEHcg",
        "title": "Korean BJ 그릴래영 (eunyoung1238) Highlights - JELLY JELLY 😘"
      },
      {
        "source": "youtube",
        "vid": "tstfmCR5cwk",
        "title": "韩国女主播  eunyoung1238"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/346c138c5fb876aa6394ebb9.jpg"
  },
  {
    "id": "eli05021212",
    "name": "엘리",
    "platform": "SOOP",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "odJOjP-uILw",
        "title": "Korean bj eli dance kbj #kpop #korean #asia #japan #asianwoman #asian #asiantvshow"
      },
      {
        "source": "youtube",
        "vid": "offmrwwMsEw",
        "title": "Asian Dance Eli【KBJTV】【pandalive】【jinricp】【PandaClass】"
      },
      {
        "source": "youtube",
        "vid": "x1dpxLYfdzc",
        "title": "#bj #엘리 흰색 원피스"
      },
      {
        "source": "youtube",
        "vid": "G5y4hoR_ZfI",
        "title": "KBJ Live Eli05021212 3 2026 (52)"
      },
      {
        "source": "youtube",
        "vid": "wui1qZuz_VI",
        "title": "KBJ Live Eli05021212 3 2026 (51)"
      },
      {
        "source": "youtube",
        "vid": "SOUuPscxYhQ",
        "title": "KBJ Live Eli05021212 3 2026 (50)"
      },
      {
        "source": "youtube",
        "vid": "fF4hsM93CSA",
        "title": "KBJ Live Eli05021212 3 2026 (49)"
      },
      {
        "source": "youtube",
        "vid": "NMg6kEtp3Rk",
        "title": "KBJ Live Eli05021212 3 2026 (48)"
      },
      {
        "source": "youtube",
        "vid": "DrjFHYfbDuM",
        "title": "KBJ Live Eli05021212 3 2026 (47)"
      },
      {
        "source": "youtube",
        "vid": "r4NxPRIUEcM",
        "title": "KBJ Live Eli05021212 3 2026 (46)"
      },
      {
        "source": "youtube",
        "vid": "X-oO3_JXEwc",
        "title": "KBJ Live Eli05021212 3 2026 (45)"
      },
      {
        "source": "youtube",
        "vid": "x7DLqpEgASk",
        "title": "KBJ Live Eli05021212 3 2026 (44)"
      },
      {
        "source": "youtube",
        "vid": "M214edL6-20",
        "title": "KBJ Live Eli05021212 3 2026 (43)"
      },
      {
        "source": "youtube",
        "vid": "nXJFtjMyRmY",
        "title": "KBJ Live Eli05021212 3 2026 (42)"
      },
      {
        "source": "youtube",
        "vid": "VvnsWfLC25U",
        "title": "KBJ Live Eli05021212 3 2026 (41)"
      },
      {
        "source": "youtube",
        "vid": "kqfSq88ur64",
        "title": "KBJ Live Eli05021212 3 2026 (40)"
      },
      {
        "source": "youtube",
        "vid": "b1S2XK354D0",
        "title": "KBJ Live Eli05021212 3 2026 (39)"
      },
      {
        "source": "youtube",
        "vid": "D-0FhSUgBp4",
        "title": "KBJ Live Eli05021212 3 2026 (38)"
      },
      {
        "source": "youtube",
        "vid": "WgPDwGWkqjM",
        "title": "KBJ Live Eli05021212 3 2026 (37)"
      },
      {
        "source": "youtube",
        "vid": "STZ8Ls9MDSY",
        "title": "KBJ Live Eli05021212 3 2026 (36)"
      },
      {
        "source": "youtube",
        "vid": "jPyHcZZfBOU",
        "title": "KBJ Live Eli05021212 3 2026 (35)"
      },
      {
        "source": "youtube",
        "vid": "FIZ8HFN5WB8",
        "title": "KBJ Live Eli05021212 3 2026 (34)"
      },
      {
        "source": "youtube",
        "vid": "jb4cCGIXY0c",
        "title": "KBJ Live Eli05021212 3 2026 (33)"
      },
      {
        "source": "youtube",
        "vid": "q2vbOi9QRR0",
        "title": "KBJ Live Eli05021212 3 2026 (32)"
      },
      {
        "source": "youtube",
        "vid": "g-uucDJB3Bg",
        "title": "KBJ Live Eli05021212 3 2026 (31)"
      },
      {
        "source": "youtube",
        "vid": "ao_3Tr21P0w",
        "title": "KBJ Live Eli05021212 3 2026 (30)"
      },
      {
        "source": "youtube",
        "vid": "I5TuqmvfCk0",
        "title": "KBJ Live Eli05021212 3 2026 (29)"
      },
      {
        "source": "youtube",
        "vid": "ZG5ZAuG8u3U",
        "title": "KBJ Live Eli05021212 3 2026 (28)"
      },
      {
        "source": "youtube",
        "vid": "J2_W0TonbdQ",
        "title": "KBJ Live Eli05021212 3 2026 (27)"
      },
      {
        "source": "youtube",
        "vid": "Lrm0WCRT-jg",
        "title": "KBJ Live Eli05021212 3 2026 (26)"
      },
      {
        "source": "youtube",
        "vid": "pSI3N1Lvg2U",
        "title": "KBJ Live Eli05021212 3 2026 (25)"
      },
      {
        "source": "youtube",
        "vid": "lEJAwEcuWk4",
        "title": "KBJ Live Eli05021212 3 2026 (24)"
      },
      {
        "source": "youtube",
        "vid": "zqwkiHUccoI",
        "title": "KBJ Live Eli05021212 1 2026 (23)"
      },
      {
        "source": "youtube",
        "vid": "nhpD9K9RX2A",
        "title": "KBJ Live Eli05021212 3 2026 (22)"
      },
      {
        "source": "youtube",
        "vid": "jsskF2epFCM",
        "title": "KBJ Live Eli05021212 3 2026 (21)"
      },
      {
        "source": "youtube",
        "vid": "T3iVE8kI27I",
        "title": "KBJ Live Eli05021212 3 2026 (20)"
      },
      {
        "source": "youtube",
        "vid": "EueAgC-b0hA",
        "title": "KBJ Live Eli05021212 3 2026 (19)"
      },
      {
        "source": "youtube",
        "vid": "Ja0KsGVKybc",
        "title": "KBJ Live Eli05021212 3 2026 (18)"
      },
      {
        "source": "youtube",
        "vid": "Fu6xRI7UrFU",
        "title": "KBJ Live Eli05021212 3 2026 (17)"
      },
      {
        "source": "youtube",
        "vid": "HnJ_HKTHLJ0",
        "title": "KBJ Live Eli05021212 3 2026 (16)"
      },
      {
        "source": "youtube",
        "vid": "h1n_Q5vHmFQ",
        "title": "KBJ Live Eli05021212 3 2026 (15)"
      },
      {
        "source": "youtube",
        "vid": "AhNKthsaZWM",
        "title": "KBJ Live Eli05021212 3 2026 (14)"
      },
      {
        "source": "youtube",
        "vid": "VXwKv5Cbg4o",
        "title": "KBJ Live Eli05021212 3 2026 (13)"
      },
      {
        "source": "youtube",
        "vid": "DLIPZdjUG4A",
        "title": "KBJ Live Eli05021212 3 2026 (12)"
      },
      {
        "source": "youtube",
        "vid": "sYvpSpH4xM8",
        "title": "KBJ Live Eli05021212 3 2026 (11)"
      },
      {
        "source": "youtube",
        "vid": "P6snKx8YkUc",
        "title": "KBJ Live Eli05021212 3 2026 (10)"
      },
      {
        "source": "youtube",
        "vid": "JSrqzTZ9OvQ",
        "title": "KBJ Live Eli05021212 3 2026 (9)"
      },
      {
        "source": "youtube",
        "vid": "-jCqG3otS-g",
        "title": "KBJ Live Eli05021212 3 2026 (8)"
      },
      {
        "source": "youtube",
        "vid": "WWreAp6EfP0",
        "title": "KBJ Live Eli05021212 3 2026 (7)"
      },
      {
        "source": "youtube",
        "vid": "o7Cz_4Apuas",
        "title": "KBJ Live Eli05021212 3 2026 (6)"
      },
      {
        "source": "youtube",
        "vid": "M3yazS9Z0OE",
        "title": "KBJ Live Eli05021212 3 2026 (5)"
      },
      {
        "source": "youtube",
        "vid": "cu1YeOs6Wp4",
        "title": "KBJ Live Eli05021212 3 2026 (4)"
      },
      {
        "source": "youtube",
        "vid": "UbYH8kyZRHE",
        "title": "KBJ Live Eli05021212 3 2026 (3)"
      },
      {
        "source": "youtube",
        "vid": "Z8zWpuMFZ5s",
        "title": "KBJ Live Eli05021212 3 2026 (2)"
      },
      {
        "source": "youtube",
        "vid": "f_z7NMNdEdg",
        "title": "KBJ Live Eli05021212 3 2026 (1)"
      },
      {
        "source": "youtube",
        "vid": "IURP6jXc6jo",
        "title": "KBJ Live Eli05021212 1 2026 (83)"
      },
      {
        "source": "youtube",
        "vid": "Alsh1L_p-kw",
        "title": "KBJ Live Eli05021212 1 2026 (82)"
      },
      {
        "source": "youtube",
        "vid": "16OFK-eKx40",
        "title": "KBJ Live Eli05021212 1 2026 (81)"
      },
      {
        "source": "youtube",
        "vid": "VfWNpA2nTQQ",
        "title": "KBJ Live Eli05021212 1 2026 (80)"
      },
      {
        "source": "youtube",
        "vid": "mFXfoHpLPO0",
        "title": "KBJ Live Eli05021212 1 2026 (79)"
      },
      {
        "source": "youtube",
        "vid": "AsOftxOjPzY",
        "title": "KBJ Live Eli05021212 1 2026 (78)"
      },
      {
        "source": "youtube",
        "vid": "QHJb5lHyb7c",
        "title": "KBJ Live Eli05021212 1 2026 (77)"
      },
      {
        "source": "youtube",
        "vid": "npGjuzlQDLg",
        "title": "KBJ Live Eli05021212 1 2026 (76)"
      },
      {
        "source": "youtube",
        "vid": "dJrBcqQrTyY",
        "title": "KBJ Live Eli05021212 1 2026 (75)"
      },
      {
        "source": "youtube",
        "vid": "WSGR2E1wCUU",
        "title": "KBJ Live Eli05021212 1 2026 (74)"
      },
      {
        "source": "youtube",
        "vid": "vVwQOpbD3v8",
        "title": "KBJ Live Eli05021212 1 2026 (73)"
      },
      {
        "source": "youtube",
        "vid": "VYNy2-Zh-Qg",
        "title": "KBJ Live Eli05021212 1 2026 (72)"
      },
      {
        "source": "youtube",
        "vid": "F_tUhwdgjOs",
        "title": "KBJ Live Eli05021212 1 2026 (71)"
      },
      {
        "source": "youtube",
        "vid": "n7Q_Y6jXwH0",
        "title": "KBJ Live Eli05021212 1 2026 (70)"
      },
      {
        "source": "youtube",
        "vid": "XH_97QKkmM0",
        "title": "KBJ Live Eli05021212 1 2026 (69)"
      },
      {
        "source": "youtube",
        "vid": "k9kviwnSG6Y",
        "title": "KBJ Live Eli05021212 1 2026 (68)"
      },
      {
        "source": "youtube",
        "vid": "kYY-CkkcIus",
        "title": "KBJ Live Eli05021212 1 2026 (67)"
      },
      {
        "source": "youtube",
        "vid": "Alis_SRMnh8",
        "title": "KBJ Live Eli05021212 1 2026 (66)"
      },
      {
        "source": "youtube",
        "vid": "H7C8osIRiJ0",
        "title": "KBJ Live Eli05021212 1 2026 (65)"
      },
      {
        "source": "youtube",
        "vid": "PwM_5A-ArKM",
        "title": "KBJ Live Eli05021212 1 2026 (64)"
      },
      {
        "source": "youtube",
        "vid": "yBnPLYRov-A",
        "title": "KBJ Live Eli05021212 1 2026 (63)"
      },
      {
        "source": "youtube",
        "vid": "rpxuVd0CqBE",
        "title": "KBJ Live Eli05021212 1 2026 (62)"
      },
      {
        "source": "youtube",
        "vid": "D7e1WG-9oy0",
        "title": "KBJ Live Eli05021212 1 2026 (61)"
      },
      {
        "source": "youtube",
        "vid": "niTZaeUrWdI",
        "title": "KBJ Live Eli05021212 1 2026 (60)"
      },
      {
        "source": "youtube",
        "vid": "1OPlqqeY8T8",
        "title": "KBJ Live Eli05021212 1 2026 (59)"
      }
    ],
    "dates": [
      "2026-12-11",
      "2026-12-07",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/6d81250f45df2bc1d67c3210.jpg"
  },
  {
    "id": "mooyoo",
    "name": "金牛奶",
    "platform": "Twitch",
    "archives": 10,
    "clips": [
      {
        "source": "youtube",
        "vid": "zw084w2RZ1g",
        "title": "KBJ | Korean BJ Dance | BJ김우유mooyoo(milkkim123) 娜美比基尼 Nami bikini"
      },
      {
        "source": "youtube",
        "vid": "oi6S6jKhg5I",
        "title": "混剪 | BJ 牛奶 milkkim123 김우유mooyoo sooplive sexy dance | MTG - PISTA TOMA | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "6Pe5HmB6xyw",
        "title": "【milkkim123 金牛奶】高质量 韩国 女主播 bj 热舞"
      },
      {
        "source": "youtube",
        "vid": "u7x5GrwdnYM",
        "title": "KBJ | Korean BJ Dance | BJ김우유mooyoo(milkkim123) 內衣褲披白色罩衫"
      },
      {
        "source": "youtube",
        "vid": "ov16HFKx8og",
        "title": "KBJs dance (mooyoo)"
      },
      {
        "source": "youtube",
        "vid": "M2w9TUH96RQ",
        "title": "Jinniu Nai (김우유 Mooyoo) – Sensual Dance"
      },
      {
        "source": "youtube",
        "vid": "U_1wpXfKqoI",
        "title": "Mooyoo MilkKim — Whistle Dance"
      },
      {
        "source": "youtube",
        "vid": "c99GTKA8bXo",
        "title": "BJ 김우유 mooyoo 202512263 #sooptv #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "0iV2bQpmhl8",
        "title": "260712 대만 TRE 우유 댄스리액션모음 MooYoo  #TRE #김우유 #MooYoo #대만 #牛奶 #팬트리 #Fantrie"
      },
      {
        "source": "youtube",
        "vid": "K7XwmhyiXvs",
        "title": "mooyoo Hilghlight dance"
      },
      {
        "source": "youtube",
        "vid": "1WtcOc3ucNU",
        "title": "BJ 김우유 mooyoo 202512264 #sooptv #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "tAIp3krpMAc",
        "title": "Yumwunsen glass noodles salad with mooyoo  (pork sausage)and chicken"
      },
      {
        "source": "youtube",
        "vid": "agDH7qtDtxY",
        "title": "[ENG SUB] BANGKOK VLOG III: CAFE HOPPING (Bubble in the Forest, MooYoo Rosehouse"
      },
      {
        "source": "youtube",
        "vid": "Q7bHn2IP6PQ",
        "title": "master mooyoo"
      },
      {
        "source": "youtube",
        "vid": "PhHRHje8Xnw",
        "title": "🔴FILIPINO STORE TOUR @ MOOYOO"
      },
      {
        "source": "youtube",
        "vid": "RkyxT-miMWk",
        "title": "Mooyoo Tumee"
      },
      {
        "source": "youtube",
        "vid": "XOIrgFmsLc4",
        "title": "MooYooคาเฟ่นครปฐม ครัวซองต์หอมเนย #ครอบครัวคีตะ #114"
      },
      {
        "source": "youtube",
        "vid": "bQgJUqzWXG4",
        "title": "MooYoo ลงทุน 100 ล้าน นครปฐม l Kongstory"
      },
      {
        "source": "youtube",
        "vid": "AHS_-xcnBEU",
        "title": "mooyoo"
      },
      {
        "source": "youtube",
        "vid": "qXGYsYwhmMY",
        "title": "MooYoo"
      },
      {
        "source": "youtube",
        "vid": "Y0l_URwSsyc",
        "title": "mooyoo"
      },
      {
        "source": "youtube",
        "vid": "_26X249wSKE",
        "title": "Cover.by Ja-Ae ทำงานสุขสันต์ happy working song #mooyoo #disney #coversong"
      },
      {
        "source": "youtube",
        "vid": "g3mIZAiuoRE",
        "title": "🔴RED DEAD REDEMPTION 2 | Mooyoo Gaming - LIVE ke 01"
      },
      {
        "source": "youtube",
        "vid": "n8bOYm2A35g",
        "title": "🔴FAR CRY 5 | Mooyoo Gaming MALMING"
      },
      {
        "source": "youtube",
        "vid": "1hTw2DMTl3w",
        "title": "Her Wish Came True #Mooyoo Mamabol #Jasmine #trending #subscribe"
      },
      {
        "source": "youtube",
        "vid": "RfIvHnYplAA",
        "title": "【mooyoo】 101126  舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "1hIkOGFot8k",
        "title": "【mooyoo】231126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "RVs7vz18aUk",
        "title": "【mooyoo】121126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "LU_m_w0gcFY",
        "title": "【mooyoo】131126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "FOWll-bvCwg",
        "title": "【mooyoo】241126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "L0Efh2fih3k",
        "title": "【mooyoo】 161026 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "88LXUhJVSVQ",
        "title": "【mooyoo】 191026 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "zSaVVSF8Tlk",
        "title": "【mooyoo】021126  舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "bRN0UIpvtJY",
        "title": "【mooyoo】031126  舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "g5wPO2oPy6U",
        "title": "【mooyoo】 151026 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "bcYcAkuKRlg",
        "title": "【mooyoo】 201026 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "2a0oQhZDHQE",
        "title": "【mooyoo】 221026 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "LjGrtu5EGrc",
        "title": "【色狗嗅韓妞】KBJ｜mooyoo(milkkim123) 極限修身舞台熱舞套裝！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "uAZFCKWy45E",
        "title": "BJ mooyoo - 2025.06.30 [4K ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "L26RTH-7Vb8",
        "title": "【色狗嗅韓妞】KBJ｜mooyoo(milkkim123) 深色系高張力舞蹈剪裁！視覺張力全開！高能姿態帶出強烈節奏衝擊！ #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "jlZLWq0BObc",
        "title": "【mooyoo】111126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "KbQiuDeQwVY",
        "title": "【色狗嗅韓妞】KBJ｜mooyoo(milkkim123) 魅力全開！俐落短版連帽衛衣配熱褲搭配高能律動，神仙顏值配魔鬼身材！一秒淪陷的頂級視覺盛宴！ #SOOPTV #KBJ #"
      },
      {
        "source": "youtube",
        "vid": "Jwt1jNa0_aA",
        "title": "【色狗嗅韓妞】KBJ｜mooyoo(milkkim123) 暗黑系高衩開襟熱舞套裝！這份誠意直接破表！舞姿變換讓人眼睛不敢眨！ #SOOPTV #KBJ #sooplive #BJ"
      },
      {
        "source": "youtube",
        "vid": "Bzq0pd_Aufs",
        "title": "【色狗嗅韓妞】KBJ｜mooyoo(milkkim123) 魅力全開精選舞台穿搭！重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #sooplive #BJ #"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/075ad3cc5a27cd7fd3deb022.jpg"
  },
  {
    "id": "dlswldus107",
    "name": "乔智妍",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "youtube",
        "vid": "1CkoDcarwsY",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19 1170〉"
      },
      {
        "source": "youtube",
        "vid": "BGOMMlK8Ijc",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 9 15  알려줄게 feat  설지안〉"
      },
      {
        "source": "youtube",
        "vid": "6aNB9fMuHYI",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19  SUN OR SUCK〉"
      },
      {
        "source": "youtube",
        "vid": "e-J63iOl7pk",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19〉"
      },
      {
        "source": "youtube",
        "vid": "wNXVGxkfnNI",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 9 15  EDM〉"
      },
      {
        "source": "youtube",
        "vid": "oyz633gJg74",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 20〉"
      },
      {
        "source": "youtube",
        "vid": "UmheiP6eAzA",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19  Supernova Love Grav"
      },
      {
        "source": "youtube",
        "vid": "R2s-s5S3PtA",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19 10910〉"
      },
      {
        "source": "youtube",
        "vid": "EyBpr5YCC7g",
        "title": "인지연(dlswldus107) 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "XqSUI_jp8ks",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 9 15〉"
      },
      {
        "source": "youtube",
        "vid": "dx8pQcrra98",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19  너만의 고양이 屬於你自己的貓〉"
      },
      {
        "source": "youtube",
        "vid": "cu_ppE1neAA",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 20  Endure〉"
      },
      {
        "source": "youtube",
        "vid": "IWw6KS5E8dA",
        "title": "korean dance dlswldus107 인지연JYEON"
      },
      {
        "source": "youtube",
        "vid": "NX0icC4nGpU",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 20  Drop the beat〉"
      },
      {
        "source": "youtube",
        "vid": "bfRdwtXNwjw",
        "title": "kbj dlswldus107 korean dance"
      },
      {
        "source": "youtube",
        "vid": "KOWg4TYe-p8",
        "title": "KBJ 인지연 dlswldus107 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "9d5JkTBGDQ8",
        "title": "KBJ 인지연 dlswldus107 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "3ZMfuX1_9gI",
        "title": "dlswldus107 26.11.11"
      },
      {
        "source": "youtube",
        "vid": "DqROiuAc0L8",
        "title": "【色狗嗅韓妞】KBJ｜防禦力全面歸零！dlswldus107 火辣高腰丹寧短褲配吊帶，重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #so"
      },
      {
        "source": "youtube",
        "vid": "MOc3_JU9KL0",
        "title": "dlswldus107千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "XdRf7IVwhSY",
        "title": "#dlswldus107"
      },
      {
        "source": "youtube",
        "vid": "PRPHZhWwAzY",
        "title": "dlswldus107 混剪 Realligator 1080p 60fps"
      },
      {
        "source": "youtube",
        "vid": "5LQbtMw6e48",
        "title": "BJ dlswldus107 260603"
      },
      {
        "source": "youtube",
        "vid": "PQkWoRjrin4",
        "title": "【色狗嗅韓妞】KBJ｜心跳暴擊！dlswldus107 極致貼合曲線運動風剪裁熱舞，極限張力爆發！鏡頭鎖定最精華的高光瞬間！ #SOOPTV #KBJ #sooplive #BJ "
      },
      {
        "source": "youtube",
        "vid": "0c9VO1Yqppg",
        "title": "【色狗嗅韓妞】KBJ｜dlswldus107 深色系高張力舞蹈剪裁！視覺張力全開！高能姿態帶出強烈節奏衝擊！ #SOOPTV #KBJ #sooplive #BJ #soop #s"
      }
    ],
    "dates": [
      "2026-12-17",
      "2026-12-15",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-04",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/c0fb75f8be7c77e5f60143e6.jpg"
  },
  {
    "id": "crazycatsss",
    "name": "在熙",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "youtube",
        "vid": "YuxstsCdNQk",
        "title": "🔥     BJ在熙 流行舞蹈、青春、活力、韵律#热舞#hotdance#绅士"
      },
      {
        "source": "youtube",
        "vid": "tYVkwSg_ArE",
        "title": "混剪 | BJ 在熙 Jaehee 재희 crazycatsss sooplive sexy dance | Dik Work | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "fs_vGVShwJg",
        "title": "在熙 -AF 绝美主播 性感热舞 2024-09-19-6"
      },
      {
        "source": "youtube",
        "vid": "Aj2Jx5Pdk9k",
        "title": "在熙 -AF 绝美主播 性感热舞 2024-09-19-2"
      },
      {
        "source": "youtube",
        "vid": "m2QU_3rlnLw",
        "title": "KBJ Dance crazycatsss #01 | what took you so long (STAGE)"
      },
      {
        "source": "youtube",
        "vid": "nOTYKZdGREo",
        "title": "Watch 4k AfreecaTV Beautiful Korean Girl Dancing BJ similar to 이지은IU 재희 [crazycatsss1] || KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "i1JqxjTEGSk",
        "title": "Korea bj dance ♥crazycatsss♥"
      },
      {
        "source": "youtube",
        "vid": "0V7JQ4FOJaE",
        "title": "재희(crazycatsss) 2"
      },
      {
        "source": "youtube",
        "vid": "kApKi4FpksU",
        "title": "재희(crazycatsss) 3"
      },
      {
        "source": "youtube",
        "vid": "Tr1SGWuRLRM",
        "title": "【色狗嗅韓妞】KBJ｜Crazycatsss 極致黑網誘惑！戰袍快撐不住了，這尺度真的能播嗎？"
      },
      {
        "source": "youtube",
        "vid": "QzwRpADQCHU",
        "title": "재희(crazycatsss) 4"
      },
      {
        "source": "youtube",
        "vid": "wCN218XcreU",
        "title": "재희(crazycatsss) 1"
      },
      {
        "source": "youtube",
        "vid": "8xU_iRWkyss",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 黑色綁帶極限勒肉！深V溢出感挑戰防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop "
      },
      {
        "source": "youtube",
        "vid": "BJRbLVsh7Bw",
        "title": "【色狗嗅韓妞】KBJ｜Crazycatsss 緊身透光平口裙！咬指挑逗X肉感暴走，視覺重力壓迫防禦力直接歸零！"
      },
      {
        "source": "youtube",
        "vid": "tGmqfIRfOkM",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 紅色馬甲極限誘惑！窒息式「重力擠壓」視角，這波誠意色狗看到命都沒了！"
      },
      {
        "source": "youtube",
        "vid": "cEif3SuKzvw",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 極限修身舞台熱舞套裝！誠意滿滿！舞蹈節奏與畫面張力同步飆破極限！ #SOOPTV #KBJ #sooplive #"
      },
      {
        "source": "youtube",
        "vid": "gui8VLLicFY",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 貓耳抹胸極限重力壓迫！超兇巨乳狂野托胸溢出感炸裂、防禦力歸零快走光懸念解禁！ #SOOPTV #KBJ #soop"
      },
      {
        "source": "youtube",
        "vid": "VJ9IrhG9gXY",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 黃色交叉掛脖露胸戰袍重力壓迫炸裂！超兇雙峰水滴鏤空溢出、貓耳扭腰險走光懸念解禁！ #SOOPTV #KBJ #so"
      },
      {
        "source": "youtube",
        "vid": "mNig3AcGOKs",
        "title": "韩国主播 soop afreeca crazycatsss 巨乳大奶少妇抹胸包臀裙裸舞 大秀高清白嫩乳沟大奶福利 全尺度风骚表情翘臀抖奶诱惑 万部定制视频永久更新+Q群199218238"
      },
      {
        "source": "youtube",
        "vid": "emkMnO5VgzA",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 高領胸前大水滴挖空！側腰高衩一路開到胸下 4K無碼解禁 #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "0FcI9TbICKg",
        "title": "【色狗嗅韓妞】KBJ｜心跳暴擊！crazycatsss 甜美純欲粉色荷葉邊抹胸熱舞，視線完全無法移開！極限曲線讓心率瞬間飆升！ #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "cd-wMhG4mWI",
        "title": "【色狗嗅韓妞】KBJ｜心跳暴擊！crazycatsss 純白心機透氣緊身針織衫熱舞，重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "XhqMjZdpFNk",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 魅力全開精選舞台穿搭！誠意滿滿！舞蹈節奏與畫面張力同步飆破極限！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "yOzxR46SYQI",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 挖空緊身衣極限重力壓迫！胸前大走光邊緣，防禦力歸零的肉感暴走精華！"
      },
      {
        "source": "youtube",
        "vid": "udo73SLV9R4",
        "title": "BJ Jaehee (crazycatsss) pink so cute"
      },
      {
        "source": "youtube",
        "vid": "gFKCXNoLmiY",
        "title": "crazycatsss  2024/04/05"
      },
      {
        "source": "youtube",
        "vid": "hi8BWoBHdSU",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 警服平口連身衣極限挖空！側乳南半球溢出快撐破防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soo"
      },
      {
        "source": "youtube",
        "vid": "bKrIOdLFw8o",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 戴上貓耳穿極低胸細肩帶小背心！胸前字母被撐到變形，重力壓迫溢出感震撼全場，差點失控走光！ #SOOPTV #KBJ #sooplive"
      },
      {
        "source": "youtube",
        "vid": "YFDHQUeBo28",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss超緊身平口細肩帶，雪白雙峰地心引力挑戰快撐破了！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "GBSPcpZE2Qk",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 黑色胸前大挖空連身裙核彈級震懾！兩側鏤空細線快撐破的視覺衝擊！"
      },
      {
        "source": "youtube",
        "vid": "ROxlxL1iJ6I",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 花仙子誘惑！這平口衣的極限包覆，防禦力徹底歸零！"
      },
      {
        "source": "youtube",
        "vid": "H4ImGrQHdg8",
        "title": "【色狗嗅韓妞】KBJ｜crazycatsss 寶藍泳裝極限壓迫！深不見底的絕對領域，地心引力挑戰誠意大滿溢！"
      }
    ],
    "dates": [
      "2026-12-14",
      "2026-12-11",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/0b6e3e4dcebc9071f1ccb4c8.jpg"
  },
  {
    "id": "feel0100",
    "name": "阿丽莎",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "youtube",
        "vid": "tvkOK71xoos",
        "title": "아리샤 bj 阿丽莎  舞蹈合集"
      },
      {
        "source": "youtube",
        "vid": "u7xhh5hbPwA",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 3"
      },
      {
        "source": "youtube",
        "vid": "ux9To9DNgtM",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 6"
      },
      {
        "source": "youtube",
        "vid": "ZkVZv_8ebjw",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 22"
      },
      {
        "source": "youtube",
        "vid": "EMjEukDpMf0",
        "title": "AfreecaTV stream 아리샤 (feel0100) - Black Bikini | Samsara"
      },
      {
        "source": "youtube",
        "vid": "4P8m8mx330g",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈 feel0100"
      },
      {
        "source": "youtube",
        "vid": "8U2BjnNNnLc",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 16"
      },
      {
        "source": "youtube",
        "vid": "LEI5MuEnG4M",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 21"
      },
      {
        "source": "youtube",
        "vid": "c6Dm3swN6ws",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 8"
      },
      {
        "source": "youtube",
        "vid": "la_2DMHhbMU",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 19"
      },
      {
        "source": "youtube",
        "vid": "54-M9lskQsk",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 18"
      },
      {
        "source": "youtube",
        "vid": "z2e5jy48vHs",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 17"
      },
      {
        "source": "youtube",
        "vid": "RngHbI0imKY",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 12"
      },
      {
        "source": "youtube",
        "vid": "iRHC2MMil38",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 4"
      },
      {
        "source": "youtube",
        "vid": "yTWHyxU51YI",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 5"
      },
      {
        "source": "youtube",
        "vid": "osslHMLlqb0",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 15"
      },
      {
        "source": "youtube",
        "vid": "3-jGojOhvXs",
        "title": "feel0100  아리샤  BJ 韩国女主播 kbj sexy dance 更多精彩简介"
      },
      {
        "source": "youtube",
        "vid": "Y7P3XDvs8XY",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 11"
      },
      {
        "source": "youtube",
        "vid": "s3PQ_vI8A5k",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 7"
      },
      {
        "source": "youtube",
        "vid": "OHH6uJxuXFg",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100)"
      },
      {
        "source": "youtube",
        "vid": "Tl-CRtWfVLw",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 5"
      },
      {
        "source": "youtube",
        "vid": "SVcD6jU9PJI",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 13"
      },
      {
        "source": "youtube",
        "vid": "gKXWdShtlWo",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 1"
      },
      {
        "source": "youtube",
        "vid": "BQbnxJfi7Uw",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 14"
      },
      {
        "source": "youtube",
        "vid": "DJHECItTQ3o",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 2"
      },
      {
        "source": "youtube",
        "vid": "C5EUh8kuewA",
        "title": "#feel0100 #热舞 #韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "SafNMrWrTw0",
        "title": "Korean Streamer 아리샤 (feel0100) | Black shorts 🏍 Motorcycle Bounce Dance"
      },
      {
        "source": "youtube",
        "vid": "O8Fv0oJKypw",
        "title": "Korean Dance stream 아리샤 (feel0100) || Don't Be Shy 💥"
      },
      {
        "source": "youtube",
        "vid": "qe5vAys9ntw",
        "title": "SOOP Streamer 아리샤 (feel0100) 🦊 \"여우\" Dance Performance"
      },
      {
        "source": "youtube",
        "vid": "vOXbhbU-Iys",
        "title": "Korean stream 아리샤 (feel0100) || like u 💖 Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "ig86CT6Ybv0",
        "title": "Korean BJ 아리샤 (feel0100) || MANIAC 🤪 Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "FW9VUfarKso",
        "title": "Afreecatv BJ 아리샤 (feel0100) || Who's your mama? 💓 Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "vVB54mYoLbk",
        "title": "Korean BJ 아리샤 (feel0100) - My Medicine 💊 Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "rc4MlRg2heY",
        "title": "Afreecatv Dance Cover - BJ 아리샤 (feel0100) ⇉ 이리와봐(Come here)"
      },
      {
        "source": "youtube",
        "vid": "EJhsSah8CVk",
        "title": "KBJ BEST - feel0100 Dance"
      },
      {
        "source": "youtube",
        "vid": "NLII4ahk0io",
        "title": "Korean bj feel0100 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "rIKQmILspXU",
        "title": "Korean BJ[아리샤][阿丽莎][feel0100]Dance Clip210112666259"
      },
      {
        "source": "youtube",
        "vid": "X7-WrqLY2Oc",
        "title": "SoopLive[아리샤][阿丽莎][feel0100]Dance Clip210111618834"
      },
      {
        "source": "youtube",
        "vid": "1Q89RXp61vk",
        "title": "Korean bj dance 05 아리샤 feel0100"
      },
      {
        "source": "youtube",
        "vid": "64R6e833oXE",
        "title": "Kbjhub[아리샤][阿丽莎][feel0100]Dance Clip210103115884"
      },
      {
        "source": "youtube",
        "vid": "6YOrATTHomk",
        "title": "Korean bj dance 10 아리샤 feel0100"
      },
      {
        "source": "youtube",
        "vid": "lu2B0cjLGXQ",
        "title": "Korean bj dance 아리샤 feel0100"
      },
      {
        "source": "youtube",
        "vid": "f2KWZfxa6e4",
        "title": "KbjFree[아리샤][阿丽莎][feel0100]Dance Clip210114356728"
      },
      {
        "source": "youtube",
        "vid": "COBTsPvS53k",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "_DXl23_QVqs",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "ilWLAi0xp4w",
        "title": "feel0100"
      },
      {
        "source": "youtube",
        "vid": "mj3zx4PMdLE",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "evzhO-ltRoU",
        "title": "feel0100"
      },
      {
        "source": "youtube",
        "vid": "vapfcKaG23Q",
        "title": "feel0100"
      },
      {
        "source": "youtube",
        "vid": "7VW-SM61T2Y",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "62SJtgeHleo",
        "title": "kbj feel0100 - l1nk in b1o"
      },
      {
        "source": "youtube",
        "vid": "t5-Z5gVCbyE",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "lnl6aSo1hlU",
        "title": "AfreecaTV 아리샤 (feel0100) || My Medicine 🤪 Highlights"
      },
      {
        "source": "youtube",
        "vid": "Vq037Y30XxU",
        "title": "Ma Baby ▸Korean BJ 아리샤 (feel0100)"
      },
      {
        "source": "youtube",
        "vid": "7kVy105aWOs",
        "title": "feel0100"
      },
      {
        "source": "youtube",
        "vid": "_VyhpaGLQ0o",
        "title": "BJ아리샤 Arisha feel0100"
      },
      {
        "source": "youtube",
        "vid": "GVqjqlv03ss",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "epecT-XSyQY",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "yFAfS7OKviw",
        "title": "Arisha 阿丽莎 feel0100 倒立抖臀 把你摇出来"
      },
      {
        "source": "youtube",
        "vid": "rGjJiHy3zko",
        "title": "feel0100 아리샤 current frame rate problem (2023-10-14 stream)"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-15",
      "2026-12-13",
      "2026-12-09",
      "2026-12-06"
    ],
    "avatar": "https://kkakd.com/media/images/2ec2e58082f5188ba0521b0a.jpg"
  },
  {
    "id": "rlrlvkvk123",
    "name": "冬天",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "youtube",
        "vid": "q4_G7SZMO10",
        "title": "BJ 겨우디 (rlrlvkvk123) - Bikini Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "4Q7GPcYPlT8",
        "title": "BJ 겨우디 (rlrlvkvk123) - Bikini Sexy Twerking Dance 트워킹 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "APLrUFZnv1o",
        "title": "BJ 겨우디 (rlrlvkvk123) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "BhXZ_3y3wxY",
        "title": "BJ 겨우디 (rlrlvkvk123) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "PD1Tuc5yLxo",
        "title": "BJ 겨우디 (rlrlvkvk123) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "3s3etkmOy3c",
        "title": "[BJ KR] @rlrlvkvk123 Sexy & Party Train Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "nESRJSyCVmI",
        "title": "BJ 겨우디 (rlrlvkvk123) - Sexy Dance [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "SUm7f7CQ2G8",
        "title": "kbj winter (bj rlrlvkvk123) dance reaction - Booty Bounce"
      },
      {
        "source": "youtube",
        "vid": "fJu4aRrJaGo",
        "title": "BJ 겨우디 (rlrlvkvk123) - Booty Bounce Twerking 트워킹"
      },
      {
        "source": "youtube",
        "vid": "K_N3ZnmU_fY",
        "title": "【Winter/混剪】摩托摇｜冬天 kyul365 겨우디｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "HKjHlNWx6iQ",
        "title": "【Winter/混剪】BBoom BBoom 뿜뿜｜冬天 kyul365 겨우디｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "eg08zMuGbHk",
        "title": "[BJ KR] @rlrlvkvk123 Motorcycle Dance 🔥"
      },
      {
        "source": "youtube",
        "vid": "nwYs5-0bCVI",
        "title": "rlrlvkvk123  Winter kyul365 冬天 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ "
      },
      {
        "source": "youtube",
        "vid": "kIn7Mm-RuVE",
        "title": "BJ 겨우디 (rlrlvkvk123) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "d6JjfBzI7oA",
        "title": "kbj winter (bj rlrlvkvk123) dance reaction"
      },
      {
        "source": "youtube",
        "vid": "vxegZo_F4v4",
        "title": "Watch Korean BJ Dance 겨울 rlrlvkvk123 - 4K KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "9nTL5QwNAZ0",
        "title": "rlrlvkvk123  Winter kyul365 冬天·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "VySTOoTcEqk",
        "title": "rlrlvkvk123  Winter kyul365 冬天 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "K8OOfBBxanM",
        "title": "겨우디(rlrlvkvk123) 261203 dance"
      },
      {
        "source": "youtube",
        "vid": "l5YmibJd7nY",
        "title": "2026 05 21 겨우디(rlrlvkvk123) soop kbj dance"
      },
      {
        "source": "youtube",
        "vid": "ytqPtYimqUs",
        "title": "Korean bj Winter, kyul365, rlrlvkvk123 dance #kpop #asia #korean #japan #dance #reels"
      },
      {
        "source": "youtube",
        "vid": "NKVazQYLzmI",
        "title": "Korean bj winter_28270, kyul365, rlrlvkvk123, dance #korean #asia #kpop #dance #shorts"
      },
      {
        "source": "youtube",
        "vid": "s5jc4THtSWo",
        "title": "Korean bj dance rlrlvkvk123  Winter kyul365 #kpop #korean #japan #dance #shortvideo"
      },
      {
        "source": "youtube",
        "vid": "4x-4ZQTvbgQ",
        "title": "rlrlvkvk123  Winter kyul365 冬天 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "iHorkyQ2ATA",
        "title": "Korean bj winter_28270, kyul365, rlrlvkvk123, dance #korean #asia #kpop #dance #reels"
      },
      {
        "source": "youtube",
        "vid": "ZBWOwgHEEHU",
        "title": "Korean bj Winter, kyul365, rlrlvkvk123 dance #kpop #asia #korean #japan #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "6760cUb9dpY",
        "title": "Korean bj winter_28270, kyul365, rlrlvkvk123, dance #korean #asia #kpop #dance #reels"
      },
      {
        "source": "youtube",
        "vid": "rl0JR0BUF6w",
        "title": "Korean bj WinterD, kyul365, rlrlvkvk123 dance #kpop #asia #korean #japan #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "I_sgNqyjq9k",
        "title": "Korean bj dance rlrlvkvk123,  Winter, kyul365 #kpop #asia #korean #japan #dance #short"
      },
      {
        "source": "youtube",
        "vid": "j-cxtLOq-tQ",
        "title": "Korean bj dance rlrlvkvk123  Winter kyul365 #kpop #asia #korean #japan #dance #shorts"
      },
      {
        "source": "youtube",
        "vid": "K5Moww23mu4",
        "title": "Korean bj WinterD, kyul365, rlrlvkvk123 dance #kpop #asia #korean #japan #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "xcwKUcecOZA",
        "title": "Korean bj winter_28270, kyul365, rlrlvkvk123, dance #korean #asia #kpop #dance #asian"
      },
      {
        "source": "youtube",
        "vid": "7KRJxo0PkLE",
        "title": "rlrlvkvk123 20260926"
      },
      {
        "source": "youtube",
        "vid": "FWzsoXJeLLY",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 黑色絲綢睡裙極限滑落！深V蕾絲半球溢出防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #so"
      },
      {
        "source": "youtube",
        "vid": "mQalzDiePho",
        "title": "rlrlvkvk123 20251126"
      },
      {
        "source": "youtube",
        "vid": "BHIeF7LEmN0",
        "title": "rlrlvkvk123 20260821"
      },
      {
        "source": "youtube",
        "vid": "6noDC3LVaEk",
        "title": "rlrlvkvk123 20260728"
      },
      {
        "source": "youtube",
        "vid": "9iUzEEhvvpE",
        "title": "rlrlvkvk123 20260502"
      },
      {
        "source": "youtube",
        "vid": "-716d7MfCUw",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 暗黑惡魔裝極限釋放，這深V皮衣根本是視覺核彈！"
      },
      {
        "source": "youtube",
        "vid": "M4X8frCum50",
        "title": "rlrlvkvk123 20260922"
      },
      {
        "source": "youtube",
        "vid": "NHCme7CVyRw",
        "title": "rlrlvkvk123 20260629"
      },
      {
        "source": "youtube",
        "vid": "m5_e0TIhqLo",
        "title": "BJ 겨우디 (rlrlvkvk123) Bed Stream"
      },
      {
        "source": "youtube",
        "vid": "qawGibj_zhg",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 紅色蕾絲透視馬甲短裙布料告急！撩裙瞬間絕對領域全面失守邊緣 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "Ruj0cfA8htM",
        "title": "겨우디 (rlrlvkvk123)"
      },
      {
        "source": "youtube",
        "vid": "kmojhmdKJl8",
        "title": "rlrlvkvk123 20260911"
      },
      {
        "source": "youtube",
        "vid": "AmJwJvWjc10",
        "title": "rlrlvkvk123 20260311"
      },
      {
        "source": "youtube",
        "vid": "tOL591eH6Ps",
        "title": "rlrlvkvk123 20260321"
      },
      {
        "source": "youtube",
        "vid": "WRhXlmtshyw",
        "title": "rlrlvkvk123 20260912"
      },
      {
        "source": "youtube",
        "vid": "fKuHDhxe4kM",
        "title": "rlrlvkvk123 20260717"
      },
      {
        "source": "youtube",
        "vid": "ND161dX8uZ0",
        "title": "rlrlvkvk123 20260815"
      },
      {
        "source": "youtube",
        "vid": "i9UVwek2S-k",
        "title": "rlrlvkvk123 20260404"
      },
      {
        "source": "youtube",
        "vid": "vh0zT9Y4VhI",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 性感女警戰袍拉鍊大開！雙峰溢出「極限壓迫」制服誘惑挑戰！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "vhjRUlj7XI0",
        "title": "rlrlvkvk123 20260731"
      },
      {
        "source": "youtube",
        "vid": "v8w0kXV-UO8",
        "title": "rlrlvkvk123 20261003"
      },
      {
        "source": "youtube",
        "vid": "QGxFpB8jz-w",
        "title": "rlrlvkvk123 20261007"
      },
      {
        "source": "youtube",
        "vid": "jga_QYbBVFM",
        "title": "rlrlvkvk123 20250602"
      },
      {
        "source": "youtube",
        "vid": "oP0TtSP_dCU",
        "title": "겨우디 (rlrlvkvk123)"
      },
      {
        "source": "youtube",
        "vid": "Ai8pyQ20Erg",
        "title": "rlrlvkvk123 20260726"
      },
      {
        "source": "youtube",
        "vid": "WTvMjjA7pBE",
        "title": "rlrlvkvk123 20250716"
      },
      {
        "source": "youtube",
        "vid": "D14TB699uqg",
        "title": "rlrlvkvk123 20260323"
      },
      {
        "source": "youtube",
        "vid": "4eFtEBle2mw",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 交叉上衣下的極致晃動，這份肉感與性感張力誰頂得住？ #SOOPTV #KBJ #sooplive #BJ #soop  #rlrlvkvk123"
      },
      {
        "source": "youtube",
        "vid": "ggQYHOlx4Ms",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 魅力全開精選舞台穿搭！防禦力歸零！高張力姿態讓視覺衝擊直接全開！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "-1HwEQqU8Ws",
        "title": "rlrlvkvk123 20260916"
      },
      {
        "source": "youtube",
        "vid": "QVykMskO-Zw",
        "title": "rlrlvkvk123 20260517"
      },
      {
        "source": "youtube",
        "vid": "-Na0ItIsKso",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 黑色絲綢睡裙側身下盤大失守！極致翹臀蜜桃線溢出防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #so"
      },
      {
        "source": "youtube",
        "vid": "TyJspgRfwJw",
        "title": "張妙格 - 我期待的不是雪『我期待的不是雪 而是有你的冬天，我期待的不是月 而是和你的遇見。』【高音質|動態歌詞Lyrics】♫ I'm not expecting snow"
      },
      {
        "source": "youtube",
        "vid": "NPfeSS65O3o",
        "title": "4K KBJ | rkg8807 | 冬天|女主播/韩国 | Push to Start Noizu, Westend & No/Me | Loop"
      },
      {
        "source": "youtube",
        "vid": "ZJydy5sjD00",
        "title": "4K KBJ | dslwdus017 인지연 | 冬天|女主播/韩国 | Push to Start Noizu, Westend & No/Me | Loop"
      },
      {
        "source": "youtube",
        "vid": "AS4l3KI1EwQ",
        "title": "4K KBJ | dslwdus017 인지연 | 冬天|女主播/韩国 | Push to Start Noizu, Westend & No/Me | Loop"
      },
      {
        "source": "youtube",
        "vid": "cT4qJq-h5L8",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 粉色蕾絲睡衣極限深V！核彈級雙峰重力壓迫溢出，防禦力歸零差點失控走光！ #SOOPTV #KBJ #sooplive"
      },
      {
        "source": "youtube",
        "vid": "ITwQ2seyP5s",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 漆皮愛心肚兜極限重力壓迫！南半球震懾溢出、鏤空短裙肉感暴走，快走光懸念挑戰地心引力！ #SOOPTV #KBJ #sooplive #"
      },
      {
        "source": "youtube",
        "vid": "Mb8lPe61e_w",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 黑色亮面乳膠死庫水！極限緊身肉感挑戰包裹防禦力歸零！"
      },
      {
        "source": "youtube",
        "vid": "uQV9R1BVxVA",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 紅色細肩帶蕾絲睡衣極限深V！手撫胸口的重力壓迫...快撐破的誘惑懸念！"
      },
      {
        "source": "youtube",
        "vid": "9KcOQ7y_6hw",
        "title": "【色狗嗅韓妞】KBJ｜rlrlvkvk123 黑絲絨誘惑！白襯衫下的極限心跳，這肉感衝擊力太頂了！"
      }
    ],
    "dates": [
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-13",
      "2026-12-11",
      "2026-12-09",
      "2026-12-03",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/c3f4108119e2179f0bd79bd1.jpg"
  },
  {
    "id": "yuriyuri413",
    "name": "夏律",
    "platform": "PandaTV",
    "archives": 15,
    "clips": [
      {
        "source": "youtube",
        "vid": "6J8GqMBHBGk",
        "title": "【色狗嗅韓妞】KBJ｜頂級視覺壓迫感！yuriyuri413 惹火網紗拼接深V熱舞服熱舞，身段極致舒展！每一個卡點重音都撼動全場！ #SOOPTV #KBJ #"
      },
      {
        "source": "youtube",
        "vid": "bjHj5LBdHF4",
        "title": "【オリジナル曲】君にだけ、素直じゃない。／夏律【恋愛バラード・Full MV】"
      },
      {
        "source": "youtube",
        "vid": "0ENQgv_0XWY",
        "title": "GCCCG   金夏律所 法律讲座掠影  4月15日"
      },
      {
        "source": "youtube",
        "vid": "ZPm3PggZ9C0",
        "title": "我與我家的GPT 夏律一合作的影片。"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-15",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-09",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/0f2331be93e8e4313f18891f.webp"
  },
  {
    "id": "alswl2208",
    "name": "闵智有",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "-uyX01kyM-g",
        "title": "kbj 민지유 alswl2208 sexydance"
      },
      {
        "source": "youtube",
        "vid": "MLLpekL7Jpo",
        "title": "[BJ KR] @alswl2208 2 Phut Hon Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "qY8WRMBW3aw",
        "title": "민지유(alswl2208) 261207 dance highlight"
      },
      {
        "source": "youtube",
        "vid": "hlM4UOpTu6E",
        "title": "민지유(alswl2208) 261009 dance highlight"
      },
      {
        "source": "youtube",
        "vid": "R5yRyhhhs4M",
        "title": "alswl2208    2026 09 17"
      },
      {
        "source": "youtube",
        "vid": "ipmlHHq2uow",
        "title": "민지유(alswl2208) 261208 dance highlight"
      },
      {
        "source": "youtube",
        "vid": "IxEGg4Sp1dc",
        "title": "white top with black accents - alswl2208"
      },
      {
        "source": "youtube",
        "vid": "C-92-1vLZ7Y",
        "title": "야시시 - NS Yoon-G | dance by alswl2208"
      },
      {
        "source": "youtube",
        "vid": "hGSEcKFA2u4",
        "title": "민지유 (alswl2208)"
      },
      {
        "source": "youtube",
        "vid": "cx0H9j4TF0U",
        "title": "민지유(alswl2208) 261116 dance"
      },
      {
        "source": "youtube",
        "vid": "GAgG2KI5dNo",
        "title": "直播 alswl2208 296970243 서은하♡ 20260908170236 cut merged 1788878129344"
      },
      {
        "source": "youtube",
        "vid": "AVk6ZTA8ylI",
        "title": "直播 alswl2208 295695415 서은하♡ 20260719193353 00 53 36 863 00 57 34 049"
      },
      {
        "source": "youtube",
        "vid": "VPtTpL15uls",
        "title": "Tight Blue Dress - alswl2208"
      },
      {
        "source": "youtube",
        "vid": "8xh82XnvrX0",
        "title": "alswl2208千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "whmIPVzcxRc",
        "title": "alswl2208千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "nOTFLzqMG3A",
        "title": "KBJ 민지유 alswl2208 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "FDkL7M_Kj6k",
        "title": "[4K] motorbike | BJ 민지유 alswl2208"
      },
      {
        "source": "youtube",
        "vid": "f8t6ixPF5WI",
        "title": "《4K》 alswl2208 dance - 〈Live Date 2026-11-6-Super Star"
      },
      {
        "source": "youtube",
        "vid": "OEeGfvrj8O8",
        "title": "KBJ BEST - alswl2208 Dance"
      },
      {
        "source": "youtube",
        "vid": "XNziRUsW7qY",
        "title": "KBJ BEST - alswl2208 Dance"
      },
      {
        "source": "youtube",
        "vid": "QF9DRrWfqW4",
        "title": "Panda Live TV ❤️ 민지유 ❤️ (alswl2208)"
      },
      {
        "source": "youtube",
        "vid": "PCEGfyUkXGk",
        "title": "Pink Corset Top - alswl2208"
      },
      {
        "source": "youtube",
        "vid": "ND-bFQNDprs",
        "title": "[Korean BJ] alswl2208 2025-09-22 Recording - Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "YjYOgab4TjU",
        "title": "KBJ BEST - alswl2208 Dance"
      },
      {
        "source": "youtube",
        "vid": "LesSIzw_jRI",
        "title": "Korean bj alswl2208 02.05.2026"
      },
      {
        "source": "youtube",
        "vid": "omGHIskD5JY",
        "title": "《4K》 alswl2208 dance - 〈Live Date 2026-11-11-Super Star"
      },
      {
        "source": "youtube",
        "vid": "UVH3wmLjGus",
        "title": "Korean bj dance alswl2208"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-08",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/0bd3f26760156b20693f2aef.jpg"
  },
  {
    "id": "dlsgk1763",
    "name": "尤尼娜",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "27OUpNqa7no",
        "title": "【유니나/混剪】摩托摇~｜오토바이 RAIDER｜dlsgk1763 ｜韩国BJ sooptv｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "VgoxRqdsLIU",
        "title": "KBJ 유니나♥ dlsgk1763 sexydance"
      },
      {
        "source": "youtube",
        "vid": "uS5gRDu16kE",
        "title": "【韩舞】【dlsgk1763】 【유니나】火车 sexy dance beauty"
      },
      {
        "source": "youtube",
        "vid": "SVsrBZ97NuY",
        "title": "BJ 유니나♥ dlsgk1763 - 20260506"
      },
      {
        "source": "youtube",
        "vid": "FJCxXVNnyJ4",
        "title": "dlsgk1763 20260924"
      },
      {
        "source": "youtube",
        "vid": "mcFydsfAeGo",
        "title": "dlsgk1763 20261007"
      },
      {
        "source": "youtube",
        "vid": "ai7rfAxgqfo",
        "title": "dlsgk1763 20260618"
      },
      {
        "source": "youtube",
        "vid": "Mx4jS87TA4Q",
        "title": "BJ 유니나♥ dlsgk1763 - 20251225"
      },
      {
        "source": "youtube",
        "vid": "C_EMGbMW0Y8",
        "title": "dlsgk1763 20261002"
      },
      {
        "source": "youtube",
        "vid": "jEnt6ZFXAd4",
        "title": "SOOP 유니나 dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "b0nzm54fz24",
        "title": "dlsgk1763 20260921"
      },
      {
        "source": "youtube",
        "vid": "kokwFAFLppQ",
        "title": "유니나♥ dlsgk1763 Party Train  2024-10-17"
      },
      {
        "source": "youtube",
        "vid": "zrtlsD3aiMo",
        "title": "【KBJ】 dlsgk1763  유니나♥ 20240424   BGM：superstar  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "WwpxA17rChU",
        "title": "BJ 유니나♥ dlsgk1763 - 250128"
      },
      {
        "source": "youtube",
        "vid": "hKxiyDymCx0",
        "title": "dlsgk1763 20261001"
      },
      {
        "source": "youtube",
        "vid": "hln3muWvWOc",
        "title": "유니나(dlsgk1763) 261116 dance"
      },
      {
        "source": "youtube",
        "vid": "bRFUO3dL3-o",
        "title": "유니나♥ dlsgk1763 2026 11 27 20 24 42"
      },
      {
        "source": "youtube",
        "vid": "KMO2Ng9f9mE",
        "title": "BJ 유니나♥ dlsgk1763 - 20251208"
      },
      {
        "source": "youtube",
        "vid": "2eaRva6RYKw",
        "title": "dlsgk1763 20260914"
      },
      {
        "source": "youtube",
        "vid": "kMTPuqkx5FY",
        "title": "【KBJ】 dlsgk1763  유니나♥ 20240605   BGM：Hold Up TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "OArZL0TrlSE",
        "title": "【KBJ】 dlsgk1763  유니나♥ 20240515   BGM：superstar  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "r4SHZtTkj6I",
        "title": "韩国女主播 Korea BJ sooplive dlsgk1763 2026 06 01 210404"
      },
      {
        "source": "youtube",
        "vid": "HusFvzAGxiE",
        "title": "afreecatv 尤妮娜 dlsgk1763 유니나♥️"
      },
      {
        "source": "youtube",
        "vid": "pZVu3kggL90",
        "title": "BJ 유니나♥ dlsgk1763 11-28"
      },
      {
        "source": "youtube",
        "vid": "L7H2K-ZmYaU",
        "title": "dlsgk1763 20241225"
      },
      {
        "source": "youtube",
        "vid": "8fzPVnvS7nI",
        "title": "dlsgk1763 20260612"
      },
      {
        "source": "youtube",
        "vid": "KXmEzd8_JXw",
        "title": "BJ 유니나♥ dlsgk1763 - 20251212"
      },
      {
        "source": "youtube",
        "vid": "G7ZNW9qKKRQ",
        "title": "dlsgk1763 20260617"
      },
      {
        "source": "youtube",
        "vid": "1UQ5ONk2PU0",
        "title": "dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "Zo9uljReg1I",
        "title": "Korean Girl Panda TV  ❤️ 유니나♥ (dlsgk1763) ❤️  #korea"
      },
      {
        "source": "youtube",
        "vid": "XKtbN9FbgNs",
        "title": "dlsgk1763 20260619"
      },
      {
        "source": "youtube",
        "vid": "CN36HN-kyx4",
        "title": "BJ 유니나♥ dlsgk1763 - 0604"
      },
      {
        "source": "youtube",
        "vid": "PeFGok9r_pA",
        "title": "dlsgk1763  20260311  split00"
      },
      {
        "source": "youtube",
        "vid": "AI3IQ7txbFM",
        "title": "유니나 dlsgk1763 - 性感女僕😍 - Booty Bounce"
      },
      {
        "source": "youtube",
        "vid": "vIRIfYPqZWg",
        "title": "dlsgk1763 20260930"
      },
      {
        "source": "youtube",
        "vid": "wSAAhWk-aww",
        "title": "BJ 유니나♥ dlsgk1763 - 0602"
      },
      {
        "source": "youtube",
        "vid": "_Y7aDMeo6j0",
        "title": "dlsgk1763 20260611"
      },
      {
        "source": "youtube",
        "vid": "-MBrL14l6Hw",
        "title": "韩国主播 soop dlsgk1763 风骚巨乳女秘书职业包臀裙裸舞 牛奶湿身大秀乳沟倒奶诱惑 肩带滑落全尺度高清揉胸福利 万部定制视频永久更新+Q群199218238"
      },
      {
        "source": "youtube",
        "vid": "og4rUOGcJqw",
        "title": "韩国女主播 Korea BJ sooplive dlsgk1763 2026 05 27 215407 seg3"
      },
      {
        "source": "youtube",
        "vid": "Flfih_D6b3M",
        "title": "dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "_z5SOjMUgyQ",
        "title": "유니나 dlsgk1763 - 🚑你的小護士已上線😍 - Samsara"
      },
      {
        "source": "youtube",
        "vid": "CG0Neu0mG2M",
        "title": "35 06 dlsgk1763 cut 0"
      },
      {
        "source": "youtube",
        "vid": "C29XkPCBJ7g",
        "title": "Korean bj dlsgk1763 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "3cY2ciD8f38",
        "title": "dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "MtiqSQ29PuQ",
        "title": "BJ 유니나♥ dlsgk1763 - 20251224"
      },
      {
        "source": "youtube",
        "vid": "wFyBwmUjnnA",
        "title": "BJ 유니나♥ dlsgk1763 11-25"
      },
      {
        "source": "youtube",
        "vid": "RnIMbXXN85I",
        "title": "dlsgk1763 20260616"
      },
      {
        "source": "youtube",
        "vid": "6Rg6qB2mNbE",
        "title": "dlsgk1763 20260311 split02"
      },
      {
        "source": "youtube",
        "vid": "OQfJv6734rM",
        "title": "dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "vUG-3W_maMQ",
        "title": "BJ 유니나♥ dlsgk1763 - 0804"
      },
      {
        "source": "youtube",
        "vid": "N21VKxoa678",
        "title": "dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "lc-gLmtxf50",
        "title": "korean dance dlsgk1763"
      },
      {
        "source": "youtube",
        "vid": "L13XPxewpEE",
        "title": "2023 12 25 21 17 dlsgk1763 cut 0"
      },
      {
        "source": "youtube",
        "vid": "O9TJMxmN8PQ",
        "title": "dlsgk1763  20260311 split01"
      },
      {
        "source": "youtube",
        "vid": "YTl1eHuwxUE",
        "title": "dlsgk1763 - 딸기 우유🍓🥛🐄"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-18",
      "2026-12-15",
      "2026-12-14",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/882a7a4c7954d4aabb403fb8.webp"
  },
  {
    "id": "navi04",
    "name": "朵拉米",
    "platform": "SOOP",
    "archives": 10,
    "clips": [
      {
        "source": "youtube",
        "vid": "Ed8YsJsGCC0",
        "title": "【도라미/混剪】摩托摇2 오토바이 RAIDER~｜Dolami navi04 也拉米｜韩国BJ｜AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "B3FcuBtm1nE",
        "title": "【도라미/混剪】摩托摇3 오토바이 RAIDER~｜Dolami navi04 也拉米｜韩国BJ｜AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "RUIsyxV63s0",
        "title": "【도라미/混剪】跳个科目三~｜一笑江湖｜Dolami navi04 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "0sMHSIM3umA",
        "title": "【도라미/混剪】Saxophone Magic~｜一笑江湖｜Dolami navi04 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "g6o4jduw98w",
        "title": "BJ도라미 (navi04) - 2 Phut hon - Korea BJ Sexy dance - 朵拉美 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "RwNVi9GrkW8",
        "title": "【도라미/混剪】Motto Hayaku~｜모또 하야쿠  もっと早く｜Dolami navi04 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "ouiuluaR1S0",
        "title": "【도라미 /混剪】마리오네트 Marionette 提线木偶｜Stellar｜Dolami navi04 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy Dance｜Vi"
      },
      {
        "source": "youtube",
        "vid": "WuJYdU-uGC0",
        "title": "【도라미/混剪】摩托摇 오토바이 RAIDER~｜Dolami navi04 也拉米｜韩国BJ｜AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "sFn1wz4xAXU",
        "title": "【도라미/混剪】Gambare Gambare Senpai ~｜Dolami navi04 朵拉 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy D"
      },
      {
        "source": "youtube",
        "vid": "36QBU34iEZc",
        "title": "KBJToday – KOREANBJ – Navi04 🔥 Beutiful girl sexy dance bj"
      },
      {
        "source": "youtube",
        "vid": "y5lPlr3qC-0",
        "title": "KBJ  도라미   navi04  朵拉米    Sexy bandeau dresst 吊带短裙巨乳诱惑 260324"
      },
      {
        "source": "youtube",
        "vid": "QegSp4G9GDM",
        "title": "Bj 朵拉 Korean BJ Navi04 Sexy Dancing  Sticky Sticky"
      },
      {
        "source": "youtube",
        "vid": "eGHanjATxuM",
        "title": "韩国女主播 BJ 朵拉  Korean BJ Navi04 dancing sexy Wiggle Wiggle"
      },
      {
        "source": "youtube",
        "vid": "pdab1PSdHMc",
        "title": "도라미-navi04-朵拉米-性感极致热舞-KR BJ  Dance"
      },
      {
        "source": "youtube",
        "vid": "B7LXAqWGRVg",
        "title": "【도라미/混剪】Superstar (ANAKIN Bootleg) ~｜Dolami navi04 朵拉 也拉米｜韩国BJ AfreecaTV｜性感热舞 Se"
      },
      {
        "source": "youtube",
        "vid": "aXZWKxOLbZo",
        "title": "류안(navi04) 261115 dance"
      },
      {
        "source": "youtube",
        "vid": "-muHVMi0iZY",
        "title": "navi04 普拉米 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "K3oCHZrnMUQ",
        "title": "KBJ navi04  2025/10/14 #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "esb8YQJC1Us",
        "title": "[1080p] 도라미 (navi04) -  MINO - 몸 Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "ZueY7u2vFo4",
        "title": "navi04  2026 12 12"
      },
      {
        "source": "youtube",
        "vid": "nNJ6G4E53ls",
        "title": "AfreecaTV KBJ 도라미♥ | @navi04"
      },
      {
        "source": "youtube",
        "vid": "nvXhxUtPFZQ",
        "title": "navi04 20240627"
      },
      {
        "source": "youtube",
        "vid": "sFVyYp0SVxY",
        "title": "navi04"
      },
      {
        "source": "youtube",
        "vid": "53KH5FARGaw",
        "title": "Korean BJ Navi04 BJ 朵拉 Dancing in White Shorts UnderB0b"
      },
      {
        "source": "youtube",
        "vid": "gBAJLhaSKR0",
        "title": "AfreecaTV KBJ 도라미♥ | @navi04"
      },
      {
        "source": "youtube",
        "vid": "EVjIxNnzR4o",
        "title": "navi04 20240628"
      },
      {
        "source": "youtube",
        "vid": "aqSDipbanN4",
        "title": "navi04 20240806"
      },
      {
        "source": "youtube",
        "vid": "KRN6Vbyg_7U",
        "title": "【色狗嗅韓妞】KBJ｜navi04 高張力熱舞剪裁造型！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "gWVlPaIoE28",
        "title": "【色狗嗅韓妞】KBJ｜防禦力全面歸零！navi04 純白心機透氣緊身針織衫，鏡頭前極限拉扯！魅惑眼神讓防線瞬間瓦解！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "U_DXdp2FYaE",
        "title": "【KBJ】 navi04  도라미♥ 20240713   BGM：Oppa Virus  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "QvbH8K-tmVQ",
        "title": "【色狗嗅韓妞】KBJ｜navi04 魅力全開精選舞台穿搭！視覺張力全開！高能姿態帶出強烈節奏衝擊！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "zWWYbcU2RWA",
        "title": "navi04 0412"
      },
      {
        "source": "youtube",
        "vid": "4ETAQx50_ss",
        "title": "navi04  20260323"
      },
      {
        "source": "youtube",
        "vid": "KWOudF_febY",
        "title": "navi04"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-13",
      "2026-12-12",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03"
    ],
    "avatar": "https://kkakd.com/media/images/25a463f72229c168a327e7fb.jpg"
  },
  {
    "id": "sunaang",
    "name": "徐娜",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "youtube",
        "vid": "aR387aJqLL0",
        "title": "kbj sunaang sexy bikini model dance 混剪"
      },
      {
        "source": "youtube",
        "vid": "NRkeD0IYXPs",
        "title": "Korean Dance Compilation sunaang"
      },
      {
        "source": "youtube",
        "vid": "f95yj2T17H8",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 6"
      },
      {
        "source": "youtube",
        "vid": "3dPGwpDbUy0",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 4"
      },
      {
        "source": "youtube",
        "vid": "jAKZFroaTMU",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 2"
      },
      {
        "source": "youtube",
        "vid": "2LuDoF7fyAg",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 5"
      },
      {
        "source": "youtube",
        "vid": "7QGYo2bGBfk",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 3"
      },
      {
        "source": "youtube",
        "vid": "CnIEALIlJMc",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 1"
      },
      {
        "source": "youtube",
        "vid": "AL7eTq2oxtk",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 7"
      },
      {
        "source": "youtube",
        "vid": "EiGPN4QYHiY",
        "title": "서나앙 (sunaang)"
      },
      {
        "source": "youtube",
        "vid": "ynXHtf204Gs",
        "title": "Self PR Video [SUNAANG 수냥]"
      },
      {
        "source": "youtube",
        "vid": "PqSeLU84HTA",
        "title": "Triplog/ 1Month 1Trip_BUSAN [SUNAANG 수냥]"
      },
      {
        "source": "youtube",
        "vid": "bXbHNN5eR_c",
        "title": "Triplog/ Holiday travel with mom, 엄마와 함께한 유럽여행  [SUNAANG 수냥]"
      },
      {
        "source": "youtube",
        "vid": "0rYSn2d4b1g",
        "title": "Triplog/ Traveling Germany, 독일 여행기  [SUNAANG 수냥]"
      },
      {
        "source": "youtube",
        "vid": "Ah6uatqT3bk",
        "title": "서나앙(sunaang)"
      },
      {
        "source": "youtube",
        "vid": "LJWoJoLvEWc",
        "title": "Most KBJ Sunaang 서나양 Soop"
      },
      {
        "source": "youtube",
        "vid": "YRPqUyaGwMQ",
        "title": "sunaang 2026 06 30 8"
      },
      {
        "source": "youtube",
        "vid": "0sUWobI_5Og",
        "title": "Triplog/ Visit to Iceland!!,얼음의 땅- 아이슬란드 여행기 [SUNAANG 수냥]"
      },
      {
        "source": "youtube",
        "vid": "t16N0thck_E",
        "title": "KBJ Compilation Sunaang SOOP"
      },
      {
        "source": "youtube",
        "vid": "sUogzZyyOh0",
        "title": "KBJ Korean BJ #soop #sunaang #zexgem"
      },
      {
        "source": "youtube",
        "vid": "5Q0h2-8webM",
        "title": "KBJ Korean BJ #soop #sunaang #2026 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "ontbwNLcn9E",
        "title": "KBJ Korean BJ #soop #sunaang #2026 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "jIutivnNkSM",
        "title": "KBJ sunaang"
      },
      {
        "source": "youtube",
        "vid": "bpjOczbd-HM",
        "title": "서나앙(sunaang)"
      },
      {
        "source": "youtube",
        "vid": "uyaLqMJWCN4",
        "title": "KBJ Korean BJ #soop #sunaang 2026.05.17"
      },
      {
        "source": "youtube",
        "vid": "U2mUymFh7vo",
        "title": "KBJ sunaang"
      },
      {
        "source": "youtube",
        "vid": "DlKKWYe6u4E",
        "title": "KBJ sunaang"
      },
      {
        "source": "youtube",
        "vid": "-SB5TCAMNuM",
        "title": "서나앙 (sunaang)"
      },
      {
        "source": "youtube",
        "vid": "b5tVet3g0ho",
        "title": "서나앙 (sunaang)"
      },
      {
        "source": "youtube",
        "vid": "acc4-s3QDcA",
        "title": "멀리서 봐도 너무 안 괜찮은 블랙핑크 How you like that 일반인 cover | 이게 무슨 댄SUNAANG"
      },
      {
        "source": "youtube",
        "vid": "kvE-UXFEsBo",
        "title": "市乒协 郑州商会高天 vs 西城乒协徐娜 北京市第十二届和谐杯乒乓球比赛总决赛"
      },
      {
        "source": "youtube",
        "vid": "VSZqtFTKGY0",
        "title": "“Baba & I 峇峇与我”  # 23:  Sawaporn Suwankamol  徐娜  (Thailand)"
      },
      {
        "source": "youtube",
        "vid": "x66xGliOaDo",
        "title": "KBJ sunaang"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-09",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03"
    ],
    "avatar": "https://kkakd.com/media/images/685a5f95f965d03df6defbc4.jpg"
  },
  {
    "id": "其她-other",
    "name": "其她",
    "platform": "SOOP",
    "archives": 21,
    "clips": [
      {
        "source": "youtube",
        "vid": "_1nZ8fgQl3E",
        "title": "歐尼醬及其她舞者精彩熱舞"
      },
      {
        "source": "youtube",
        "vid": "3Bx8aIleC44",
        "title": "姑娘突然提出要去小伙家，可家里有其她女人，看小伙怎么急中生智"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-14",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-07",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": ""
  },
  {
    "id": "crystal85",
    "name": "希高",
    "platform": "SOOP",
    "archives": 15,
    "clips": [
      {
        "source": "youtube",
        "vid": "2f_sPv_1tMs",
        "title": "crystal85最近这个妞热舞很带劲儿"
      },
      {
        "source": "youtube",
        "vid": "-oedPDaHPGU",
        "title": "kbj crystal85 2026 11 12"
      },
      {
        "source": "youtube",
        "vid": "XJSzeIScRVE",
        "title": "kbj crystal85 2026 11 12 3"
      },
      {
        "source": "youtube",
        "vid": "rClLUPcjLm8",
        "title": "crystal85 20260103"
      },
      {
        "source": "youtube",
        "vid": "3nq5iro3QjM",
        "title": "Redlight - UNTAPED | dance by crystal85"
      },
      {
        "source": "youtube",
        "vid": "-8Su9717MBA",
        "title": "#crystal85 前辈摇 korean bj 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "nYY0qkfltzQ",
        "title": "kbj crystal85 2026 11 16 5"
      },
      {
        "source": "youtube",
        "vid": "1XfLD0NZc3k",
        "title": "kbj crystal85 2026 11 22 2"
      },
      {
        "source": "youtube",
        "vid": "g1FCjM8zQ0o",
        "title": "kbj crystal85 2026 11 16 6"
      },
      {
        "source": "youtube",
        "vid": "3fdeWw8k3J8",
        "title": "kbj crystal85 2026 11 22 4"
      },
      {
        "source": "youtube",
        "vid": "RQJsdqGrLfg",
        "title": "kbj crystal85 2026 11 22 5"
      },
      {
        "source": "youtube",
        "vid": "ZXNlvA4oqNs",
        "title": "kbj crystal85 2026 11 22 1"
      },
      {
        "source": "youtube",
        "vid": "hRmNMUOA1ds",
        "title": "kbj crystal85 2026 11 22 3"
      },
      {
        "source": "youtube",
        "vid": "N_MbdTMqyTY",
        "title": "2025년 가장 잘나가는 crystal85인치티비 추천순위 TOP10"
      },
      {
        "source": "youtube",
        "vid": "AMB-_yXbtH0",
        "title": "crystal85 20251129"
      },
      {
        "source": "youtube",
        "vid": "QUEhrGcX2CU",
        "title": "crystal85 20251204"
      },
      {
        "source": "youtube",
        "vid": "Jdx5gf5UxdE",
        "title": "crystal85 20251118"
      },
      {
        "source": "youtube",
        "vid": "fFigozp91uQ",
        "title": "crystal85 20251116"
      },
      {
        "source": "youtube",
        "vid": "MdsBr4enO0w",
        "title": "crystal85 2026 11 12 2"
      },
      {
        "source": "youtube",
        "vid": "ilBpV_u6KRk",
        "title": "crystal85 20251012"
      },
      {
        "source": "youtube",
        "vid": "YwDv-GTq9Ew",
        "title": "crystal85 20251103"
      },
      {
        "source": "youtube",
        "vid": "mfO3tWfbng4",
        "title": "crystal85 20251008"
      },
      {
        "source": "youtube",
        "vid": "vkhFOHJzoxc",
        "title": "crystal85 20261019"
      },
      {
        "source": "youtube",
        "vid": "QeSbmpPtJT4",
        "title": "crystal85 20251109"
      },
      {
        "source": "youtube",
        "vid": "Vz1pOrKW71Q",
        "title": "crystal85 20251230"
      },
      {
        "source": "youtube",
        "vid": "wVHduOaQavQ",
        "title": "crystal85 20251009"
      },
      {
        "source": "youtube",
        "vid": "WuTi7QHeFGE",
        "title": "crystal85 20251206"
      },
      {
        "source": "youtube",
        "vid": "blk0YACtaP8",
        "title": "crystal85 2026 10 22"
      },
      {
        "source": "youtube",
        "vid": "ppepFi6KmaY",
        "title": "crystal85 20240119"
      },
      {
        "source": "youtube",
        "vid": "WsqauvGljmw",
        "title": "crystal85 20251020"
      },
      {
        "source": "youtube",
        "vid": "TAq3k0Fn_DE",
        "title": "kbj crystal85 2026 11 12 4"
      },
      {
        "source": "youtube",
        "vid": "byMB0GIpFp4",
        "title": "crystal85 20240205"
      },
      {
        "source": "youtube",
        "vid": "Eobo1-RTdx8",
        "title": "crystal85 20251010"
      },
      {
        "source": "youtube",
        "vid": "gCfMLJInzD0",
        "title": "요즘 인기있는 crystal85인치티비 베스트 Top10 가격 평점 후기 리뷰 총정리!!"
      },
      {
        "source": "youtube",
        "vid": "_ow2PTlm4ek",
        "title": "crystal85 20251018"
      },
      {
        "source": "youtube",
        "vid": "OBFIXzRC6ac",
        "title": "crystal85 2026 11 12 1"
      },
      {
        "source": "youtube",
        "vid": "hnZvj3ZlmDY",
        "title": "crystal85 20251225"
      },
      {
        "source": "youtube",
        "vid": "2BbV2CeFVCE",
        "title": "korean bj dance crystal85"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-15",
      "2026-12-14",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-08",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/9ed19acefc7e77cdf8e43864.jpg"
  },
  {
    "id": "muse77",
    "name": "明珠",
    "platform": "SOOP",
    "archives": 15,
    "clips": [
      {
        "source": "youtube",
        "vid": "u93QNvgsJXg",
        "title": "[BJ KR] @muse77 E.K.U Sexy Hot Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "W5DAcLYp0Ew",
        "title": "Jeux Interdits by Muse77"
      },
      {
        "source": "youtube",
        "vid": "ND1l723dmp8",
        "title": "#MuniiverseMuse77 The beautiful morning of Shimla, India"
      },
      {
        "source": "youtube",
        "vid": "KW7MvRnCJbY",
        "title": "MuniiverseMuse77  Uncovering Marketing's Many Faces"
      },
      {
        "source": "youtube",
        "vid": "JOHYm5eEtb8",
        "title": "#travel MuniiverseMuse77 Unleash its beauty by a peacock in Bird park,  Malaysia"
      },
      {
        "source": "youtube",
        "vid": "GkloQllDfko",
        "title": "#travel MuniiverseMuse77  Bhulbhulaiya, UP, India"
      },
      {
        "source": "youtube",
        "vid": "iPziVYtU9cA",
        "title": "20151005鄭麗君質詢馮明珠院長 違法訪中、假公務真觀光！"
      },
      {
        "source": "youtube",
        "vid": "-N1x2TE1Zs4",
        "title": "【TVBS】「不願造成困擾」　馮明珠請辭北京故宮顧問"
      },
      {
        "source": "youtube",
        "vid": "tGUihKHFhsI",
        "title": "接任新職引爭議 馮明珠向北京故宮請辭 20161004 公視晚間新聞"
      },
      {
        "source": "youtube",
        "vid": "RiHpvOzo-SE",
        "title": "【TVBS】卸任3個月　馮明珠任北京故宮顧問惹議"
      },
      {
        "source": "youtube",
        "vid": "lAtEiHFW6vA",
        "title": "#travel MuniiverseMuse77  Swing in the brink of one hill in Bali"
      },
      {
        "source": "youtube",
        "vid": "6XjGFnMSKWY",
        "title": "20160909寰宇整點新聞》馮明珠火速任職北京故宮 故宮憂洩露機密"
      },
      {
        "source": "youtube",
        "vid": "wBQkN6rntYc",
        "title": "董明珠在北京大学的深度演讲：企业家精神与未来"
      },
      {
        "source": "youtube",
        "vid": "qj_CdH8ANvg",
        "title": "1976 海上明珠 / 北京电影制片厂出品"
      },
      {
        "source": "youtube",
        "vid": "q6AWKwkMHGI",
        "title": "\"翡翠明珠\" 北京記者招待會 幕後 - BTS Beijing Press Conference (3 of 3)"
      },
      {
        "source": "youtube",
        "vid": "i3GuEEp4rFc",
        "title": "南航明珠经济舱旧金山到武汉开箱 China Southern Airline Premium  Economy Class Review (San Francisco to WuHan)"
      },
      {
        "source": "youtube",
        "vid": "oBOGFxgljhY",
        "title": "卸任3月轉任北京故宮顧問 馮明珠惹議 20160909公視晚間新聞"
      },
      {
        "source": "youtube",
        "vid": "7KgwYhNtZG8",
        "title": "婆婆发现沈明珠和李医生约会计划把孩子偷偷抱走#四喜 #童瑶"
      },
      {
        "source": "youtube",
        "vid": "tMGvma40Q1w",
        "title": "「台北故宮」沒邀任顧問 馮明珠聲明沒忘本－民視新聞"
      },
      {
        "source": "youtube",
        "vid": "-yMf040qClk",
        "title": "《我是演说家》-选手演说 董明珠《成功没有你想像的那么难》"
      },
      {
        "source": "youtube",
        "vid": "qT2IimVh9fY",
        "title": "卸任才3月 馮明珠受聘北京故宮顧問 恐洩國寶機密"
      },
      {
        "source": "youtube",
        "vid": "qr0bhJHN3wI",
        "title": "卸任3個月任北京故宮顧問 馮明珠掀議－民視新聞"
      },
      {
        "source": "youtube",
        "vid": "ewb3gSZrRys",
        "title": "起点中巡赛北京明珠站决赛轮精彩赛况来袭！闫盼盼4杆领先，曾瑜、林書林并列第二， 谁能拔得头筹，我们共同期待！"
      },
      {
        "source": "youtube",
        "vid": "fjFJhbtaRkA",
        "title": "前台北故宫博物院长冯明珠，受聘北京故宫顾问，引起观感争议"
      },
      {
        "source": "youtube",
        "vid": "0eLnxvGRmmk",
        "title": "受聘北京故宮顧問惹議! 馮明珠請辭"
      },
      {
        "source": "youtube",
        "vid": "BTVhO8U3YG4",
        "title": "馮明珠受聘北京故宮顧問 引發爭議 20160910 公視晚間新聞"
      },
      {
        "source": "youtube",
        "vid": "9u5PLpjpvRA",
        "title": "明珠台 金融行情 (09:00-09:55) 2023-8-14"
      },
      {
        "source": "youtube",
        "vid": "Vsm5RQnMjps",
        "title": "北京曹家坊民俗旅游村：京郊明珠，魅力之旅 #北京 #曹家坊民俗旅游村 北京史家营乡曹家坊民俗旅游村景区位于房山区史家营乡，拥有丰富的自然景观和深厚的人文底蕴。这里有百瑞谷的秀丽风光、千年古刹瑞云寺"
      },
      {
        "source": "youtube",
        "vid": "t99XToxP3NM",
        "title": "\"翡翠明珠\" 北京記者招待會 - Beijing Press Conference (2 of 3)"
      },
      {
        "source": "youtube",
        "vid": "pwXRGrE4EE8",
        "title": "馮明珠卸任赴中受聘 立委籲馮立即辭職－民視新聞"
      },
      {
        "source": "youtube",
        "vid": "uI2MB6UBAtA",
        "title": "〖明珠台主播：林婷婷💓JackyLin〗《🌹The Unforgettable Charm💘》【明珠台 晚間新聞提要 🌙📰 Pearl News RoundUp Headlines】2025年9月2日"
      },
      {
        "source": "youtube",
        "vid": "3jdh6Wb9W00",
        "title": "接北京故宮挨轟 馮明珠辭顧問"
      },
      {
        "source": "youtube",
        "vid": "lPZV9a0Vdg8",
        "title": "第61期：《因为爱情》词曲作者向董明珠索赔500万"
      },
      {
        "source": "youtube",
        "vid": "9DGmHgyrUJg",
        "title": "馮明珠轉任北京故宮顧問 立委質疑洩密 20160922 公視晚間新聞"
      },
      {
        "source": "youtube",
        "vid": "SumHCo5oeLc",
        "title": "《北京宣言》將成歷史書上的明珠！ #美国大选 #政坛风云 #国际局势 #经济危机 #美元霸权"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-18",
      "2026-12-14",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-06",
      "2026-12-05",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/5db39d04af6dffe2fd2f2c4d.jpg"
  },
  {
    "id": "sjy454562",
    "name": "艺喵",
    "platform": "PandaTV",
    "archives": 14,
    "clips": [
      {
        "source": "youtube",
        "vid": "BIHz3G5DJHI",
        "title": "[BJ KR] @sjy454562 예냥이 Motor Motor Hot Dance🔥 "
      },
      {
        "source": "youtube",
        "vid": "nxyrc5JqY6k",
        "title": "sjy454562 2026 04 13 4"
      },
      {
        "source": "youtube",
        "vid": "nLwcR_h5ndY",
        "title": "sjy454562  20260521"
      },
      {
        "source": "youtube",
        "vid": "pZK7MI81zQc",
        "title": "Your Playlist Just Got a Present  | 4K Dance | sjy454562"
      },
      {
        "source": "youtube",
        "vid": "1dW4C-GEd34",
        "title": "亚特兰大千艺喵舞团的时装秀“浪漫假日”"
      },
      {
        "source": "youtube",
        "vid": "x9f0HnrS7_I",
        "title": "千艺喵舞团马年小聚“亲爱的你呀，来跳个舞吧..”"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-11",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/a9ab9d2854a1f2c29096d42f.jpg"
  },
  {
    "id": "hanalove",
    "name": "韩恩瑟",
    "platform": "PandaTV",
    "archives": 13,
    "clips": [
      {
        "source": "youtube",
        "vid": "FGAKMH_YKE4",
        "title": "hanalove 2分でわかる歯科矯正サービス紹介動画"
      },
      {
        "source": "youtube",
        "vid": "HXhIr0_FQGc",
        "title": "hanaloveをはじめたきっかけ"
      },
      {
        "source": "youtube",
        "vid": "6zKUld44zDU",
        "title": "An experiment-  How You Like That - rearrangement (HanaLove edit)"
      },
      {
        "source": "youtube",
        "vid": "HsZji9KE0jQ",
        "title": "[PENUP] Hall Of Fame of April 2023, @HANALOVE"
      },
      {
        "source": "youtube",
        "vid": "2oEGTBku_U8",
        "title": "hanalove 2026 10 03 3"
      },
      {
        "source": "youtube",
        "vid": "GM1GTFBDi6c",
        "title": "Thats are we ganna do to @PaxtonLoves-Berry if he hurts @HanaLoves-Peach"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-16",
      "2026-12-15",
      "2026-12-13",
      "2026-12-12",
      "2026-12-10",
      "2026-12-08",
      "2026-12-07",
      "2026-12-06",
      "2026-12-04",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/720afa42d09bb3957b6f0b65.jpg"
  },
  {
    "id": "vvkk80",
    "name": "韩碧",
    "platform": "SOOP",
    "archives": 13,
    "clips": [
      {
        "source": "soop",
        "vid": "209323397",
        "title": "[캐치]vvkk80"
      },
      {
        "source": "soop",
        "vid": "209324757",
        "title": "[캐치][剪辑]vvkk80"
      },
      {
        "source": "soop",
        "vid": "209324135",
        "title": "[캐치][剪辑]vvkk80"
      },
      {
        "source": "youtube",
        "vid": "MTdTEU13O1k",
        "title": "#vvkk80 20260613 5"
      },
      {
        "source": "youtube",
        "vid": "mevFI0-66I0",
        "title": "#vvkk80 20260613 9"
      },
      {
        "source": "youtube",
        "vid": "E6CLlFfyEOI",
        "title": "#vvkk80 20260613 7"
      },
      {
        "source": "youtube",
        "vid": "nFBjI7C49wk",
        "title": "#韩碧 #vvkk80 20260613 8"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-15",
      "2026-12-14",
      "2026-12-12",
      "2026-12-09",
      "2026-12-08",
      "2026-12-06",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/52fc1f110bbc34cb7dfdfb1c.jpg"
  },
  {
    "id": "lindao3o",
    "name": "苏夏彬",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "youtube",
        "vid": "aiJQZGR3e3w",
        "title": "lindao3o 서하빈 dance 260412"
      },
      {
        "source": "youtube",
        "vid": "epNerwclK7Q",
        "title": "bj 서 하빈 lindao3o KBJ Dance | Highlight🔥 #pandalive #서하빈 #KBJ"
      },
      {
        "source": "youtube",
        "vid": "fkWcjd9GWrI",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.11.07)"
      },
      {
        "source": "youtube",
        "vid": "K_BffkypuIM",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.10.20)"
      },
      {
        "source": "youtube",
        "vid": "ehaZSKV1_6Y",
        "title": "KBJ-lindao3o - 서하빈 Dance"
      },
      {
        "source": "youtube",
        "vid": "u7Q9jd91cAM",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.6.18)"
      },
      {
        "source": "youtube",
        "vid": "bi-HbWpyXV4",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.10.22)"
      },
      {
        "source": "youtube",
        "vid": "AEIYQOuAYOg",
        "title": "KBJ-lindao3o - 서하빈 Dance"
      },
      {
        "source": "youtube",
        "vid": "jx3POvyGw1k",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.10.27)"
      },
      {
        "source": "youtube",
        "vid": "qPKD1u8OHPM",
        "title": "KBJ lindao3o 서하빈 Dance"
      },
      {
        "source": "youtube",
        "vid": "1JApDkUIWk4",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.11.09)"
      },
      {
        "source": "youtube",
        "vid": "Wg8ch3iVKwo",
        "title": "KBJ-lindao3o - 서하빈 Dance P2 (2026.11.04)"
      },
      {
        "source": "youtube",
        "vid": "EpSNAYlW6YQ",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.09.17)"
      },
      {
        "source": "youtube",
        "vid": "eTWXrJM6nW0",
        "title": "KBJ-lindao3o - 서하빈 Dance"
      },
      {
        "source": "youtube",
        "vid": "cA-Ho-Dp9O4",
        "title": "KBJ-lindao3o - 서하빈 Dance P1 (2026.11.04)"
      },
      {
        "source": "youtube",
        "vid": "w43zcskzYq8",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.6.20)"
      },
      {
        "source": "youtube",
        "vid": "q6Ca0I8eQzI",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.6.19)"
      },
      {
        "source": "youtube",
        "vid": "RD7k__2LovY",
        "title": "KBJ-lindao3o - 서하빈 Dance P1 (2026.11.14)"
      },
      {
        "source": "youtube",
        "vid": "ZpCOdd05l8c",
        "title": "KBJ-lindao3o - 서하빈 Dance P2 (2026.11.14)"
      },
      {
        "source": "youtube",
        "vid": "zzMJByabM7Q",
        "title": "lindao3o 서하빈 dance 260604"
      },
      {
        "source": "youtube",
        "vid": "XuC8eVA3iYk",
        "title": "4K KBJ | lindao3o 침입자 | Twerking Duck | Loop"
      },
      {
        "source": "youtube",
        "vid": "Eho4LRFx85s",
        "title": "서하빈♡（lindao3o）251231 modol"
      },
      {
        "source": "youtube",
        "vid": "EgwKd4U_YBA",
        "title": "lindao3o 2026 05 16"
      },
      {
        "source": "youtube",
        "vid": "OokrlrC--J0",
        "title": "서하빈♡（lindao3o）251231 kokain"
      },
      {
        "source": "youtube",
        "vid": "Dy7gaczlFbc",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "_jDliYSL8Z0",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "htwhduZNXZk",
        "title": "BJ lindao3o  서하빈"
      },
      {
        "source": "youtube",
        "vid": "ptSYQk6-GJw",
        "title": "KBJ  lindao3o"
      },
      {
        "source": "youtube",
        "vid": "nkYCEjIy-MY",
        "title": "서하빈♡lindao3o 251230"
      },
      {
        "source": "youtube",
        "vid": "7u5Hv8dg4Gk",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "j0hLD28rRWw",
        "title": "KBJ Korean BJ #soop #lindao3o #zexgem"
      },
      {
        "source": "youtube",
        "vid": "zEL9iy2Fyfk",
        "title": "서하빈(lindao3o) 1"
      },
      {
        "source": "youtube",
        "vid": "zr4W2rDlumE",
        "title": "KBJ lindao3o"
      },
      {
        "source": "youtube",
        "vid": "nWn9JWyMvuI",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "mEvbrA1PuRI",
        "title": "lindao3o 2026 05 17"
      },
      {
        "source": "youtube",
        "vid": "scCB7gzp6do",
        "title": "서하빈♡lindao3o 251231 ---857"
      },
      {
        "source": "youtube",
        "vid": "079oAxqiiSo",
        "title": "lindao3o 混剪 Ahegao 1080p 60fps"
      },
      {
        "source": "youtube",
        "vid": "2f4oS8PTvyc",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "Iup0p2MsO6I",
        "title": "4K KBJ | lindao3o 침입자 | “Torino” by DJ Carpet | Loop"
      },
      {
        "source": "youtube",
        "vid": "jnmfeusJyMc",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "EXiQdoGg9ZA",
        "title": "서하빈(lindao3o) 2"
      },
      {
        "source": "youtube",
        "vid": "_SbgikmcJe8",
        "title": "KBJ lindao3o"
      },
      {
        "source": "youtube",
        "vid": "Q-QnDEzCCXE",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "9-U52Rml12s",
        "title": "KBJ Korean BJ #soop lindao3o 2026.05.03"
      },
      {
        "source": "youtube",
        "vid": "5K6NwdYnZEE",
        "title": "1:26:00afreecatv lindao3o 2026 03 06 15 15 56 1080p 이노레이블 신입 호텔 모바일 오빠 나 치해떠"
      },
      {
        "source": "youtube",
        "vid": "Ub0VOK9uh2s",
        "title": "KBJ Korean BJ #soop #lindao3o 2026.05.18"
      },
      {
        "source": "youtube",
        "vid": "fm9z5lHYmKc",
        "title": "서하빈♡（lindao3o）251231 wiggle"
      },
      {
        "source": "youtube",
        "vid": "bRgf1-cc5Ng",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "Jw4CGGyXzI8",
        "title": "서하빈♡lindao3o 251225"
      },
      {
        "source": "youtube",
        "vid": "m5TfxWc_ehA",
        "title": "KBJ Korean BJ #soop #lindao3o 2026.05.06"
      },
      {
        "source": "youtube",
        "vid": "0D_FSJVBVFg",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "X46bwdIqSEc",
        "title": "KBJ Korean BJ #soop #lindao3o 2026.05.17"
      },
      {
        "source": "youtube",
        "vid": "JjCTygjstNY",
        "title": "4K KBJ | lindao3o 침입자 | “Raltobike” by RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "tN4a82i7SGE",
        "title": "4K KBJ | lindao3o 침입자 | Torino by DJ Carpet | Loop"
      },
      {
        "source": "youtube",
        "vid": "uc9KT9zN3UU",
        "title": "4K KBJ | lindao3o 침입자 | Torino by DJ Carpet | Loop"
      },
      {
        "source": "youtube",
        "vid": "vfwYhAaSMQc",
        "title": "4K KBJ | lindao3o 침입자 | DJ RR & Sixthema “Raider” | Loop"
      },
      {
        "source": "youtube",
        "vid": "02qpv-RyDMI",
        "title": "4K KBJ | lindao3o 침입자 | “| Raltobike” by RalRal & Juncoc” | Loop"
      },
      {
        "source": "youtube",
        "vid": "Tebs8UHuQL0",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "ymZXOWZyB4Y",
        "title": "4K KBJ | lindao3o 침입자 | DJ RR & Sixthema “Raider” | Loop"
      },
      {
        "source": "youtube",
        "vid": "SO9RiclGsWg",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "VR6adfbgWgg",
        "title": "4K KBJ | lindao3o 침입자 | “Raltobike” by RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "q-_CODS-rn4",
        "title": "4K KBJ | lindao3o 침입자 | Twerking Duck | Loop"
      },
      {
        "source": "youtube",
        "vid": "wuzKuuBdq6E",
        "title": "4K KBJ | lindao3o 침입자 | “Thicc” by OZEO | Loop"
      },
      {
        "source": "youtube",
        "vid": "A83tKeWe54w",
        "title": "4K KBJ | lindao3o 침입자 | “Raltobike” by RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "EwARRwBIzsw",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "3TAYg-7n0iA",
        "title": "4K KBJ | lindao3o 침입자 | “Scandal” by Oner | Loop"
      },
      {
        "source": "youtube",
        "vid": "GyisyiSqeVs",
        "title": "4K KBJ | lindao3o 침입자 | Twerking Duck | Loop"
      },
      {
        "source": "youtube",
        "vid": "_RJDhxyF1EY",
        "title": "4K KBJ | lindao3o 침입자 | (feat. 설지안) Jason & 38SUN Loop | Loop"
      },
      {
        "source": "youtube",
        "vid": "HuiKM12yoPc",
        "title": "4K KBJ | lindao3o 침입자 | “Thicc” by OZEO | Loop"
      },
      {
        "source": "youtube",
        "vid": "cdO8nO2Nv1M",
        "title": "4K KBJ | lindao3o 침입자 | Twerking Duck | Loop"
      },
      {
        "source": "youtube",
        "vid": "-CAUOzCcYGM",
        "title": "4K KBJ | lindao3o 침입자 | “Thicc” by OZEO | Loop"
      },
      {
        "source": "youtube",
        "vid": "z3aQ2GQytv4",
        "title": "4K KBJ | lindao3o 침입자 | DJ RR & Sixthema Raider | Loop"
      },
      {
        "source": "youtube",
        "vid": "zUYoiIjiij0",
        "title": "4K KBJ | lindao3o 침입자 | DJ RR & Sixthema Raider | Loop"
      },
      {
        "source": "youtube",
        "vid": "HeqrHEXVnAo",
        "title": "4K KBJ | lindao3o 침입자 | DJ RR & Sixthema Raider | Loop"
      },
      {
        "source": "youtube",
        "vid": "OE1GdZ2jNQw",
        "title": "4K KBJ | lindao3o 침입자 | Raltobike RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "v_nAcq_Kp6k",
        "title": "4K KBJ | lindao3o 침입자 | Raltobike RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "6cuykDYucbQ",
        "title": "KBJ 서하빈 lindao3o 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "RfiegQimVaY",
        "title": "서하빈♡lindao3o 260124"
      },
      {
        "source": "youtube",
        "vid": "BPpeIcxARo0",
        "title": "서하빈♡lindao3o 251226"
      },
      {
        "source": "youtube",
        "vid": "lSUO2F9qg1Y",
        "title": "서하빈♡lindao3o 251231 EDM3"
      },
      {
        "source": "youtube",
        "vid": "aELse31nB6E",
        "title": "서하빈♡lindao3o 251231 EDM2"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-18",
      "2026-12-16",
      "2026-12-15",
      "2026-12-14",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-07",
      "2026-12-05",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/2333d2aeb8d24bedf26a422d.jpg"
  },
  {
    "id": "yunhee1222",
    "name": "金艺瑟",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "youtube",
        "vid": "hHIQUggQ4gM",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 10 9  HOT〉"
      },
      {
        "source": "youtube",
        "vid": "QpSYd7xDgpM",
        "title": "【깅예솔】Booty Bounce、몸매 Mommae、Redlight #yunhee1222 #yes_top"
      },
      {
        "source": "youtube",
        "vid": "hYXKTziDo-Y",
        "title": "【깅예솔】Booty Bounce、야몽음인 #yunhee1222 #yes_top"
      },
      {
        "source": "youtube",
        "vid": "9XckcBow0-w",
        "title": "【깅예솔】MOMMAE、Booty Bounce、Sakuranbo #yunhee1222 #yes_top"
      },
      {
        "source": "youtube",
        "vid": "j-WRql_BK0U",
        "title": "KBJ-yunhee1222 dance B.B.B"
      },
      {
        "source": "youtube",
        "vid": "99Fvyhuxvms",
        "title": "KBJ-yunhee1222 dance Gambare Gambare Senpai"
      },
      {
        "source": "youtube",
        "vid": "DeMlNNj94lI",
        "title": "KBJ-yunhee1222 dance Hold Up"
      },
      {
        "source": "youtube",
        "vid": "vTlPcpuL2Yw",
        "title": "깅예솔 yunhee1222 20261207 dance2"
      },
      {
        "source": "youtube",
        "vid": "IKjazTCt6gk",
        "title": "Gye-sol Gung yunhee1222 11/12/2026 dance1"
      },
      {
        "source": "youtube",
        "vid": "Y8_2m7THBOY",
        "title": "yunhee1222 dance   〈Live Date 2026 9 18  Like a Cat〉"
      },
      {
        "source": "youtube",
        "vid": "NaF18IK5RHU",
        "title": "깅예솔 yunhee1222 20261207 dance1"
      },
      {
        "source": "youtube",
        "vid": "oSMm5clL99I",
        "title": "아프리카 tv  yunhee1222(깅예솔) Dancing in live! Korean b Dance 한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "n1B31M1Am8k",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 10 9〉"
      },
      {
        "source": "youtube",
        "vid": "ZQXPp9lezQU",
        "title": "BJ 깅돗개 yunhee1222 202509281 #sooptv #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "TbHgFPPg7Nk",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 9 18  LSD〉"
      },
      {
        "source": "youtube",
        "vid": "F6ppxSMa7vs",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 9 18  PIPPI〉"
      },
      {
        "source": "youtube",
        "vid": "f6rAU7bNg2M",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 10 9  Burning Up FIRE〉"
      },
      {
        "source": "youtube",
        "vid": "42kJRAPA0cU",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 10 9  Rum Pum Pum Pum 初智齒〉"
      },
      {
        "source": "youtube",
        "vid": "ohUOKx6QqtM",
        "title": "《4K》  KBJ yunhee1222 dance   〈Live Date 2026 9 18  Martini〉"
      },
      {
        "source": "youtube",
        "vid": "brmFbsrZhEM",
        "title": "BJ 깅돗개 yunhee1222 202509282 #sooptv #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "dsgpwfhnIjs",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV Korean BJ Fable"
      },
      {
        "source": "youtube",
        "vid": "SPol6lALdaA",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "gHcVwGVBRwA",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "2X-6anTl9sA",
        "title": "BJ Ging Yesol(yunhee1222)🔥 sooplive - AfreecaTV Korean BJ Fable"
      },
      {
        "source": "youtube",
        "vid": "UA7OvyXc2CA",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "PPsuJMta4XI",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "TaoDfHHZ_us",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "B_PBKinQ-Ac",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "DxDSHbZd_HA",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "-nYxBkaM-fI",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "rkztOzsLEYM",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "hXhPFkxk_mI",
        "title": "BJ GingYesol(yunhee1222)🔥 sooplive - AfreecaTV KoreanBJ Fable"
      },
      {
        "source": "youtube",
        "vid": "tAGwU_auUAI",
        "title": "BJ Ging-Yesol (yunhee1222)🔥 sooplive - AfreecaTV Korean BJ Fable"
      },
      {
        "source": "youtube",
        "vid": "3Ma52KRIdAM",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "qq8pHWQToqg",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "HiliD8AAfiE",
        "title": "BJ Ging-Yesol (yunhee1222)🔥 sooplive - AfreecaTV Korean BJ Fable"
      },
      {
        "source": "youtube",
        "vid": "Msl4nK-nn1c",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "UmrDX5p2GtY",
        "title": "BJ Ging-Yesol(yunhee1222)🔥 sooplive - AfreecaTV KoreanBJ Fable"
      },
      {
        "source": "youtube",
        "vid": "KmiAXIiROcw",
        "title": "BJ GingYesol(yunhee1222)🔥 sooplive - AfreecaTV KoreanBJ Fable"
      },
      {
        "source": "youtube",
        "vid": "mYQcXrvznMo",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "CnZnnn1Kcac",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "8AkXlja3S4c",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "aie4Q5L4Y3c",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "jw1ZP_IPNGI",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "GCKGTtikYp0",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "2464Q2HFF2s",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "40A8W1wNZd0",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "cUz80lMquy0",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "a9pL_Bcj3o8",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "w0ymoN_Qp9o",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "PozqPUHnrQs",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "yYunLEHi0Rw",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "NTA6Ikk67Oc",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "GejkxgiddsQ",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "rT_GRcc91jE",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "oBHkVYIuJFo",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "-BMsP8lxAX0",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "vJk-fiKtJh4",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "B2zU-GuX94c",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "CulnBZzjy0Y",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "LCeJlZXln1Q",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "yTmMs651weg",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "TlmXYLjllZY",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "yDvYn3Doe8w",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "Gsu5Oixu8xQ",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "0R7FTsr3p30",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "qtpDY58-N6I",
        "title": "sooplive 🎵 金艺瑟💗yunhee1222💗깅예솔 🎵 理想型身材 | 跳的真好看 🌟情趣短裙🌟黑丝露臀"
      },
      {
        "source": "youtube",
        "vid": "txFE2xIxT5M",
        "title": "KBJ 깅예솔 261017 [yunhee1222]"
      },
      {
        "source": "youtube",
        "vid": "4lONX21RoOU",
        "title": "깅예솔(yunhee1222) - Superstar [2025.09.06]"
      },
      {
        "source": "youtube",
        "vid": "QizPgGi7Ihs",
        "title": "BJ 깅예솔 yunhee1222 여캠 highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "jDDqPSkGsOY",
        "title": "BJ 깅예솔 yunhee1222 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "rj2eLvt_gZA",
        "title": "KBJ 깅예솔 yunhee1222 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "1NYoCuSYHQc",
        "title": "KBJ 깅예솔 yunhee1222 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "tU_IXaYNxtY",
        "title": "yunhee1222 2026-12-16"
      },
      {
        "source": "youtube",
        "vid": "vm8rfcyOKMA",
        "title": "afreecatv yunhee1222 2026 07 10 13 20 31 1080p 나도 멋있는 챔프해야지"
      },
      {
        "source": "youtube",
        "vid": "NC1Y9bj-Zv4",
        "title": "KBJ Ging Yesol yunhee1222 Female Streamer Highlight"
      },
      {
        "source": "youtube",
        "vid": "yaKVvY6z-dw",
        "title": "AF yunhee1222 2024 08 21 170930"
      },
      {
        "source": "youtube",
        "vid": "sKG3LvH9Nfw",
        "title": "깅예솔(yunhee1222) - Hold Up [2025.09.06]"
      },
      {
        "source": "youtube",
        "vid": "-eXw7tCueKg",
        "title": "깅예솔(yunhee1222) - Pink Venom [2025.09.06]"
      },
      {
        "source": "youtube",
        "vid": "Che2h4hJPAQ",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-18",
      "2026-12-17",
      "2026-12-16",
      "2026-12-13",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-07",
      "2026-12-05",
      "2026-12-04"
    ],
    "avatar": "https://kkakd.com/media/images/cd66578c7f04772a74aca932.jpg"
  },
  {
    "id": "beraicecream",
    "name": "宥罗",
    "platform": "PandaTV",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "QY2CS_tIJHU",
        "title": "[BJ KR] @beraicecream Kokain Dance🔥 "
      },
      {
        "source": "youtube",
        "vid": "BiBQYDuElNI",
        "title": "beraicecream 20260820"
      },
      {
        "source": "youtube",
        "vid": "7uG9S99dl7Y",
        "title": "beraicecream 20260815"
      },
      {
        "source": "youtube",
        "vid": "ODbg_7-OWCI",
        "title": "panda beraicecream"
      },
      {
        "source": "youtube",
        "vid": "0VHrjmrLpaA",
        "title": "beraicecream 20260819"
      },
      {
        "source": "youtube",
        "vid": "ZEZbt7EBHxA",
        "title": "pandalive ikan live AF beraicecream 2026-06-28 #pandaclass #pandalive #jinricp #"
      },
      {
        "source": "youtube",
        "vid": "xv93ibrRF4M",
        "title": "beraicecream 20260806"
      },
      {
        "source": "youtube",
        "vid": "WVpROsfV-uQ",
        "title": "huohuastudio 20261028 085512 beraicecream"
      },
      {
        "source": "youtube",
        "vid": "ohQjz4RnMII",
        "title": "huohuastudio youtube 20261028 085513 beraicecream"
      },
      {
        "source": "youtube",
        "vid": "6BabDrtvm3s",
        "title": "beraicecream 2026 04 11 3"
      },
      {
        "source": "youtube",
        "vid": "mh6PgBkVBek",
        "title": "panda beraicecream"
      },
      {
        "source": "youtube",
        "vid": "aENcP4-BFHA",
        "title": "beraicecream 20260801"
      },
      {
        "source": "youtube",
        "vid": "ARHTNWy297U",
        "title": "beraicecream 20260901"
      },
      {
        "source": "youtube",
        "vid": "M3wvpz1qrMA",
        "title": "beraicecream 20260927"
      },
      {
        "source": "youtube",
        "vid": "X0eyErfSdqA",
        "title": "beraicecream 20260816"
      },
      {
        "source": "youtube",
        "vid": "GID5A-Hkorw",
        "title": "beraicecream 11/17/2026 1"
      },
      {
        "source": "youtube",
        "vid": "00coqGfvkKs",
        "title": "beraicecream 20260923"
      },
      {
        "source": "youtube",
        "vid": "u8evj2BsJvg",
        "title": "beraicecream 20260825"
      },
      {
        "source": "youtube",
        "vid": "EcUaS0F-N2g",
        "title": "beraicecream 2026 09 23 1"
      },
      {
        "source": "youtube",
        "vid": "nHXCmJ4KrfU",
        "title": "huohuastudio youtube 20261028 085511 beraicecream"
      },
      {
        "source": "youtube",
        "vid": "vhvk6AA7Wms",
        "title": "pandalive ikan live AF beraicecream 2026-06-29 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "IC9JXmKXP5M",
        "title": "beraicecream 20260929"
      },
      {
        "source": "youtube",
        "vid": "f1ehY7NKi9E",
        "title": "beraicecream 20260922"
      },
      {
        "source": "youtube",
        "vid": "S7-0A9Wl7iM",
        "title": "beraicecream 20260823"
      },
      {
        "source": "youtube",
        "vid": "nQYApsi71ZY",
        "title": "【色狗嗅韓妞】KBJ｜beraicecream 絲滑細肩帶緞面睡衣風！完全停不下來！高能卡點與肢體律動天衣無縫！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "H0uNw965kuw",
        "title": "beraicecream 20260830"
      },
      {
        "source": "youtube",
        "vid": "DvKqxlw3FS0",
        "title": "beraicecream 20260811"
      },
      {
        "source": "youtube",
        "vid": "G_DPLUXqiWo",
        "title": "beraicecream 20260730"
      },
      {
        "source": "youtube",
        "vid": "HcJg6C553BM",
        "title": "【色狗嗅韓妞】KBJ｜溢出感太犯規！beraicecream 鏡頭近距離鎖定，血槽瞬間清空！每一個轉身都讓人倒抽一口氣！ #SOOPTV #KBJ #sooplive #BJ #soop"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-18",
      "2026-12-16",
      "2026-12-14",
      "2026-12-12",
      "2026-12-10",
      "2026-12-09",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/042f3401789c9b859c34c997.jpg"
  },
  {
    "id": "dbzala",
    "name": "蔡思安",
    "platform": "PandaTV",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "pTUYs2PpDac",
        "title": "#dbzala #새봄ღ 超长热舞，看点十足！"
      },
      {
        "source": "youtube",
        "vid": "uNd8wouPKp0",
        "title": "새봄 (dbzala) 261115 dance"
      },
      {
        "source": "youtube",
        "vid": "ysW5oKTFJmM",
        "title": "【KBJ】 dbzala♡ #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcas"
      },
      {
        "source": "youtube",
        "vid": "7zDo8SXnamY",
        "title": "【KBJ】 dbzala♡  #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodca"
      },
      {
        "source": "youtube",
        "vid": "Jy5BJbgYSyQ",
        "title": "【KoreanBJ】♡dbzala #pandalive #korean #dance #pandaclass #jcrew #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "pIejzoDo3vQ",
        "title": "dbzala  2025/10/14 #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "zF9Sgx8Zezg",
        "title": "【KBJ】새봄♡dbzala,갓세희♡godsehee,갓세희♡godsehee,지연e♡0qqqq0q,하니니♡bumzi98 Spider Man Cos Dance&Lookbook"
      },
      {
        "source": "youtube",
        "vid": "UQGWWEC8udA",
        "title": "KBJ dbzala 舞蹈切片"
      },
      {
        "source": "youtube",
        "vid": "GANRXWwGnU4",
        "title": "Korean BJ dbzala"
      },
      {
        "source": "youtube",
        "vid": "r6Lam8bIVHA",
        "title": "dbzala   2026 12 16"
      },
      {
        "source": "youtube",
        "vid": "XL6g2uV7K5A",
        "title": "Dbzala no music"
      },
      {
        "source": "youtube",
        "vid": "p-5fD6eeo9g",
        "title": "【色狗嗅韓妞】KBJ｜頂級視覺壓迫感！dbzala 深色系高張力舞蹈剪裁熱舞，絕美弧線無懈可擊！鏡頭聚焦每一個動態微表情！ #SOOPTV #KBJ #soop"
      },
      {
        "source": "youtube",
        "vid": "SG6wWNmOSlg",
        "title": "【色狗嗅韓妞】KBJ｜dbzala CK運動內衣極限誘惑！神級肉感熱舞＋窒息式擠壓視角，這波誠意色狗看到窒息！"
      },
      {
        "source": "youtube",
        "vid": "ngnwVA3w7Dg",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 深色系高張力舞蹈剪裁！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #s"
      },
      {
        "source": "youtube",
        "vid": "dMPz3se7rak",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 金屬鍊比基尼極限高衩！側腰全空防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soopk"
      },
      {
        "source": "youtube",
        "vid": "xaDBCyg9WDY",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 墨綠戰袍展現極致誘惑！這身材曲線太犯規，熱舞挑戰地心引力"
      },
      {
        "source": "youtube",
        "vid": "FXW1B9kFiHM",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 深色系高張力舞蹈剪裁！溢出感太犯規！近距離捕捉心跳加速的精彩瞬間！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "4pTnlP41bWg",
        "title": "Dbzala - train"
      },
      {
        "source": "youtube",
        "vid": "a0xQfb03Pvw",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 深色系高張力舞蹈剪裁！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "1IOHfgq5kaY",
        "title": "Gujarati live mix djsong db zala DJ #newvideo #viral #gujarat@DbZala-ci6ur #india #song"
      },
      {
        "source": "youtube",
        "vid": "m50IoCCwPNU",
        "title": "【KBJ】 dbzala  새봄ღ  20240830  BGM：Push Up&Sicko Mode  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "u6Fo4AQhNuE",
        "title": "【KBJ】 dbzala  새봄ღ 20240602   BGM：L*** Is A Bad Word TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "nOgPWlLwrI0",
        "title": "dbzala 2026 05 10"
      },
      {
        "source": "youtube",
        "vid": "-QMh6boHMZs",
        "title": "韩国女主播 Korea BJ dbzala 2025 08 16 202311 seg1"
      },
      {
        "source": "youtube",
        "vid": "T9_UIivDv8E",
        "title": "【KBJ】 dbzala  새봄ღ  20241010  BGM：SHAUN  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "UwPatuz8C6s",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 黑絲內衣極限誘惑！這份震撼的肉感與晃動，誰頂得住？ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr #dbzala"
      },
      {
        "source": "youtube",
        "vid": "K1evBE0irKA",
        "title": "#dbzala #새봄ღ  泳装比基尼展示 夏日泳装购买建议"
      },
      {
        "source": "youtube",
        "vid": "KnTiApFGfAQ",
        "title": "韩国女主播 Korea BJ dbzala 2025 08 18 222102 seg1"
      },
      {
        "source": "youtube",
        "vid": "opvo4uWhGC0",
        "title": "panda dbzala 0307"
      },
      {
        "source": "youtube",
        "vid": "UnUk9eE3CTk",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 純白蕾絲細肩帶內衣極限深V！微醺跪坐雪白半球快掉出防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soopk"
      },
      {
        "source": "youtube",
        "vid": "XkwEUp8Cses",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 馬戲團風格漆皮抹胸連體衣極限重力壓迫！超兇巨乳狂野撫胸溢出感炸裂、防禦力歸零快走光懸念解禁！ #SOOPTV #KBJ #sooplive #B"
      },
      {
        "source": "youtube",
        "vid": "7Y-wWAsmX9g",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 無肩帶黑色內衣託高托胸！手捧深溝肉感暴走，防禦力歸零差點失控走光！ #SOOPTV #KBJ #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "acPMMAOM8wc",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 極致修身蜜桃瑜珈緊身褲！防禦力歸零！高張力姿態讓視覺衝擊直接全開！ #SOOPTV #KBJ #sooplive #BJ #soop #soop"
      },
      {
        "source": "youtube",
        "vid": "jMkH97ft6eU",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 高張力熱舞剪裁造型！防禦力歸零！高張力姿態讓視覺衝擊直接全開！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "61vIu2cVV1s",
        "title": "【色狗嗅韓妞】KBJ｜dbzala超透視蕾絲馬甲爆乳，若隱若現危險邊緣快走光了！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "f2T-elAYwCk",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 超激短版帽兜運動內衣，地心引力挑戰快撐破的視覺衝擊！精華熱舞 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "mAiCvcxf5jY",
        "title": "【色狗嗅韓妞】KBJ｜dbzala黑色蕾絲馬甲極限深V！手遮不住的滿溢感...差點集體防禦力歸零！"
      },
      {
        "source": "youtube",
        "vid": "bVtMZgFYacA",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 極限平口挑戰！溢出感與超短熱褲的完美視覺衝擊！"
      },
      {
        "source": "youtube",
        "vid": "hYYBolIHKqk",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 黑色挖空毛衣極限深V！胸前布料撐到變形，溢出感暴走挑戰防線歸零！"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20",
      "2026-12-18",
      "2026-12-16",
      "2026-12-14",
      "2026-12-07",
      "2026-12-06",
      "2026-12-04",
      "2026-12-03",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/acba8273400998cab2c2c60e.jpg"
  },
  {
    "id": "kxxm1uu",
    "name": "单荷娜",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "youtube",
        "vid": "KUH71GgzpJ4",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "jjDe_bZg_hc",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "tzFP-6Lia1g",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "i_nj4faK7PQ",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "QaRJL1DjEJs",
        "title": "BJ 단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "s4n5x47nRfA",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "6-_KDL8LkMU",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "oN8CSS0vElg",
        "title": "BJ 단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "UVfOg5jQweg",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
      },
      {
        "source": "youtube",
        "vid": "E8aicavkH8s",
        "title": "BJ 단하나 (kxxm1uu) - Twerk Shake Drop Repeat [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "Vk67lrrFCNo",
        "title": "kxxm1uu 2"
      },
      {
        "source": "youtube",
        "vid": "yhmL255giGA",
        "title": "kxxm1uu  20260511"
      },
      {
        "source": "youtube",
        "vid": "0Qw6xhoSTGU",
        "title": "Redlight - UNTAPED | dance by kxxm1uu"
      },
      {
        "source": "youtube",
        "vid": "hhxAd_eZ_s8",
        "title": "단하나(kxxm1uu) 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "rxnXIEiQr1E",
        "title": "huohuastudio 20261029 090001 kxxm1uu"
      },
      {
        "source": "youtube",
        "vid": "J6UQPm89XC8",
        "title": "kxxm1uu 20260906"
      },
      {
        "source": "youtube",
        "vid": "xPu3twWVD_w",
        "title": "【色狗嗅韓妞】KBJ｜溢出感太犯規！kxxm1uu 鏡頭近距離鎖定，地表最強律動！極致柔軟身段展現極限美感！ #SOOPTV #KBJ #sooplive #B"
      },
      {
        "source": "youtube",
        "vid": "Nhmfs8CIKkE",
        "title": "【色狗嗅韓妞】KBJ｜kxxm1uu 若隱若現透光薄紗罩衫造型！極限張力爆發！鏡頭鎖定最精華的高光瞬間！ #SOOPTV #KBJ #sooplive #BJ "
      },
      {
        "source": "youtube",
        "vid": "2K0Bp0f95KM",
        "title": "kxxm1uu 20260923"
      },
      {
        "source": "youtube",
        "vid": "46roPp6HiCE",
        "title": "kxxm1uu 20260718"
      },
      {
        "source": "youtube",
        "vid": "ORdVS62NxzE",
        "title": "kxxm1uu 20260709"
      },
      {
        "source": "youtube",
        "vid": "0YPkhMl-_8Q",
        "title": "kxxm1uu 20260917"
      },
      {
        "source": "youtube",
        "vid": "k2d1N8Ur4S8",
        "title": "huohuastudio 20261029 090002 kxxm1uu"
      },
      {
        "source": "youtube",
        "vid": "2pUuL3-3uHs",
        "title": "kxxm1uu 20260716"
      },
      {
        "source": "youtube",
        "vid": "EyO2g48uFCg",
        "title": "kxxm1uu 20260721"
      },
      {
        "source": "youtube",
        "vid": "WLaax4ap9-s",
        "title": "kxxm1uu 20260828"
      },
      {
        "source": "youtube",
        "vid": "DL6oqpDd8Ts",
        "title": "kxxm1uu 20260904"
      },
      {
        "source": "youtube",
        "vid": "qw4zzBIiIZA",
        "title": "kxxm1uu 20260929"
      },
      {
        "source": "youtube",
        "vid": "CLTNvJt5vqw",
        "title": "kxxm1uu 20260811"
      },
      {
        "source": "youtube",
        "vid": "WxD5ObMGZYc",
        "title": "kxxm1uu 20260820"
      },
      {
        "source": "youtube",
        "vid": "5bEvZg-G9So",
        "title": "kxxm1uu 20260903"
      },
      {
        "source": "youtube",
        "vid": "6vqlFsgjVrQ",
        "title": "kxxm1uu 20261011"
      },
      {
        "source": "youtube",
        "vid": "DAPQYaW2Qco",
        "title": "kxxm1uu 20260707"
      },
      {
        "source": "youtube",
        "vid": "R6eCdCE3tjY",
        "title": "kxxm1uu 20260602"
      },
      {
        "source": "youtube",
        "vid": "igD7mxyLOhI",
        "title": "kxxm1uu 20260601"
      },
      {
        "source": "youtube",
        "vid": "uH4ILuNgKqw",
        "title": "kxxm1uu 20260824"
      },
      {
        "source": "youtube",
        "vid": "EpunLV9qbzM",
        "title": "kxxm1uu 20260724"
      },
      {
        "source": "youtube",
        "vid": "xhojyb2Dzus",
        "title": "kxxm1uu 20260808"
      },
      {
        "source": "youtube",
        "vid": "VyMuJ1j3DDQ",
        "title": "kxxm1uu 20260921"
      },
      {
        "source": "youtube",
        "vid": "jPo3HbIrRPk",
        "title": "kxxm1uu 20260928"
      },
      {
        "source": "youtube",
        "vid": "9zf70jjPh2Y",
        "title": "kxxm1uu 20260706"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-17",
      "2026-12-15",
      "2026-12-14",
      "2026-12-10",
      "2026-12-09",
      "2026-12-07",
      "2026-12-06",
      "2026-12-04",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/6261fa7c0af2d819b481b411.webp"
  },
  {
    "id": "gksapdlf",
    "name": "明辉",
    "platform": "SOOP",
    "archives": 10,
    "clips": [
      {
        "source": "youtube",
        "vid": "HeM_lg1LFrY",
        "title": "sexy korean bj 한빛 gksapdlf 25 04 25"
      },
      {
        "source": "youtube",
        "vid": "wNBPZJbgc3o",
        "title": "홀드업 AfreecaTV BJ Korean Girl ♥한빛 (gksapdlf) Sexy Cover"
      },
      {
        "source": "youtube",
        "vid": "AhfZs33Ab4c",
        "title": "gksapdlf"
      },
      {
        "source": "youtube",
        "vid": "eDpef633PBY",
        "title": "gksapdlf 26.11.12 #KBJ #dance"
      },
      {
        "source": "youtube",
        "vid": "Mf3v3LdLPmQ",
        "title": "한빛이♥   킥드럼베이스 AfreecaTV Kpop Girls ♥한빛 (gksapdlf)"
      },
      {
        "source": "youtube",
        "vid": "3EwEFUBAXas",
        "title": "Wu Zetian - Skin Music 武则天 皮肤大厅音乐 《神器·明辉仪》/《世间永宁》｜王者荣耀 Honor of Kings Original G"
      },
      {
        "source": "youtube",
        "vid": "L-wPMpT8VgA",
        "title": "明辉宣传片0616"
      },
      {
        "source": "youtube",
        "vid": "-mShD6KX7UI",
        "title": "世界这么大，新加坡宵夜传奇，明辉田鸡粥，深夜吃榴莲，粤语中字幕2026-6-9"
      },
      {
        "source": "youtube",
        "vid": "OmL7u--SonY",
        "title": "🇸🇬新加坡生活 | 横扫必吃榜!米其林推荐!!打卡超火超多人的明辉田鸡粥!!! 真的这么好吃?! Unmissable Singapore food you h"
      },
      {
        "source": "youtube",
        "vid": "Nfn2RiCt68A",
        "title": "武则天至尊皮【神器•明辉仪】【峡谷日记one】"
      },
      {
        "source": "youtube",
        "vid": "5uqocftzgYs",
        "title": "kbj  gksapdlf"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-17",
      "2026-12-15",
      "2026-12-14",
      "2026-12-12",
      "2026-12-11",
      "2026-12-06",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/2eca98b80a0f5f1e5d40fc3a.jpg"
  },
  {
    "id": "moto7272",
    "name": "露雅",
    "platform": "PandaTV",
    "archives": 10,
    "clips": [
      {
        "source": "youtube",
        "vid": "ziICv5jrd4k",
        "title": "Korean BJ PandaLive moto7272 Dance (Close-Up Clips) | Ep.01"
      },
      {
        "source": "youtube",
        "vid": "kXZ_QA2VC0g",
        "title": "KBJ #MOTO7272 20261102 HENTAI"
      },
      {
        "source": "youtube",
        "vid": "aIAqh6H0pcw",
        "title": "KBJ #MOTO7272 20261102 PARTY TRAIN"
      },
      {
        "source": "youtube",
        "vid": "3o3e-tlBAwc",
        "title": "KBJ Korean BJ #panda #moto7272 2026.05.16"
      },
      {
        "source": "youtube",
        "vid": "Awaj-QG6YZQ",
        "title": "KBJ #MOTO7272 20261102 こなた達でアッーウッウッイネイネ"
      },
      {
        "source": "youtube",
        "vid": "2qfi2CBhecY",
        "title": "KBJ #MOTO7272 20261102 #2"
      },
      {
        "source": "youtube",
        "vid": "KC7Ilzp7aPk",
        "title": "KBJ #MOTO7272 20261102 MR CHU"
      },
      {
        "source": "youtube",
        "vid": "2YwNgvxW-2I",
        "title": "KBJ Korean BJ #panda #moto7272 2026.05.19"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-19",
      "2026-12-18",
      "2026-12-14",
      "2026-12-13",
      "2026-12-12",
      "2026-12-08",
      "2026-12-05",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/948085424366e5d6d590b71e.jpg"
  },
  {
    "id": "hachu87",
    "name": "夏秋",
    "platform": "PandaTV",
    "archives": 9,
    "clips": [
      {
        "source": "youtube",
        "vid": "0PrAgGPi3No",
        "title": "2023 北京 陈允斌 直播 夏秋换季，防湿为重 20260703"
      },
      {
        "source": "youtube",
        "vid": "bofRW2_Il5E",
        "title": "北京宰相(毛泽东与周恩来)（10）陕北来的老棉袄；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "391eFetld2I",
        "title": "付夏秋然 (2001) Fu Xiaqiuran 北京 UB TF 2016 CHN Junior Nationals, Luoyang"
      },
      {
        "source": "youtube",
        "vid": "qRwBemalTb4",
        "title": "热点时评（1811）纽约时报评论：北京对“习特会”高度评价，但现实情况更为复杂；作者：大卫·皮尔森；播讲：夏秋年"
      },
      {
        "source": "youtube",
        "vid": "Vy7UWxImNMQ",
        "title": "付夏秋然 (2001) Fu Xiaqiuran 北京 BB TF 2016 CHN Junior Nationals, Luoyang"
      },
      {
        "source": "youtube",
        "vid": "Tknhrtxe5qM",
        "title": "北京宰相(毛泽东与周恩来)（04）傅作义朝圣西柏坡；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "qc_0xj7MZxQ",
        "title": "北京宰相(毛泽东与周恩来)（21）张闻天蒙羞 周恩来受辱；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "9K124iIFxGY",
        "title": "20250423 北京 直播 人参不如五谷，2026夏秋粥方 20260424"
      },
      {
        "source": "youtube",
        "vid": "NVaAMVLo2Fw",
        "title": "夏秋之恋！北京三里屯银杏大道美景醉人：翠绿梧桐依傍金黄银杏"
      },
      {
        "source": "youtube",
        "vid": "AXM233y5u3A",
        "title": "中国对决-北京3·19政变始末(5)“将军后代合唱团”莅临重庆；胡锦涛安排卧底密切监视陈昊苏；作者：向阳；播讲：夏秋年"
      },
      {
        "source": "youtube",
        "vid": "ZOQ942VJeV0",
        "title": "重阳兵变(11)北京广州 未雨绸缪（华龙种🐲代理宰相 四人帮寒心凄凉）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "mhs3zDmzV_c",
        "title": "重阳兵变(16)地方刮台风🌀风源在北京（毛泽东想要善终 叶剑英大奸似忠？）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "SaB971C97XM",
        "title": "北京宰相(毛泽东与周恩来)（03）傅冬菊谒见周老师；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "3728OExfMJ8",
        "title": "我的回忆（70）作者：张国焘；播讲：夏秋年；第七篇：五个月的监狱生活；第二章：受军法审判（下）"
      },
      {
        "source": "youtube",
        "vid": "VuAtlWWpAEI",
        "title": "北京宰相(毛泽东与周恩来)（01）红色特工总司令；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "l1r3QlYVdoA",
        "title": "北京宰相(毛泽东与周恩来)（22）需要精神自我调节；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "FJP3KzDJm8A",
        "title": "北京宰相(毛泽东与周恩来) 序二：周恩来和他的六位母亲👩；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "YRUzgnKdKio",
        "title": "重阳兵变(69)北京最后的夜晚🌚（一弹未发兵不血刃🩸一网打尽不留后患🕸️）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "nUCZRKNa0X0",
        "title": "北京宰相(毛泽东与周恩来)（12）中南海楹联；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "eC3FHEWw0Ws",
        "title": "北京宰相(毛泽东与周恩来)（32）朝鲜事变 毛周点将；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "szWYZzeFQI4",
        "title": "我的回忆（20）作者：张国焘；播讲：夏秋年；第二篇：中国共产党的诞生；第二章：北京小组的组成"
      },
      {
        "source": "youtube",
        "vid": "InuetUW9LvU",
        "title": "我的回忆（12）作者：张国焘；播讲：夏秋年；第一篇：生长于革命动乱之中；第八章：为维护北大而奋斗"
      },
      {
        "source": "youtube",
        "vid": "E2fR337dzTk",
        "title": "北京宰相(毛泽东与周恩来)（02）秦皇再世 定都何处；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "-YYsGyBseKs",
        "title": "我的回忆（10）作者：张国焘；播讲：夏秋年；第一篇：生长于革命动乱之中；第七章：五四运动（上）"
      },
      {
        "source": "youtube",
        "vid": "2A1jv56JKy4",
        "title": "毛泽东私人医生回忆录(76)江青得势；作者：李志绥；播讲：夏秋年"
      },
      {
        "source": "youtube",
        "vid": "JAkM89ibE3k",
        "title": "我的回忆（72）作者：张国焘；播讲：夏秋年；第七篇：五个月的监狱生活；第三章：狱中的见闻与苦思（下）"
      },
      {
        "source": "youtube",
        "vid": "0kRokTJSsk4",
        "title": "重阳兵变(66)兵临中南海之二2⃣️（一场血腥🩸兵变揭开序幕）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "mFVfY6hIXJg",
        "title": "我的回忆（74）作者：张国焘；播讲：夏秋年；第八篇：孙中山北上及逝世；第一章：党内对孙北上的争执（下）"
      },
      {
        "source": "youtube",
        "vid": "ptdlxNz7QsI",
        "title": "我的回忆（77）作者：张国焘；播讲：夏秋年；第八篇：孙中山北上及逝世；第二章：国民党在北京的政治会议（下）"
      },
      {
        "source": "youtube",
        "vid": "gp-p_pYMbS0",
        "title": "我的回忆（64）作者：张国焘；播讲：夏秋年；第六篇：国共合作的发展；第四章：国共初期的纠纷（上）"
      },
      {
        "source": "youtube",
        "vid": "Spxxxc-Cyvc",
        "title": "重阳兵变(49)江青赴大寨“安家落户”（十八条好汉 十八颗青松🌲）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "6fOOczayVmk",
        "title": "重阳兵变(43)北大、清华，世纪糟蹋（北京是毛的落魄伤心地）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "-Qs_UhN_Zgw",
        "title": "北京宰相(毛泽东与周恩来)（19）妙解“空前绝后”；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "DzEhCXX4HbA",
        "title": "重阳兵变(60)张、姚、王各施杀手锏（斗则进，更上层楼；不斗则亡，当阶下囚）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "QYZ4eAfVnTw",
        "title": "北京宰相(毛泽东与周恩来)（15）重用高岗是着妙棋；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "6FYKKfe9fU8",
        "title": "重阳兵变(30)🈶️恩🈚️怨，不共戴天（前党魁惨死在党的生日🎂）作者:京夫子;播讲:夏秋年;"
      },
      {
        "source": "youtube",
        "vid": "lMoPFvQL6mA",
        "title": "北京宰相(毛泽东与周恩来)（05）周恩来重塑君臣关系；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "JhEPKafqH_s",
        "title": "北京宰相(毛泽东与周恩来)（27）江青上书陈情；作者：京夫子；播讲：夏秋年；"
      },
      {
        "source": "youtube",
        "vid": "YM17YcwyhHM",
        "title": "重阳兵变(10)箩里挑瓜🍉选总理（九门提督打横炮 拥立娘娘表忠心❤️）作者:京夫子;播讲:夏秋年;"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-18",
      "2026-12-16",
      "2026-12-15",
      "2026-12-12",
      "2026-12-11",
      "2026-12-09",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/cb85bcfe1299a7af79920223.jpg"
  },
  {
    "id": "kirby226",
    "name": "杏子",
    "platform": "PandaTV",
    "archives": 9,
    "clips": [
      {
        "source": "youtube",
        "vid": "-gQ9uDkSLWM",
        "title": "[BJ KR] @kirby226 Motor Motor Hot Dance🔥 "
      },
      {
        "source": "youtube",
        "vid": "BbfJ2Kqki4I",
        "title": "살구 (kirby226)"
      },
      {
        "source": "youtube",
        "vid": "TXi8CVURXak",
        "title": "살구 (kirby226)"
      },
      {
        "source": "youtube",
        "vid": "mzA_A3aHdH8",
        "title": "살구 (kirby226)"
      },
      {
        "source": "youtube",
        "vid": "iLgAtDy2hmc",
        "title": "【 B J  から 杏子さんへ🎁2023 】＃2267 [ Happy Birthday  ] by 杏子  を🎊  ✳️8/10は いつまでもセクシーな 杏子"
      },
      {
        "source": "youtube",
        "vid": "PtK5RoXIcSE",
        "title": "【 B J  から 杏子さんへ 🎁🎼 】＃1336 [  DISTANCIA  ～この胸の約束～  ] by 杏子  を🎊  ✳️本日 8 月 10日は、杏子さ"
      },
      {
        "source": "youtube",
        "vid": "bxepb2Q4pG0",
        "title": "【体操】大島杏子 2008年北京五輪 床運動"
      },
      {
        "source": "youtube",
        "vid": "-rBl7-7xtRk",
        "title": "【 B J  から 杏子さんへ🎁2024 】🍸2666 [  シンガプーラ  ] by 杏子  を🇲🇾🤝🇸🇬　✳️🌅人生を忘れそうな　このアジアの片すみより 8"
      },
      {
        "source": "youtube",
        "vid": "dOjHF3Z62eI",
        "title": "北京二环里学区小平房杏子灰墙面和红橡木楼梯（七）"
      },
      {
        "source": "youtube",
        "vid": "Zy-P7Ljo0So",
        "title": "大島杏子 現役最後の演技 【女子体操】"
      },
      {
        "source": "youtube",
        "vid": "xKrDvzsehdE",
        "title": "杏子『彼方へ...』"
      },
      {
        "source": "youtube",
        "vid": "u5l-qdsjA78",
        "title": "鶯歌老街・陶藝體驗 ｜ 哈日杏子＊台灣GO ❤ ＜ハーリー杏子＊台湾GO＞｜ 第 1 回"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-12",
      "2026-12-11",
      "2026-12-10",
      "2026-12-09",
      "2026-12-08",
      "2026-12-07",
      "2026-12-04",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/408c827c40caf4ef2f08aa7d.jpg"
  },
  {
    "id": "gpgpgpgpgpgp",
    "name": "罗琳娜",
    "platform": "SOOP",
    "archives": 7,
    "clips": [
      {
        "source": "youtube",
        "vid": "vnUAaJwDYMs",
        "title": "[BJ KR] @gpgpgpgpgpgp Come Back Down Sexy Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "LLYQO3rdX6g",
        "title": "Korean BJ 直播 gpgpgpgpgpgp 러블리나♥"
      },
      {
        "source": "youtube",
        "vid": "KCl4HiN8LCo",
        "title": "Korean BJ gpgpgpgpgpgp ♥"
      },
      {
        "source": "youtube",
        "vid": "2SAHni7Zw0M",
        "title": "BJ 러블리나♥ (gpgpgpgpgpgp) Dance #8"
      },
      {
        "source": "youtube",
        "vid": "hI19uspx3rs",
        "title": "BJ Lovely-Na♥ (gpgpgpgpgpgp) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "Be06WoM5jyI",
        "title": "BJ 더블리나♥ (gpgpgpgpgpgp) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "Y8KjekT2ZJU",
        "title": "BJ 러블리나♥ (gpgpgpgpgpgp) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "1yYeQb6A_sQ",
        "title": "BJ 러블리나♥ (gpgpgpgpgpgp) Dance #5"
      },
      {
        "source": "youtube",
        "vid": "ltipX9hKaL8",
        "title": "BJ 러블리나♥ (gpgpgpgpgpgp) Dance #4"
      },
      {
        "source": "youtube",
        "vid": "OogNlRJbs7E",
        "title": "BJ 더블리나♥ (gpgpgpgpgpgp) Dance #7"
      },
      {
        "source": "youtube",
        "vid": "dbHFELXu3Mo",
        "title": "gpgpgpgpgpgp 20251127"
      },
      {
        "source": "youtube",
        "vid": "ebhQ45EF27g",
        "title": "gpgpgpgpgpgp 20251002"
      },
      {
        "source": "youtube",
        "vid": "ulj51ksqeMQ",
        "title": "gpgpgpgpgpgp 20250806"
      },
      {
        "source": "youtube",
        "vid": "zmMZBSiomtk",
        "title": "BJ 러블리나♥ (gpgpgpgpgpgp) Dance #2"
      },
      {
        "source": "youtube",
        "vid": "k21Wculh1A4",
        "title": "Gpgpgpgpgpgp"
      },
      {
        "source": "youtube",
        "vid": "TVWY27zuSt4",
        "title": "gpgpgpgpgpgp 20251014"
      },
      {
        "source": "youtube",
        "vid": "rhHvIJEDsuo",
        "title": "gpgpgpgpgpgp 20251020"
      },
      {
        "source": "youtube",
        "vid": "_YktLtmjUjo",
        "title": "gpgpgpgpgpgp 20251022"
      },
      {
        "source": "youtube",
        "vid": "mxuB4vyz418",
        "title": "gpgpgpgpgpgp 20251012"
      },
      {
        "source": "youtube",
        "vid": "agTZUPnrqck",
        "title": "gpgpgpgpgpgp 20251202"
      },
      {
        "source": "youtube",
        "vid": "er7vxS5gpCE",
        "title": "gpgpgpgpgpgp 20251221"
      },
      {
        "source": "youtube",
        "vid": "5sI5sG57o9Y",
        "title": "gpgpgpgpgpgp 20251213"
      },
      {
        "source": "youtube",
        "vid": "a8YjPEF0qzk",
        "title": "gpgpgpgpgpgp 20251112"
      },
      {
        "source": "youtube",
        "vid": "JG75lKZFwIU",
        "title": "gpgpgpgpgpgp 20260710"
      },
      {
        "source": "youtube",
        "vid": "JVg8fpYxGZo",
        "title": "gpgpgpgpgpgp 20250318"
      },
      {
        "source": "youtube",
        "vid": "Bo2F8UbejtI",
        "title": "gpgpgpgpgpgp 20260105"
      },
      {
        "source": "youtube",
        "vid": "uE59oS2sNPE",
        "title": "gpgpgpgpgpgp 20260328"
      },
      {
        "source": "youtube",
        "vid": "B_chAZP8zpc",
        "title": "gpgpgpgpgpgp 20251007"
      },
      {
        "source": "youtube",
        "vid": "BLzQGMaynto",
        "title": "gpgpgpgpgpgp 20251216"
      },
      {
        "source": "youtube",
        "vid": "WowZvFA1vKQ",
        "title": "罗琳娜 gpgpgpgpgpgp RAIDER（混剪）1080p 60fps"
      },
      {
        "source": "youtube",
        "vid": "nEMeH4CVzjw",
        "title": "gpgpgpgpgpgp 20260717"
      },
      {
        "source": "youtube",
        "vid": "JwB6NBTJ07U",
        "title": "gpgpgpgpgpgp 20260906"
      },
      {
        "source": "youtube",
        "vid": "J6kil98DPhw",
        "title": "Black Tie Optional, Bunny Ears Required 🐰| 4K Dance | gpgpgpgpgpgp"
      },
      {
        "source": "youtube",
        "vid": "MSVfl9IduKw",
        "title": "gpgpgpgpgpgp 20260117"
      }
    ],
    "dates": [
      "2026-12-18",
      "2026-12-15",
      "2026-12-13",
      "2026-12-09",
      "2026-12-05",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/5e5d11cb0ccd4441be5f23bd.jpg"
  },
  {
    "id": "haumpa",
    "name": "恩帕",
    "platform": "Twitch",
    "archives": 7,
    "clips": [
      {
        "source": "youtube",
        "vid": "-oMuwabkHUw",
        "title": "하음파    Twitch  Haumpah #dance #korea #bikini 2026  09 13"
      },
      {
        "source": "youtube",
        "vid": "ME9stsX-jAg",
        "title": "Haumpa  #korean #dance #sexy    20260816"
      },
      {
        "source": "youtube",
        "vid": "pxJiJwyrryw",
        "title": "Haumpa sexy dance 20260620"
      },
      {
        "source": "youtube",
        "vid": "md1i4wMm6Oc",
        "title": "Haumpa sexy dance 20260328"
      },
      {
        "source": "youtube",
        "vid": "nhvpDCAuat0",
        "title": "Haumpa  #korean #dance #sexy    20260816"
      },
      {
        "source": "youtube",
        "vid": "ta5KQdX8iLM",
        "title": "BJ 하음파 (haumpah) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "LH8Z99Vh8X4",
        "title": "Haumpa #dance #twitch  20260703"
      },
      {
        "source": "youtube",
        "vid": "Z9X7tjF3x7Q",
        "title": "하음파(haumpah) dance 2026 10 30 #9"
      },
      {
        "source": "youtube",
        "vid": "aJiUyIAD6iA",
        "title": "BJ 하음파 (haumpah) Dance #36"
      },
      {
        "source": "youtube",
        "vid": "Bx92-NrPD1k",
        "title": "BJ 하음파 (haumpah) Dance #35"
      },
      {
        "source": "youtube",
        "vid": "SU9bIrWv_2s",
        "title": "BJ 하음파 (haumpah) Dance #34"
      },
      {
        "source": "youtube",
        "vid": "Ida4oBdBu5k",
        "title": "BJ 하음파 (haumpah) Dance #33"
      },
      {
        "source": "youtube",
        "vid": "ry2WdlvaRKU",
        "title": "BJ 하음파 (haumpah) Dance #32"
      },
      {
        "source": "youtube",
        "vid": "0BU8asKimj0",
        "title": "BJ 하음파 (haumpah) Dance #31"
      },
      {
        "source": "youtube",
        "vid": "UnEwZA413j4",
        "title": "BJ 하음파 (haumpah) Dance #30"
      },
      {
        "source": "youtube",
        "vid": "kpdXKj75MlM",
        "title": "BJ 하음파 (haumpah) Dance #29"
      },
      {
        "source": "youtube",
        "vid": "D4m4hV43wpY",
        "title": "BJ 하음파 (haumpah) Dance #28"
      },
      {
        "source": "youtube",
        "vid": "r8SYkOWmbg0",
        "title": "BJ 하음파 (haumpah) Dance #27"
      },
      {
        "source": "youtube",
        "vid": "a0DTcniTb9c",
        "title": "BJ 하음파 (haumpah) Dance #26"
      },
      {
        "source": "youtube",
        "vid": "WhUqV8JoG3Y",
        "title": "BJ 하음파 (haumpah) Dance #25"
      },
      {
        "source": "youtube",
        "vid": "l7x4MUAAx1w",
        "title": "BJ 하음파 (haumpah) Dance #23"
      },
      {
        "source": "youtube",
        "vid": "Lqi6YtXRAik",
        "title": "BJ 하음파 (haumpah) Dance #21"
      },
      {
        "source": "youtube",
        "vid": "do-EWqmQUCE",
        "title": "BJ 하음파 (haumpah) Dance #16"
      },
      {
        "source": "youtube",
        "vid": "PNEb581fAeU",
        "title": "BJ 하음파 (haumpah) Dance #17"
      },
      {
        "source": "youtube",
        "vid": "vcUr4ZCJod4",
        "title": "BJ 하음파 (haumpah) Dance #15"
      },
      {
        "source": "youtube",
        "vid": "BoFTScGjyGQ",
        "title": "BJ 하음파 (haumpah) Dance #14"
      },
      {
        "source": "youtube",
        "vid": "AJLB0n7YbjA",
        "title": "BJ 하음파 (haumpah) Dance #13"
      },
      {
        "source": "youtube",
        "vid": "AcvAW5uinW8",
        "title": "BJ 하음파 (haumpah) Dance #12"
      },
      {
        "source": "youtube",
        "vid": "PWjkE6-VtFI",
        "title": "BJ 하음파 (haumpah) Dance #13"
      },
      {
        "source": "youtube",
        "vid": "mDOns-OQPEM",
        "title": "BJ 하음파 (haumpah) Dance #11"
      },
      {
        "source": "youtube",
        "vid": "WbCoURNqIno",
        "title": "haumpah_276301832_하음파_🔥🔥🔥KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "UfGaAChsH3Q",
        "title": "twitch 하음파 haumpah dance 12/20 42"
      },
      {
        "source": "youtube",
        "vid": "-PQPR4PZFbc",
        "title": "twitch 하음파 haumpah dance 43"
      },
      {
        "source": "youtube",
        "vid": "_T-duUuPsGI",
        "title": "twitch 하음파 haumpah dance 42"
      },
      {
        "source": "youtube",
        "vid": "rY_wEkzXq7o",
        "title": "twitch 하음파 haumpah dance 12/15 41"
      },
      {
        "source": "youtube",
        "vid": "XgTRFWPGUkU",
        "title": "twitch 하음파 haumpah dance 12/15 40"
      },
      {
        "source": "youtube",
        "vid": "a-PiaseXd30",
        "title": "twitch 하음파 haumpah dance 12/15 39"
      },
      {
        "source": "youtube",
        "vid": "RnVuvQVMSys",
        "title": "twitch 하음파 haumpah dance 12/15 38"
      },
      {
        "source": "youtube",
        "vid": "p1Ft7txzJto",
        "title": "twitch 하음파 haumpah dance 12/15 37"
      },
      {
        "source": "youtube",
        "vid": "HzIBenE4FsY",
        "title": "twitch 하음파 haumpah dance 12/15 36"
      },
      {
        "source": "youtube",
        "vid": "FT6qrPZArAQ",
        "title": "twitch 하음파 haumpah dance 35"
      },
      {
        "source": "youtube",
        "vid": "Jg-Y6HH2dTI",
        "title": "twitch 하음파 haumpah dance 34"
      },
      {
        "source": "youtube",
        "vid": "IiYOr_oNoo0",
        "title": "twitch 하음파 haumpah dance 33"
      },
      {
        "source": "youtube",
        "vid": "CA6ymEQGdUU",
        "title": "twitch 하음파 haumpah dance 32"
      },
      {
        "source": "youtube",
        "vid": "E4BS1GH7G1s",
        "title": "twitch 하음파 haumpah dance 31"
      },
      {
        "source": "youtube",
        "vid": "BGWzd4w0UOM",
        "title": "twitch 하음파 haumpah dance 12/10 30"
      },
      {
        "source": "youtube",
        "vid": "o0Mihbtxcvg",
        "title": "twitch 하음파 haumpah dance 12/10 29"
      },
      {
        "source": "youtube",
        "vid": "hjomqv88GOo",
        "title": "twitch 하음파 haumpah dance 28"
      },
      {
        "source": "youtube",
        "vid": "ls-nGbAnC1Y",
        "title": "twitch 하음파 haumpah dance 27"
      },
      {
        "source": "youtube",
        "vid": "DzKbHjuoih4",
        "title": "twitch 하음파 haumpah dance 26"
      },
      {
        "source": "youtube",
        "vid": "Vvma2KtPFBc",
        "title": "하음파 (haumpah) #14  (Gambare Gambare Senpai)"
      },
      {
        "source": "youtube",
        "vid": "2hvuxhel9xQ",
        "title": "KBJ haumpah"
      },
      {
        "source": "youtube",
        "vid": "C69Qy4tYuq4",
        "title": "Haumpa 20260328"
      },
      {
        "source": "youtube",
        "vid": "8Ef8YsOpUzw",
        "title": "KBJ | BJ 하음파_ haumpah | Ep. 66"
      },
      {
        "source": "youtube",
        "vid": "wD0dab1U_J8",
        "title": "BJ 하음파 (haumpah) Stream #64"
      },
      {
        "source": "youtube",
        "vid": "Vt5ThqPjyQk",
        "title": "BJ 하음파 (haumpah) Stream #63"
      },
      {
        "source": "youtube",
        "vid": "zSsbt26Hfps",
        "title": "BJ 하음파 (haumpah) Stream #62"
      },
      {
        "source": "youtube",
        "vid": "7QyVOZswwKc",
        "title": "BJ 하음파 (haumpah) Stream #61"
      },
      {
        "source": "youtube",
        "vid": "PxGE-NeeoYM",
        "title": "BJ 하음파 (haumpah) Stream #60"
      },
      {
        "source": "youtube",
        "vid": "pP6kBnburgI",
        "title": "BJ 하음파 (haumpah) Stream #59"
      },
      {
        "source": "youtube",
        "vid": "YM-id59wwBY",
        "title": "BJ 하음파 (haumpah) Stream #58"
      },
      {
        "source": "youtube",
        "vid": "Rf2WEnguSoo",
        "title": "BJ 하음파 (haumpah) Stream #57"
      },
      {
        "source": "youtube",
        "vid": "IHvdAaufaFg",
        "title": "BJ 하음파 (haumpah) Stream #56"
      },
      {
        "source": "youtube",
        "vid": "sgC7IeEWB3c",
        "title": "BJ 하음파 (haumpah) Stream #55"
      },
      {
        "source": "youtube",
        "vid": "9CAewDnmv_8",
        "title": "BJ 하음파 (haumpah) Stream #54"
      },
      {
        "source": "youtube",
        "vid": "e320WIpy6wM",
        "title": "BJ 하음파 (haumpah) Stream #53"
      },
      {
        "source": "youtube",
        "vid": "3tQzqivdgRk",
        "title": "BJ 하음파 (haumpah) Stream #52"
      },
      {
        "source": "youtube",
        "vid": "su3OpKdisq0",
        "title": "BJ 하음파 (haumpah) Stream #51"
      },
      {
        "source": "youtube",
        "vid": "KMfwKjQsMeA",
        "title": "BJ 하음파 (haumpah) Stream #50"
      },
      {
        "source": "youtube",
        "vid": "l6MrbDyqhdU",
        "title": "BJ 하음파 (haumpah) Stream #49"
      },
      {
        "source": "youtube",
        "vid": "OYloFMaIrHc",
        "title": "BJ 하음파 (haumpah) Stream #48"
      },
      {
        "source": "youtube",
        "vid": "vBRt0HLbWto",
        "title": "BJ 하음파 (haumpah) Stream #47"
      },
      {
        "source": "youtube",
        "vid": "pabrzkuAmnI",
        "title": "BJ 하음파 (haumpah) Stream #46"
      },
      {
        "source": "youtube",
        "vid": "ladmY08wAMM",
        "title": "BJ 하음파 (haumpah) Stream #45"
      },
      {
        "source": "youtube",
        "vid": "JEb0ixYau-g",
        "title": "BJ 하음파 (haumpah) Stream #44"
      },
      {
        "source": "youtube",
        "vid": "pbefzGSbn58",
        "title": "BJ 하음파 (haumpah) Stream #43"
      },
      {
        "source": "youtube",
        "vid": "7he3bsbh_E4",
        "title": "BJ 하음파 (haumpah) Stream #42"
      },
      {
        "source": "youtube",
        "vid": "BQ3Z-IGzXrI",
        "title": "BJ 하음파 (haumpah) Stream #41"
      },
      {
        "source": "youtube",
        "vid": "bmqF3bdXY0Y",
        "title": "BJ 하음파 (haumpah) Stream #40"
      },
      {
        "source": "youtube",
        "vid": "p3_zQ6lDEdw",
        "title": "BJ 하음파 (haumpah) Stream #39"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-18",
      "2026-12-15",
      "2026-12-12",
      "2026-12-10",
      "2026-12-04",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/824c6692694ee8c5a0949764.jpg"
  },
  {
    "id": "tkek55",
    "name": "金裕贞",
    "platform": "SOOP",
    "archives": 7,
    "clips": [
      {
        "source": "youtube",
        "vid": "VO7kgMR_4SY",
        "title": "【Kim Yoo Jung High School Graduation Photos】金裕贞高中毕业照"
      },
      {
        "source": "youtube",
        "vid": "RhEQVEXS_qM",
        "title": "孫藝珍第6，宋慧喬只排第3？網評2023人氣韓劇女演員top10！第一名能唱會演，難怪大家都喜歡！#宋慧乔#孙艺珍#朴敏英#金裕贞#IU#申敏儿#金智媛#"
      },
      {
        "source": "youtube",
        "vid": "hs-6JGoCpm4",
        "title": "从国民妹妹到暗黑女王：22年零翻车，金裕贞凭什么卷赢了全世界"
      },
      {
        "source": "youtube",
        "vid": "zIsFraFkvVk",
        "title": "韩娱编剧该申遗，金裕贞靠演技逆袭成女王，三金争艳时代遗憾结束 #金裕贞 #韩剧 #娱乐"
      },
      {
        "source": "youtube",
        "vid": "hZw1AtmU4Ys",
        "title": "김유정 x ‘해를 품은 달’ 연우/金裕贞 x '拥抱太阳的月亮' 烟雨/Kim You Jung  x 'Moon Embracing the Sun' Y"
      },
      {
        "source": "youtube",
        "vid": "wayjda0qE5g",
        "title": "出道22年归来才26岁，金裕贞就是老天爷追着喂饭吃！"
      },
      {
        "source": "youtube",
        "vid": "80kDffr09nw",
        "title": "【4K修复】小学2年级的金裕贞2 梦幻拍档"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-08",
      "2026-12-05",
      "2026-12-04"
    ],
    "avatar": "https://kkakd.com/media/images/cd2ee56168028c89e54242a3.jpg"
  },
  {
    "id": "daphnerin",
    "name": "蜜柚",
    "platform": "SOOP",
    "archives": 6,
    "clips": [
      {
        "source": "youtube",
        "vid": "1C6rIqyVxIA",
        "title": "메리미유(daphnerin) 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "oUJqNxQrQ_4",
        "title": "daphnerin 20260725"
      },
      {
        "source": "youtube",
        "vid": "H8CvTttn8lc",
        "title": "daphnerin 20260928"
      },
      {
        "source": "youtube",
        "vid": "2PgiIMXFoIQ",
        "title": "daphnerin 20260808"
      },
      {
        "source": "youtube",
        "vid": "sawcRQbb-Ts",
        "title": "daphnerin 20260726"
      },
      {
        "source": "youtube",
        "vid": "eTqoN0cWGiw",
        "title": "daphnerin 20260714"
      },
      {
        "source": "youtube",
        "vid": "nnRTV8Dfc0A",
        "title": "daphnerin 20240912"
      },
      {
        "source": "youtube",
        "vid": "zo2aTRXNjck",
        "title": "daphnerin 20261016"
      },
      {
        "source": "youtube",
        "vid": "UgAFZadWjV0",
        "title": "daphnerin 20260711"
      },
      {
        "source": "youtube",
        "vid": "IWTApQSAUjs",
        "title": "daphnerin 20250305"
      },
      {
        "source": "youtube",
        "vid": "6Y4JLqHbeg8",
        "title": "daphnerin 20261019"
      },
      {
        "source": "youtube",
        "vid": "2zQ4LsHlzuA",
        "title": "daphnerin 20260827"
      },
      {
        "source": "youtube",
        "vid": "mJcBcerLrk8",
        "title": "daphnerin 20260826"
      },
      {
        "source": "youtube",
        "vid": "qbE9c5XDf0M",
        "title": "♥메리미유♥ daphnerin 2026 11 23 17 55 29"
      },
      {
        "source": "youtube",
        "vid": "xa-3YFmi_Bs",
        "title": "daphnerin 20260818"
      },
      {
        "source": "youtube",
        "vid": "bwak9pK84ro",
        "title": "daphnerin 20260710"
      },
      {
        "source": "youtube",
        "vid": "aEacPmd6aJA",
        "title": "daphnerin 20241015"
      },
      {
        "source": "youtube",
        "vid": "9962kUEzc2w",
        "title": "daphnerin 20260720"
      },
      {
        "source": "youtube",
        "vid": "QJIluUC11N0",
        "title": "daphnerin 20260810"
      },
      {
        "source": "youtube",
        "vid": "sH794Gc2vnc",
        "title": "daphnerin 20250419"
      },
      {
        "source": "youtube",
        "vid": "glu5lSR4HZI",
        "title": "daphnerin 20260924"
      },
      {
        "source": "youtube",
        "vid": "vagO9kayix0",
        "title": "daphnerin 20260902"
      },
      {
        "source": "youtube",
        "vid": "gl7msHS4Now",
        "title": "daphnerin 20260831"
      },
      {
        "source": "youtube",
        "vid": "Ig6le-5LtmQ",
        "title": "daphnerin 20260801"
      },
      {
        "source": "youtube",
        "vid": "4SES5ob1u04",
        "title": "【色狗嗅韓妞】KBJ｜daphnerin 極限修身舞台熱舞套裝！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "SuqoLnHtmgM",
        "title": "daphnerin 20260906"
      },
      {
        "source": "youtube",
        "vid": "IFggXOwwBVw",
        "title": "daphnerin 20250521"
      },
      {
        "source": "youtube",
        "vid": "9WoEu8ZcfNQ",
        "title": "daphnerin 20250513"
      },
      {
        "source": "youtube",
        "vid": "qEkmQoAQU64",
        "title": "daphnerin 20260706"
      },
      {
        "source": "youtube",
        "vid": "KKQbyl2IYeU",
        "title": "daphnerin 20260820"
      },
      {
        "source": "youtube",
        "vid": "NiOOY2-tEGU",
        "title": "daphnerin 20260915"
      },
      {
        "source": "youtube",
        "vid": "BCGze_VV3Eo",
        "title": "daphnerin 20260812"
      },
      {
        "source": "youtube",
        "vid": "MRKzax7fdy0",
        "title": "daphnerin 20260809"
      },
      {
        "source": "youtube",
        "vid": "-mD_NtAiTGk",
        "title": "daphnerin 20250414"
      },
      {
        "source": "youtube",
        "vid": "CX_rX7QQONI",
        "title": "daphnerin 20260707"
      },
      {
        "source": "youtube",
        "vid": "AdIQyAwlLDg",
        "title": "【色狗嗅韓妞】KBJ｜daphnerin 高張力熱舞剪裁造型！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "zyPoBcOZzUs",
        "title": "daphnerin 20260729"
      },
      {
        "source": "youtube",
        "vid": "98U5sRsVFmY",
        "title": "daphnerin 20261001"
      },
      {
        "source": "youtube",
        "vid": "-c5XiVnqVHM",
        "title": "daphnerin 20250523"
      },
      {
        "source": "youtube",
        "vid": "I9OyGU0xMj4",
        "title": "daphnerin 20260815"
      },
      {
        "source": "youtube",
        "vid": "nWDVcvVhk18",
        "title": "daphnerin 20260925"
      },
      {
        "source": "youtube",
        "vid": "cvJoOME5RmA",
        "title": "daphnerin 20260716"
      },
      {
        "source": "youtube",
        "vid": "0bqHnm375ao",
        "title": "【色狗嗅韓妞】KBJ｜daphnerin 純白心機透氣緊身針織衫！視覺張力全開！高能姿態帶出強烈節奏衝擊！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "UTErBh5ef_o",
        "title": "【好物】在大陸吃琯溪紅心蜜柚│超營養柚子還不貴│1191g紅心柚花了6元│健胃潤肺補血清腸養顏美容│推薦800g-1500g水多甜【EP290】"
      },
      {
        "source": "youtube",
        "vid": "UGG6xpzmDUI",
        "title": "9斤福建平和琯溪红心蜜柚子 拼多多买的17.9元 大家觉得怎么样"
      },
      {
        "source": "youtube",
        "vid": "5zVzSjl2714",
        "title": "蜜柚恋 (伴奏版)"
      },
      {
        "source": "youtube",
        "vid": "fU57xXG1u24",
        "title": "蜜柚恋"
      },
      {
        "source": "youtube",
        "vid": "sRW35HtcpxU",
        "title": "福建南靖县蜜柚花量高、产量稳定！20220525 Pomelo Fujian Interview_20220525"
      },
      {
        "source": "youtube",
        "vid": "1xtw_SCyIZA",
        "title": "中視新聞》果農勤練書法 修身養性種出甜蜜柚"
      },
      {
        "source": "youtube",
        "vid": "UHbsu7L4xK4",
        "title": "【色狗嗅韓妞】KBJ｜這鏡頭太犯規！daphnerin 極致修身蜜桃瑜珈緊身褲登場，完全停不下來！高能卡點與肢體律動天衣無縫！ #SOOPTV #KBJ #sooplive #BJ"
      }
    ],
    "dates": [
      "2026-12-16",
      "2026-12-11",
      "2026-12-06",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/bc01e3a5df4aca8f32621376.jpg"
  },
  {
    "id": "dbsek28",
    "name": "赛拉",
    "platform": "SOOP",
    "archives": 6,
    "clips": [
      {
        "source": "youtube",
        "vid": "aSaRaiOrMUw",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Neo, Jeiff – Hold Up | Extend"
      },
      {
        "source": "youtube",
        "vid": "-IsTkhdFvQU",
        "title": "Dance //  BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance // Sexy dance 24"
      },
      {
        "source": "youtube",
        "vid": "443l_TRhWYE",
        "title": "BJ새라 (dbsek28) Sexy Dance - Ganbare Senpai 간바레센빠이"
      },
      {
        "source": "youtube",
        "vid": "G6MAEczthXk",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | KUTE x RAIZHELL - Anubis Phon"
      },
      {
        "source": "youtube",
        "vid": "CYQcTE5SR9A",
        "title": "BJ새라 (dbsek28) Sexy Dance [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "N6OXUUh8czM",
        "title": "Korean BJ 새라 dbsek28 sexy dance (watch more azkbj.com)"
      },
      {
        "source": "youtube",
        "vid": "WloDO5X50zs",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Kordhell - Murder in my mind | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "sTDnwE-V4n0",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Hentai - Bemax | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "sXvprhKiXGw",
        "title": "BJ새라♡ (dbsek28) Sexy Dance - Hold Up"
      },
      {
        "source": "youtube",
        "vid": "dTd5ChlH1Vw",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Öwnboss, Sevek – Move Your Body | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "_yVjc67pzcY",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Kordhell - Live Another Day | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "aESml_4cVcc",
        "title": "BJ새라♡ (dbsek28) Sexy Dance Sideboob [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "Cq_Iy7zEjsY",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | STRLGHT - Clutch | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "xkTv2ZiRqBk",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Butch U - Combo | Extended Preview Vers"
      },
      {
        "source": "youtube",
        "vid": "FIfnwRGkWXQ",
        "title": "Give Me L.S.D BJ새라 (dbsek28) - Korea BJ dance - 赛拉 热舞 韩国女主播 直播录制"
      },
      {
        "source": "youtube",
        "vid": "AnZNkqMCOhM",
        "title": "BJ새라 (dbsek28) - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "1udXL564_Ek",
        "title": "BJ새라 (dbsek28) - KoreaBJ dance  afreeca sooplive 韩国主播 赛拉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "XPS5WYn0wLQ",
        "title": "BJ새라 (dbsek28) - SEE SEA - Korea BJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "5jihPDJ9dws",
        "title": "BJ새라 (dbsek28) - Korea BJ dance - afreecatv 赛拉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "r2rKAOYaJ5k",
        "title": "BJ새라 (dbsek28) - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "KL53vDbO5SE",
        "title": "BJ새라 (dbsek28) - Korean BJ dance - afreecatv sooplive 韩国主播 直播热舞"
      },
      {
        "source": "youtube",
        "vid": "A6v9fruQbqk",
        "title": "BJ새라 (dbsek28) - pporappippam - KBJ dance afreecatv - 女主播 赛拉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "FyhPhIEZ6_M",
        "title": "BJ새라 (dbsek28) - KoreaBJ dance  afreeca sooplive 韩国主播 赛拉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "3Y_Hr0jyA2g",
        "title": "BJ새라 (dbsek28) - See Tình - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "HG98TjAvWTQ",
        "title": "KBJToday - BJ새라 dbsek28   KBJ dance afreecatv   赛拉 性感热舞 韩国女"
      },
      {
        "source": "youtube",
        "vid": "P8Fj1Ne7e44",
        "title": "KBJToday - BJ새라 (dbsek28) - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "wMgWQFHIcRQ",
        "title": "BJ새라 (dbsek28) - Korean BJ dance - afreecatv sooplive 韩国主播 直播热舞"
      },
      {
        "source": "youtube",
        "vid": "wrk50XL6-EI",
        "title": "BJ새라 (dbsek28) - Korea BJ dance - afreecatv 女主播 赛拉 性感热舞 韩国直播"
      },
      {
        "source": "youtube",
        "vid": "th_p57DQh4w",
        "title": "새라 dbsek28 20260708 dance"
      },
      {
        "source": "youtube",
        "vid": "lU_YVp0_DN4",
        "title": "새라 dbsek28 20260701 dance"
      },
      {
        "source": "youtube",
        "vid": "KxIts15f65k",
        "title": "새라 dbsek28 20260702 dance"
      },
      {
        "source": "youtube",
        "vid": "kHLEf9BqV8U",
        "title": "KBJToday - KBJ dance afreecatv - (CUTE BJ새라 dbsek28) KOREAN BJ DANCE"
      },
      {
        "source": "youtube",
        "vid": "o6SdEqGZWmA",
        "title": "KBJ Dance – dbsek28 #01 | wallem deep house remix vibora musik"
      },
      {
        "source": "youtube",
        "vid": "qPq9VcL3Xj8",
        "title": "Saera dbsek28 10/06/2026 dance"
      },
      {
        "source": "youtube",
        "vid": "fE7bcgiVDGA",
        "title": "KBJToday - BJ새라 dbsek28 - Korea BJ dance"
      },
      {
        "source": "youtube",
        "vid": "mhkpgw2sQEU",
        "title": "KBJToday - KOREAN TRENDING DANCE - CUTE  BJ새라 dbsek28 KBJ dance afreecatv"
      },
      {
        "source": "youtube",
        "vid": "yEvMVJxhV9s",
        "title": "KBJ korean BJ dance #dbsek28"
      },
      {
        "source": "youtube",
        "vid": "iH6WSNFPF-E",
        "title": "[KBJ Dance] Sera 새라 dbsek28"
      },
      {
        "source": "youtube",
        "vid": "UZOvN1nvP14",
        "title": "KBJToday - KOREAN TRENDING DANCE - CUTE BJ새라 (dbsek28) KBJ dance afreecatv"
      },
      {
        "source": "youtube",
        "vid": "h8NAMUSGPUg",
        "title": "dbsek28 3"
      },
      {
        "source": "youtube",
        "vid": "8VQRHO4Y4cY",
        "title": "KBJ 새라 dbsek28 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "TkRvHYLUUc8",
        "title": "dbsek28 2024-04-10"
      },
      {
        "source": "youtube",
        "vid": "hgVDyf0xSs4",
        "title": "dbsek28 10-02-2025"
      },
      {
        "source": "youtube",
        "vid": "e_5fSclrphA",
        "title": "dbsek28 9"
      },
      {
        "source": "youtube",
        "vid": "cbl-aPP6ON4",
        "title": "BJ 새라 dbsek28 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "m-DWXmXJHH8",
        "title": "KBJ Korean BJ #dbsek28 #萨拉 #soop 10-11-2026"
      },
      {
        "source": "youtube",
        "vid": "qkEDgmjZ1AA",
        "title": "KBJ Korean BJ #dbsek28 #萨拉 #soop 10-07-2026"
      },
      {
        "source": "youtube",
        "vid": "A_sG9yFwOqs",
        "title": "KBJToday #韩国女主播 {#dbsek28  } 看下简介加会员群 海量女主播大尺度录屏每日更新会员群"
      },
      {
        "source": "youtube",
        "vid": "m0DE8iRI4ic",
        "title": "KBJ 새라 dbsek28 여캠 Highlight"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-19",
      "2026-12-15",
      "2026-12-06",
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/2f5382a36142502955b56ecf.jpg"
  },
  {
    "id": "rud9281",
    "name": "韩刚",
    "platform": "SOOP",
    "archives": 6,
    "clips": [
      {
        "source": "youtube",
        "vid": "mKduk9wpsWE",
        "title": "한갱(rud9281) 261123 dance"
      },
      {
        "source": "youtube",
        "vid": "7O52J6RS74o",
        "title": "SOOP 한갱 rud9281 dance 12/19 6"
      },
      {
        "source": "youtube",
        "vid": "_0bRCP2RKOg",
        "title": "BJ 한갱 (rud9281) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "pI3bdsaltY0",
        "title": "한갱(rud9281) 261126 dance"
      },
      {
        "source": "youtube",
        "vid": "iWOVIu-tPFo",
        "title": "한갱rud9281 261118 dance"
      },
      {
        "source": "youtube",
        "vid": "OtBIfLC52t4",
        "title": "SOOP 한갱 rud9281 dance 12/19 2"
      },
      {
        "source": "youtube",
        "vid": "RjlItwAqGvc",
        "title": "SOOP 한갱 rud9281 dance 12/19 7"
      },
      {
        "source": "youtube",
        "vid": "B62TUzm8CG4",
        "title": "한갱  rud9281 Dancing in Live!  Korean BJ Dance   한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "62VeymkYDEI",
        "title": "BJ 한갱 (rud9281/woohankyung/hankyung) Dance #4"
      },
      {
        "source": "youtube",
        "vid": "lAaEWir5E9E",
        "title": "BJ 한갱 (rud9281) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "tghcPHRk77A",
        "title": "BJ 한갱 (rud9281) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "Z5kAZ0GUIOg",
        "title": "KBJ rud9281 Dance Highlights - 엉큰녀 reaction"
      },
      {
        "source": "youtube",
        "vid": "dLFjarOn814",
        "title": "KBJ rud9281 Dance Highlights - Terminal"
      },
      {
        "source": "youtube",
        "vid": "lecKL8dBwc0",
        "title": "rud9281 bj한갱 dance reaction - Kokain 2021"
      },
      {
        "source": "youtube",
        "vid": "lUHliZqNbUQ",
        "title": "BJ 한갱 (rud9281) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "skyJ10ykWTM",
        "title": "BJ 한갱 (rud9281) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "PohlFxRYSNg",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "-B6mxi5bIFU",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "Of1fGpfRGvs",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "mt34x9i9u6Y",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "rRYTUr_dMEI",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "h0pV57jjv8g",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "VCEn_Rs_wrM",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "wQMitEfac-s",
        "title": "BJ 한갱 (rud9281) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "DIzh5mq6oKs",
        "title": "한갱(rud9281) 261118 dance"
      },
      {
        "source": "youtube",
        "vid": "57PKo-gtgD0",
        "title": "I Said One Replay. I Lied.  | 4K Dance rud9281"
      },
      {
        "source": "youtube",
        "vid": "OOvnU5cX7PE",
        "title": "SOOP 한갱 rud9281 dance 12/19 5"
      },
      {
        "source": "youtube",
        "vid": "UbHFs6Rgxmc",
        "title": "rud9281 woohankyung 漢剛·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "FnbUZzar8m8",
        "title": "rud9281 woohankyung 漢剛 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "LToFKt12CqU",
        "title": "한갱  rud9281 Dancing in Live!  Korean BJ Dance   한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "mqPt6ADuNEw",
        "title": "rud9281 한갱 dance 231012"
      },
      {
        "source": "youtube",
        "vid": "X2v4XX4UZkE",
        "title": "SOOP 한갱 rud9281 dance 12/19 4"
      },
      {
        "source": "youtube",
        "vid": "0hmI1o_2x0Q",
        "title": "rud9281 woohankyung 漢剛·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "NFuUIwsa-nU",
        "title": "SOOP 한갱 rud9281 dance"
      },
      {
        "source": "youtube",
        "vid": "tuqBwWBYV5E",
        "title": "한갱  rud9281 Dancing in Live!   Korean BJ Dance   한국 댄서들  Korean Dancers"
      },
      {
        "source": "youtube",
        "vid": "N2Da0nz_FiU",
        "title": "SOOP 한갱 rud9281 dance 12/19 8"
      },
      {
        "source": "youtube",
        "vid": "dYIqZ_r33yI",
        "title": "SOOP 한갱 rud9281 dance 12/19 3"
      },
      {
        "source": "youtube",
        "vid": "OIujZjKtYpw",
        "title": "한갱  rud9281 Dancing in Live!  Korean BJ Dance   한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "1J539UJ313M",
        "title": "한갱  rud9281 Dancing in Live!  Korean BJ Dance   한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "DX91Y-vRWQw",
        "title": "한갱  rud9281 Dancing in Live!  Korean BJ Dance   한국 댄서들"
      },
      {
        "source": "youtube",
        "vid": "-_yBHfiEJjg",
        "title": "rud9281 20261003"
      },
      {
        "source": "youtube",
        "vid": "HLGAmlD-KnI",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "unLGZ83mAgk",
        "title": "한갱(rud9281) 10"
      },
      {
        "source": "youtube",
        "vid": "U5WlR61pgtI",
        "title": "rud9281 20260909"
      },
      {
        "source": "youtube",
        "vid": "hrC15JY9PGU",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "bl0MPoFJV1M",
        "title": "rud9281 20261010"
      },
      {
        "source": "youtube",
        "vid": "9CjG1Dd26fQ",
        "title": "한갱(rud9281) | Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "reoLdqZFMe8",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "o2NBBoDuuaU",
        "title": "rud9281 20260918"
      },
      {
        "source": "youtube",
        "vid": "FQHU5AB9E3I",
        "title": "한갱(rud9281) | Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "Bw8GvbBsUYc",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 65"
      },
      {
        "source": "youtube",
        "vid": "QxMjsPBXyBE",
        "title": "rud9281 20261009"
      },
      {
        "source": "youtube",
        "vid": "Bf_c-ZRGCcQ",
        "title": "한갱(rud9281) 1"
      },
      {
        "source": "youtube",
        "vid": "sEQgHgpcEko",
        "title": "한갱(rud9281) 5"
      },
      {
        "source": "youtube",
        "vid": "usrFSu5ot50",
        "title": "【rud9281】 6 韩国女主播 海恩 齐B短裙大奶"
      },
      {
        "source": "youtube",
        "vid": "e9ImumjCv9c",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 44"
      },
      {
        "source": "youtube",
        "vid": "el2HZzU_0zI",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 42"
      },
      {
        "source": "youtube",
        "vid": "YaR2kgIw54c",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "EB2rf4lWCsc",
        "title": "Korean BJ  rud9281 2026-01-26"
      },
      {
        "source": "youtube",
        "vid": "1PjgdS_ERMo",
        "title": "【rud9281】 1"
      },
      {
        "source": "youtube",
        "vid": "nVIRw0M0kDo",
        "title": "한갱(rud9281) | Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "ZyvtiLkFLb8",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "6eX0WWDyzFE",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 64"
      },
      {
        "source": "youtube",
        "vid": "3GkO7qZNQh0",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 50"
      },
      {
        "source": "youtube",
        "vid": "gnyuQAkx-As",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 49"
      },
      {
        "source": "youtube",
        "vid": "frce52ny0Do",
        "title": "[4K] 禹韩京(woohankyung 한갱 rud9281) 《Undress Rehearsal》 Korean BJ SOOP AfreecaTv PandaTv"
      },
      {
        "source": "youtube",
        "vid": "Y3mg6xB2JCg",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 77"
      },
      {
        "source": "youtube",
        "vid": "xOrPAZpN4so",
        "title": "KBJ rud9281"
      },
      {
        "source": "youtube",
        "vid": "fXm2fKPvFFg",
        "title": "한갱(rud9281) | Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "NNqBzDnTxBI",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 48"
      },
      {
        "source": "youtube",
        "vid": "CXngBuPO9l8",
        "title": "KBJ | BJ 한갱 rud9281 | Woo Han Kyung | Ep. 43"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-15",
      "2026-12-14",
      "2026-12-09",
      "2026-12-04",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/91b9f4ae041a765bcb6da72b.jpg"
  },
  {
    "id": "auddk_77",
    "name": "明雅秋",
    "platform": "Twitch",
    "archives": 5,
    "clips": [
      {
        "source": "youtube",
        "vid": "-R-ASOD2O74",
        "title": "Korean BJ Sexy Dance - Like U | BJ 명아츄 (auddk_77)"
      },
      {
        "source": "youtube",
        "vid": "QHyzxEfmHCw",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-12-13"
      },
      {
        "source": "youtube",
        "vid": "oN130Vm7_Dw",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-08-12"
      },
      {
        "source": "youtube",
        "vid": "I398dRTIT2A",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-21 #2"
      },
      {
        "source": "youtube",
        "vid": "2gInxMYMMmA",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-05"
      },
      {
        "source": "youtube",
        "vid": "q8h4y4VY6OU",
        "title": "명아츄 (auddk_77) Dance Compilation 2025-10-19"
      },
      {
        "source": "youtube",
        "vid": "sFJ1zbwfHHI",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-27"
      },
      {
        "source": "youtube",
        "vid": "025KllH9XZw",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-12-06"
      },
      {
        "source": "youtube",
        "vid": "FhW730Nl3D0",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-30"
      },
      {
        "source": "youtube",
        "vid": "VxuU_OQ0xGY",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-19"
      },
      {
        "source": "youtube",
        "vid": "THEiBv0cLGs",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-20"
      },
      {
        "source": "youtube",
        "vid": "qNB_slLrY8o",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-14"
      },
      {
        "source": "youtube",
        "vid": "pKfxt6GS4C0",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-08-01"
      },
      {
        "source": "youtube",
        "vid": "e6WDH8Yv7Sk",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-08"
      },
      {
        "source": "youtube",
        "vid": "-lesPmUKQSg",
        "title": "명아츄 (auddk_77) Dance Compilation 2025-10-31"
      },
      {
        "source": "youtube",
        "vid": "3FuQawshf_4",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-05 #2"
      },
      {
        "source": "youtube",
        "vid": "FUCt7GjweQ0",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-16 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "0UsO2Mmt7RY",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-28"
      },
      {
        "source": "youtube",
        "vid": "CMNe9tOeLrs",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-08-28 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "zlwy7m0Yu7s",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-25 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "27cFSxbghCI",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-05"
      },
      {
        "source": "youtube",
        "vid": "4-lOivMSxug",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-06-23"
      },
      {
        "source": "youtube",
        "vid": "PDW5ONi5vo8",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-24 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "2cUopv5C6Fs",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-26 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "W9EAipabkis",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-14 (Part 4)"
      },
      {
        "source": "youtube",
        "vid": "VTpxwxv70vk",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-20"
      },
      {
        "source": "youtube",
        "vid": "CnCFlz_fzMk",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-05 #2"
      },
      {
        "source": "youtube",
        "vid": "1BnZQ9BSTrU",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-14 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "11OB_MOIHVA",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-08-31"
      },
      {
        "source": "youtube",
        "vid": "xNcTZ5Hta68",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-12 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "A-BhYLACs3E",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-16 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "rYrMMBI7Ijk",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-03"
      },
      {
        "source": "youtube",
        "vid": "_zFnPe5IBb4",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-24 (Part 5)"
      },
      {
        "source": "youtube",
        "vid": "IMBRufA5N1E",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-02 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "BWLXIoEQQMU",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-08-04"
      },
      {
        "source": "youtube",
        "vid": "ORiTm0TnGBY",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-05-20"
      },
      {
        "source": "youtube",
        "vid": "DerRySK3eyc",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-10-02 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "ZCDBXCtBPW0",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-12 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "mO2Pr0haltU",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-03"
      },
      {
        "source": "youtube",
        "vid": "a4EZNJI2ups",
        "title": "명아츄 (auddk_77) Dance Compilation 2025-12-20"
      },
      {
        "source": "youtube",
        "vid": "AwxpDRn736s",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-07-25"
      },
      {
        "source": "youtube",
        "vid": "ztTWcrngT8A",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-26 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "-NlSEatiy6I",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-11-14 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "JgGgYO9g2cg",
        "title": "명아츄(auddk_77) - Do It [2025.11.06]"
      },
      {
        "source": "youtube",
        "vid": "E0kH6eV33p4",
        "title": "auddk_77 2026-05-17"
      },
      {
        "source": "youtube",
        "vid": "aPoEk8F1aV4",
        "title": "KBJ 명아츄 auddk_77 여캠 Highlight"
      }
    ],
    "dates": [
      "2026-12-16",
      "2026-12-13",
      "2026-12-06",
      "2026-12-04",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/160cd296a619e1366d531b45.jpg"
  },
  {
    "id": "eukkzzang",
    "name": "雨灿",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "soop",
        "vid": "211550885",
        "title": "[Clip]eukkzzang ganbare"
      },
      {
        "source": "youtube",
        "vid": "NppfhzHnPrc",
        "title": "eukkzzang 0"
      },
      {
        "source": "youtube",
        "vid": "o9YxIkWVapE",
        "title": "eukkzzang 20260428"
      },
      {
        "source": "youtube",
        "vid": "NMn-k2CH6zw",
        "title": "eukkzzang 02"
      },
      {
        "source": "youtube",
        "vid": "R1nu5aZe-8A",
        "title": "윤하:P(eukkzzang) 6"
      },
      {
        "source": "youtube",
        "vid": "uTDa-FwI3Fg",
        "title": "윤하:P(eukkzzang) 2"
      },
      {
        "source": "youtube",
        "vid": "Lk2_apVPrns",
        "title": "윤하:P(eukkzzang) 4"
      },
      {
        "source": "youtube",
        "vid": "wTAvo1nrMlY",
        "title": "윤하:P(eukkzzang) 3"
      },
      {
        "source": "youtube",
        "vid": "xgghsspHzk0",
        "title": "윤하:P(eukkzzang) 5"
      },
      {
        "source": "youtube",
        "vid": "f2ffFVFW834",
        "title": "윤하:P(eukkzzang) 1"
      },
      {
        "source": "youtube",
        "vid": "1UHCyPuubks",
        "title": "ARE YOU A BOY OR A GIRL? - FT. INFILTRATION, EXBC, QUEENMICO, RILACOCO, EUKKZZANG"
      },
      {
        "source": "youtube",
        "vid": "RK8JFkLXNoI",
        "title": "[2018-06-10] SEOUL,KR-Day 4 Part 2-Final Stream w/ @eukkzzang in Hongdae-jnbB-!Discord !YouTube"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-15",
      "2026-12-08",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/f687c0f312ee4bb84a7693aa.jpg"
  },
  {
    "id": "gpwl4204",
    "name": "慧智",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "youtube",
        "vid": "UbJyzKwg0b0",
        "title": "[BJ KR] @gpwl4204 Sexy Hot Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "_8jwdEdt42k",
        "title": "[BJ KR] @gpwl4204 Sexy Hot Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "PoHJXXDJ-5M",
        "title": "[BJ KR] @gpwl4204 Sexy Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "vmj8reB6cw4",
        "title": "korean bj  sexy dance  gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "Ql0GwqXxcyI",
        "title": "혜지♥(gpwl4204) KBJ sexy cutie dance [4K_version] fan vod"
      },
      {
        "source": "youtube",
        "vid": "G-A_b7ZJyKc",
        "title": "SOOP 혜지 gpwl4204 dance 9"
      },
      {
        "source": "youtube",
        "vid": "v1WDyR4g3OE",
        "title": "혜지(gpwl4204) 261129 dance"
      },
      {
        "source": "youtube",
        "vid": "Umc34C3XD-A",
        "title": "SOOP 혜지 gpwl4204 dance 7"
      },
      {
        "source": "youtube",
        "vid": "ycrm6ee6MqQ",
        "title": "혜지(gpwl4204) 261122 dance"
      },
      {
        "source": "youtube",
        "vid": "lzthfMuKlsE",
        "title": "SOOP 혜지 gpwl4204 dance 8"
      },
      {
        "source": "youtube",
        "vid": "_j5PK2WLSIQ",
        "title": "SOOP 혜지 gpwl4204 dance 6"
      },
      {
        "source": "youtube",
        "vid": "OkUnWILZMWc",
        "title": "SOOP 혜지 gpwl4204 dance 1"
      },
      {
        "source": "youtube",
        "vid": "yEF-Mvx55nQ",
        "title": "SOOP 혜지 gpwl4204 dance 2"
      },
      {
        "source": "youtube",
        "vid": "Kf4DiVUSwlk",
        "title": "SOOP 혜지 gpwl4204 dance 10"
      },
      {
        "source": "youtube",
        "vid": "9cHsT_Xp-HE",
        "title": "SOOP 혜지 gpwl4204 dance 4"
      },
      {
        "source": "youtube",
        "vid": "lmx0rHdb0EM",
        "title": "SOOP 혜지 gpwl4204 dance 5"
      },
      {
        "source": "youtube",
        "vid": "z0sF2Bjz0t0",
        "title": "SOOP 혜지 gpwl4204 dance 3"
      },
      {
        "source": "youtube",
        "vid": "fMZQvdeJF-Y",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "aQSf633NeRY",
        "title": "gpwl4204 20260314"
      },
      {
        "source": "youtube",
        "vid": "7fHXz_utG7o",
        "title": "BJ혜지♥ (gpwl4204) - Kokain Ahegao [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "eWbBSEVZxks",
        "title": "gpwl4204 20260826"
      },
      {
        "source": "youtube",
        "vid": "rYCb5pfgiKo",
        "title": "BJ gpwl4204 혜지 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "OdZvPvNA1mQ",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "cjDio1vC6rc",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "yVcWlWCTWdk",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "XxXPQQEr-0Y",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "KRrQd1hwws0",
        "title": "BJ 혜지♥ gpwl4204   Oppa! Can I do it  4K ENHANCED 2"
      },
      {
        "source": "youtube",
        "vid": "4qwvCDxO-Ns",
        "title": "Gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "jHyYePS-5Fg",
        "title": "gpwl4204 20260121"
      },
      {
        "source": "youtube",
        "vid": "7V2T4Vt1qUM",
        "title": "gpwl4204 20260703"
      },
      {
        "source": "youtube",
        "vid": "-fFIbKY_ick",
        "title": "gpwl4204 20260413"
      },
      {
        "source": "youtube",
        "vid": "WERgCUKdQ4M",
        "title": "gpwl4204 20260604"
      },
      {
        "source": "youtube",
        "vid": "fHNfLe0rr2s",
        "title": "gpwl4204 20260212"
      },
      {
        "source": "youtube",
        "vid": "_Muex-wzLF4",
        "title": "gpwl4204 20260717"
      },
      {
        "source": "youtube",
        "vid": "31JIKWW7TlY",
        "title": "gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "Rgq-V3estXg",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "6aGd8w1c4gI",
        "title": "20250120   gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "PdGIK9Q5u7k",
        "title": "BJ 혜지♥ gpwl4204 - Gambare Gambare Senpai"
      },
      {
        "source": "youtube",
        "vid": "91bXfCpFddQ",
        "title": "BJ 혜지♥ gpwl4204   Gambare Gambare Senpai 4K ENHANCED 20250801"
      },
      {
        "source": "youtube",
        "vid": "LM23ieIFFJ0",
        "title": "gpwl4204 20260821"
      },
      {
        "source": "youtube",
        "vid": "JKa9jFng4zU",
        "title": "gpwl4204 20260426"
      },
      {
        "source": "youtube",
        "vid": "LTYy1-JFqZE",
        "title": "gpwl4204 20260303"
      },
      {
        "source": "youtube",
        "vid": "pz4sHUthvqM",
        "title": "gpwl4204 20260123"
      },
      {
        "source": "youtube",
        "vid": "PlU7Tk8vT3I",
        "title": "BJ 혜지♥ gpwl4204   Terminal Rangers 4K ENHANCED0829"
      },
      {
        "source": "youtube",
        "vid": "dRkGK6s-zys",
        "title": "gpwl4204 20260108"
      },
      {
        "source": "youtube",
        "vid": "97XJmNV0uog",
        "title": "BJ나는혜지 gpwl4204 - Hentai (Bemax) (4K Quality)"
      },
      {
        "source": "youtube",
        "vid": "olEcdFmhqH0",
        "title": "gpwl4204 20260313"
      },
      {
        "source": "youtube",
        "vid": "8M4bU3zGKb8",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "STmgy3TSHSc",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "VWCs9MhBe90",
        "title": "gpwl4204"
      }
    ],
    "dates": [
      "2026-12-15",
      "2026-12-12",
      "2026-12-06",
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/a39d1b25348999ac163ddf0c.jpg"
  },
  {
    "id": "kkkku96",
    "name": "闵家喻",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "youtube",
        "vid": "pEbKl9gvdYw",
        "title": "Korean Dance Hanbok kkkku96 Kimono Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "0dUZnIcBcts",
        "title": "SOOP 민가유 KBJ kkkku96 pandatv"
      },
      {
        "source": "youtube",
        "vid": "mwBeY5Pt0qA",
        "title": "Korean Dance kkkku96 Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "4LK-t8W36-0",
        "title": "Korean Dance kkkku96 Soop"
      },
      {
        "source": "youtube",
        "vid": "_hoMvnwvKeg",
        "title": "kkkku96"
      },
      {
        "source": "youtube",
        "vid": "vqbRA5lw0_k",
        "title": "Korean Dance kkkku96 #민가유 Soop"
      },
      {
        "source": "youtube",
        "vid": "cjUoYkuHFYs",
        "title": "Korean dance 민가유 SOOP KBJ kkkku96"
      },
      {
        "source": "youtube",
        "vid": "G85pf0Y0Epk",
        "title": "Most Compilation kkkku96 Dance Soop"
      },
      {
        "source": "youtube",
        "vid": "ZzXRsz8m8aw",
        "title": "Most Compilation kkkku96 Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "97VNjxExPHE",
        "title": "Korean Dance kkkku96 Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "REuYmVwKgYg",
        "title": "Korean Dance kkkku96 Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "63qnQa2y8D4",
        "title": "SOOP 민가유 kkkku96 KBJ"
      },
      {
        "source": "youtube",
        "vid": "Cf-yljDTEnY",
        "title": "KBJ Compilation kkkku96"
      },
      {
        "source": "youtube",
        "vid": "g0PktMeGGOc",
        "title": "KBJ kkkku96 Compilation"
      },
      {
        "source": "youtube",
        "vid": "70O6gCGiKdw",
        "title": "Korean Dance kkkku96 Compilation SOOP"
      },
      {
        "source": "youtube",
        "vid": "TE0kqWnt6ZE",
        "title": "Korean Dance kkkku96 Compilation"
      },
      {
        "source": "youtube",
        "vid": "jaKJ3dC1k34",
        "title": "Korean Dance kkkku96 Compilation"
      },
      {
        "source": "youtube",
        "vid": "Suyva6VCDP8",
        "title": "KBJ kkkku96 Compilation SOOP"
      },
      {
        "source": "youtube",
        "vid": "ytI9uapMuBY",
        "title": "Compilation kkkku96 SOOP Afreeca"
      },
      {
        "source": "youtube",
        "vid": "l2WslITNA-U",
        "title": "Korean Dance kkkku96 Soop"
      },
      {
        "source": "youtube",
        "vid": "hBiRudKM3nc",
        "title": "Korean Dance kkkku96 Daily Soop Afreeca 2"
      },
      {
        "source": "youtube",
        "vid": "dTiJkyVG6d4",
        "title": "Korean Dance kkkku96 Daily Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "ounBX9IP8yg",
        "title": "KBJ Korean BJ #soop #kkkku96 #闵佳瑜 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "k9v6G6stwmQ",
        "title": "[kkkku96].[276775512].[민가유].[20240919171520]"
      },
      {
        "source": "youtube",
        "vid": "4OkOf32Dd9E",
        "title": "KBJ 유지민 kkkku96 SOOP"
      },
      {
        "source": "youtube",
        "vid": "KAoR_ueOW6I",
        "title": "민가유 (kkkku96)"
      },
      {
        "source": "youtube",
        "vid": "dWvqZXL6eIk",
        "title": "KBJ 민가유 SOOP kkkku96"
      },
      {
        "source": "youtube",
        "vid": "pAXiALEWZ1g",
        "title": "SOOP 민가유 kkkku96 KBJ"
      },
      {
        "source": "youtube",
        "vid": "DjkZuQOziYk",
        "title": "kbj kkkku96 2025/07/05  #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "1NYj4jjzuMI",
        "title": "민가유 KBJ kkkku96 SOOP"
      },
      {
        "source": "youtube",
        "vid": "u5F8y9jVvQE",
        "title": "SOOP 민가유 kkkku96 KBJ"
      },
      {
        "source": "youtube",
        "vid": "Lu3Mrhc6hk0",
        "title": "SOOP 민가유 KBJ kkkku96"
      },
      {
        "source": "youtube",
        "vid": "5sMRzQuH3lA",
        "title": "【KBJ】 kkkku96  민가유  20240919  BGM：Raltobike  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "PLWmhm5UHpk",
        "title": "SOOP 민가유 KBJ kkkku96"
      },
      {
        "source": "youtube",
        "vid": "v5lhWBhuv18",
        "title": "SOOP 민가유 KBJ kkkku96 pandatv"
      },
      {
        "source": "youtube",
        "vid": "DvYdBClklIk",
        "title": "SOOP 민가유 KBJ kkkku96 Korean dance"
      },
      {
        "source": "youtube",
        "vid": "NGfwFJUGd9Y",
        "title": "韩国女主播 BJ 민가유 (kkkku96) 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "l3OQb2umuY0",
        "title": "SOOP Korean dance Holy Moly 민가유 KBJ kkkku96"
      },
      {
        "source": "youtube",
        "vid": "ydOU2cg5jr8",
        "title": "Korean dance SOOP 민가유 KBJ kkkku96"
      },
      {
        "source": "youtube",
        "vid": "XYyy_I__2H0",
        "title": "KDM - Korean Dance Music - kkkku96"
      },
      {
        "source": "youtube",
        "vid": "Ra0cAtMr8Hs",
        "title": "KBJ-23121140 kbj23121140_kkkku96 - Kkkku96"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-10"
    ],
    "avatar": "https://kkakd.com/media/images/31813a9c8cb4af1b6c24541d.jpg"
  },
  {
    "id": "pinktension",
    "name": "平滕",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "youtube",
        "vid": "9U-YCEZUsrM",
        "title": "BJ Pinktension {BJ핑텐} ~ Trap Hiphop mix sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Ssm3lQcepXs",
        "title": "BJ 핑텐 平滕 0728 sexy dance 性感舞蹈 热舞"
      },
      {
        "source": "youtube",
        "vid": "sQK2L_eqdAo",
        "title": "BJ 핑텐 平滕 230406 sexy dance 性感舞蹈 主播热舞"
      },
      {
        "source": "youtube",
        "vid": "Yuq7ENn9ekc",
        "title": "SEXYBJ KBJ Sexy dance Korean bj핑텐 Pinktension"
      },
      {
        "source": "youtube",
        "vid": "Upg4ow1_WxE",
        "title": "BJ Pinktension EDM sexy dance (BJ핑텐)"
      },
      {
        "source": "youtube",
        "vid": "CLOHUsI9qXo",
        "title": "BJ Pinktension {BJ핑텐} ~ EDM Club mix sexy dance 1"
      },
      {
        "source": "youtube",
        "vid": "-XcN3Jf326Q",
        "title": "BJ Pinktension {BJ핑텐} ~ DPR IAN + UV ft  JYP Itaewon Freedom sexy dance"
      },
      {
        "source": "youtube",
        "vid": "MkiB9udqGJs",
        "title": "BJ Pinktension {BJ핑텐} ~ Cardi B WAP + Tyga Ayy Macarena sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Iwr1EGA3jJ8",
        "title": "BJ Pinktension {BJ핑텐} ~ EDM Club mix sexy dance 3"
      },
      {
        "source": "youtube",
        "vid": "-AZmol_J-l0",
        "title": "BJ Pinktension {BJ핑텐} ~ Tyga Ayy Macarena + Taste sexy dance"
      },
      {
        "source": "youtube",
        "vid": "VPWDxK1wiIM",
        "title": "BJ Pinktension {BJ핑텐} ~ Mercer & Bare Bangla sexy dance"
      },
      {
        "source": "youtube",
        "vid": "UkmQsx6IN2c",
        "title": "BJ Pinktension {BJ핑텐} ~ Dillon Francis Bun Up the Dance sexy dance"
      },
      {
        "source": "youtube",
        "vid": "2avGACVmOzU",
        "title": "BJ Pinktension {BJ핑텐} ~ EDM Club mix sexy dance 2"
      },
      {
        "source": "youtube",
        "vid": "LywZdPgR77I",
        "title": "BJ Pinktension {BJ핑텐} ~ Primary ft Gaeko & Zion T Seethru sexy dance"
      },
      {
        "source": "youtube",
        "vid": "IJw9HzZ3zxQ",
        "title": "BJ Pinktension {BJ핑텐} ~ JYP Kiss + SISTAR Alone sexy dance"
      },
      {
        "source": "youtube",
        "vid": "0u6VUuUAFk4",
        "title": "BJ Pinktension {BJ핑텐} ~ Megan Thee Stallion Don't Stop sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Q6NoRpOwV_A",
        "title": "BJ Pinktension {BJ핑텐} ~ Hyuna BABE + How's This sexy dance"
      },
      {
        "source": "youtube",
        "vid": "n9iKWxCerEM",
        "title": "BJ Pinktension {BJ핑텐} ~ Eureka + Bumbercar sexy dance"
      },
      {
        "source": "youtube",
        "vid": "6b5FVwvxxds",
        "title": "Korean Bj pinktension 韩国BJ主播抖奶热舞14"
      },
      {
        "source": "youtube",
        "vid": "VMWXYxeTZ9w",
        "title": "BJ 핑텐♥ (pinktension) Dance #2"
      },
      {
        "source": "youtube",
        "vid": "mG6mFi_skPo",
        "title": "BJ 핑텐♥ (pinktension) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "bNFEws_UnSI",
        "title": "Korean BJ Dance V1 July 2021 - PINKTENSION"
      },
      {
        "source": "youtube",
        "vid": "7r0L4aTO9xs",
        "title": "BJ 핑텐♥ (pinktension) Dance #8"
      },
      {
        "source": "youtube",
        "vid": "uOaf_j1paWo",
        "title": "BJ Pinktension {BJ핑텐} ~ korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "g3J2RsmfLe4",
        "title": "Korean BJ Dance V6 January 2021 - Pinktension"
      },
      {
        "source": "youtube",
        "vid": "-PyA4Jkp1_w",
        "title": "BJ Pinktension {BJ핑텐} ~ Lil John Outta Your Mind + Ty Dolla $ign Ego Death twerk"
      },
      {
        "source": "youtube",
        "vid": "wYpfsvx6HZ0",
        "title": "BJ Pinktension {BJ핑텐} ~ Dillon Francis Look At That Butt twerk"
      },
      {
        "source": "youtube",
        "vid": "gMOg9N_aL-M",
        "title": "BJ Pinktension {BJ핑텐} ~ Oohgahdamn + Indigo twerk"
      },
      {
        "source": "youtube",
        "vid": "hzEKEUDIaJE",
        "title": "BJ Pinktension {BJ핑텐} ~ Queen WA$ABII Hi Baby + Balming Tiger Armadillo twerk"
      },
      {
        "source": "youtube",
        "vid": "WJhT299mR7s",
        "title": "BJ Pinktension {BJ핑텐} ~ Cardi B WAP ft  Megan Thee Stallion twerk"
      },
      {
        "source": "youtube",
        "vid": "snn-yp13d7U",
        "title": "BJ Pinktension {BJ핑텐} ~ ROSALÍA & Travis Scott TKN + Cardi B WAP twerk"
      },
      {
        "source": "youtube",
        "vid": "931P9llO3JQ",
        "title": "pinktension 297225883 PingTen♥ 20260919005734 00 10 19 465 0"
      },
      {
        "source": "youtube",
        "vid": "NOAaD0dhy7E",
        "title": "BJ Pinktension {BJ핑텐} ~ The Nod Turn Up + Alvin Risk Try it "
      },
      {
        "source": "youtube",
        "vid": "QDch7fskiPA",
        "title": "BJ 핑텐♥(pinktension) 30824"
      },
      {
        "source": "youtube",
        "vid": "vSAWkXvvOMo",
        "title": "PinkTension♥"
      },
      {
        "source": "youtube",
        "vid": "YZER4hHjVSI",
        "title": "Afreeca pinktension 2019/5/15"
      },
      {
        "source": "youtube",
        "vid": "d11ldVij-Wk",
        "title": "BJ Pinktension {BJ핑텐} ~ Ty Dolla $ign Ego Death + Cardi B WAP twerk"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-18",
      "2026-12-16",
      "2026-12-15",
      "2026-12-11"
    ],
    "avatar": "https://kkakd.com/media/images/136f14b8ce47771373075589.jpg"
  },
  {
    "id": "tkuramatcha",
    "name": "抹茶",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "youtube",
        "vid": "_p-Cak227Xo",
        "title": "쿠라맛챠tkuramatcha"
      },
      {
        "source": "youtube",
        "vid": "8Am6RULxviQ",
        "title": "2026 11 03 tkuramatcha 01 08 53 000 01 13 02 167"
      },
      {
        "source": "youtube",
        "vid": "q1qOGFOJwE4",
        "title": "2026 11 03 tkuramatcha 00 36 24 000 00 40 24 167"
      },
      {
        "source": "youtube",
        "vid": "7y2Orpo__TI",
        "title": "kbj Korean BJ tkuramatcha"
      },
      {
        "source": "youtube",
        "vid": "9FapNNKGaTQ",
        "title": "kbj Korean BJ tkuramatcha"
      },
      {
        "source": "youtube",
        "vid": "d2cZhljZRb0",
        "title": "Keto Matcha Latte, 防弹抹茶拿铁， 低碳, 生酮, 抗氧化! Bulletproof latte #shorts"
      },
      {
        "source": "youtube",
        "vid": "CqSS6fzZ5aQ",
        "title": "「末茶屯」火爆出新 「抹茶老北京烤鸭煎饼」风迷洛城丨地方新闻 美国城市卫视"
      },
      {
        "source": "youtube",
        "vid": "Qp8RMSckWj8",
        "title": "【老北京稻香村】大搜索！稻香村里的抹茶点心 原谅色儿有哪些"
      },
      {
        "source": "youtube",
        "vid": "QvqTF04jqlc",
        "title": "抹茶控必看！上海抹茶甜點逛吃攻略！在滬吃一天抹茶需要花多少錢？一口氣集齊超火抹茶！ 🍵︱西边有座桥"
      },
      {
        "source": "youtube",
        "vid": "_jJNNT_szDw",
        "title": "[25]Matcha apple muffins #抹茶苹果小蛋糕 #rolledoats #matcha #applemuffins #healthy #fi"
      },
      {
        "source": "youtube",
        "vid": "QnCQTlZEnKk",
        "title": "抹茶控注意！正妹手把手教你DIY網美系甜點“抹茶髒髒包”《VS MEDIA》"
      },
      {
        "source": "youtube",
        "vid": "G3Ra9hYZsEo",
        "title": "「末茶屯」火爆出新  「抹茶老北京烤鸭煎饼」风迷洛城/Matcha Village launchs signature Peking duck crepe"
      },
      {
        "source": "youtube",
        "vid": "NFDKwHmge9k",
        "title": "抹茶红豆小奶方[#0008] Cream of honey beans with green tea #StayHome  #WithMe"
      },
      {
        "source": "youtube",
        "vid": "odV0hLIP5gs",
        "title": "重回宋代學飲茶！日本抹茶的源頭：宋代點茶是什麼？丨Shiyin 十音"
      },
      {
        "source": "youtube",
        "vid": "ohk92eFnuNc",
        "title": "【#廚房學神】自製抹茶紅豆燒餅　口感Q軟 爆餡流心紅豆"
      },
      {
        "source": "youtube",
        "vid": "ZhHb_7cyPEc",
        "title": "16) 热爱生活的网络抹茶经销商- Sunny Ren"
      },
      {
        "source": "youtube",
        "vid": "N2DuLONi38A",
        "title": "【祝抹茶寶寶生日快樂,天天開心💗/11.3】ft.@אניאנושי"
      },
      {
        "source": "youtube",
        "vid": "m5U3LdPt9CQ",
        "title": "末茶屯抗疫献爱心 杯杯抹茶暖人心 Matcha Village offering free matcha to medical workers during COVID-19 pandemic"
      },
      {
        "source": "youtube",
        "vid": "Imm9U1MlaBk",
        "title": "在北京吃到了抹茶奶冻菠萝包！！！抹茶脑袋狂喜！"
      },
      {
        "source": "youtube",
        "vid": "ku06d1VsyXg",
        "title": "Japanese Matcha Red Bean Dorayaki 红豆抹茶铜锣烧"
      },
      {
        "source": "youtube",
        "vid": "bJ-DbwRmuMY",
        "title": "抹茶红豆奶糕 夏日小清新甜品"
      },
      {
        "source": "youtube",
        "vid": "2x8fZXORBgo",
        "title": "中日抹茶爭霸戰?一場綠色黃金的世紀對決! 中國最窮省變身世界抹茶之都 產量4年飆6倍│全球新觀點 20260924@ustvbiz"
      },
      {
        "source": "youtube",
        "vid": "O-VIvClHISk",
        "title": "懒探店」寻找巴黎最最最好吃的抹茶 精致贪吃女孩必看！"
      },
      {
        "source": "youtube",
        "vid": "IiyRPpl11AE",
        "title": "【YOUZANG】日本160年抹茶制作历史，列治文 TSUJIRI 茶铺抹茶香味有多美味？"
      },
      {
        "source": "youtube",
        "vid": "rMaRc1Bs4qE",
        "title": "一〇八抹茶茶廊  １０８抹茶茶廊   台北京站分店  抹茶原味大判燒  抹茶原味車輪餅"
      },
      {
        "source": "youtube",
        "vid": "rmryyfdpxlc",
        "title": "探索台北京站美食廣場, 特別推介 抹茶茶廊 108 Explore Taipei Q Square Food Court: Featuring 108 Matcha Saro"
      },
      {
        "source": "youtube",
        "vid": "bnCfcouL5Cg",
        "title": "工作周丨抹茶节丨北京环球影城万圣节"
      },
      {
        "source": "youtube",
        "vid": "K9WvixC1Tdk",
        "title": "62 抹茶枣泥酥 Japanisches Matcha Jujube Gebäck北京精致糕点，人见人爱"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-15",
      "2026-12-14",
      "2026-12-10",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/aa2e7078c72be092f70d2114.webp"
  },
  {
    "id": "ulsandodud",
    "name": "雅西亚",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "soop",
        "vid": "167592737",
        "title": "휴방에 대처하는 쟌쟌스의 자세"
      },
      {
        "source": "youtube",
        "vid": "e_uqNFkvXEI",
        "title": "Ain’t A Party  - BJ 야시아 (ulsandodud)"
      },
      {
        "source": "youtube",
        "vid": "4nGPlA_mckI",
        "title": "BJ야시아 ulsandodud 2024 09 20"
      },
      {
        "source": "youtube",
        "vid": "GAxSFM_VWRg",
        "title": "BJ야시아(ulsandodud) 11724"
      },
      {
        "source": "youtube",
        "vid": "UVhn2QQpKjY",
        "title": "BJ야시아(ulsandodud) 117 nice"
      },
      {
        "source": "youtube",
        "vid": "19zWh4C_0Q0",
        "title": "BJ야시아 ulsandodud 2024 09 20"
      },
      {
        "source": "youtube",
        "vid": "3jHd90YLHEU",
        "title": "Panda Live TV 야시아 ❤️ ulsandodud ❤️ Korean"
      },
      {
        "source": "youtube",
        "vid": "sgRO34XTuU8",
        "title": "BJ야시아 (ulsandodud) has hiccups on SOOP (20 Nov 2026)"
      },
      {
        "source": "youtube",
        "vid": "46eANayxRxM",
        "title": "BJ야시아ulsandodud22408021"
      },
      {
        "source": "youtube",
        "vid": "mYCF_1QiJbE",
        "title": "BJ야시아ulsandodud4250126"
      },
      {
        "source": "youtube",
        "vid": "0TBYyBzDLVI",
        "title": "[ulsandodud] slender girl (LTNS!!)"
      },
      {
        "source": "youtube",
        "vid": "uZBfIoXUhNQ",
        "title": "BJ야시아(ulsandodud) 201123 (link under comment) #SHORT"
      },
      {
        "source": "youtube",
        "vid": "sEuVZlhryjo",
        "title": "ulsandodud 2025-01-16 ulsandodud(BJ야시아)"
      },
      {
        "source": "youtube",
        "vid": "lR73-8Olpcg",
        "title": "BJ야시아_ulsandodud_2024_09_20"
      },
      {
        "source": "youtube",
        "vid": "WB9EFPpiCbs",
        "title": "BJ야시아ulsandodud12412238"
      },
      {
        "source": "youtube",
        "vid": "CrTRWs8EaJU",
        "title": "BJ야시아ulsandodud3240609"
      },
      {
        "source": "youtube",
        "vid": "GcHZFq9neOw",
        "title": "BJ야시아ulsandodud12412239"
      },
      {
        "source": "youtube",
        "vid": "EbBvw48xXCA",
        "title": "BJ야시아ulsandodud12412237"
      },
      {
        "source": "youtube",
        "vid": "EKOs7BrEBR0",
        "title": "BJ야시아ulsandodud12412236"
      },
      {
        "source": "youtube",
        "vid": "gcT-0yIsuUk",
        "title": "BJ야시아ulsandodud1241223-4"
      },
      {
        "source": "youtube",
        "vid": "suPomWM9aHw",
        "title": "BJ야시아ulsandodud12412235"
      },
      {
        "source": "youtube",
        "vid": "ikLNlvBVsYg",
        "title": "BJ야시아ulsandodud12412233"
      }
    ],
    "dates": [
      "2026-12-17",
      "2026-12-14",
      "2026-12-12",
      "2026-12-06",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/ae1f8a33e6fa9deaf56661c3.webp"
  },
  {
    "id": "1004ysus",
    "name": "小画家",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "youtube",
        "vid": "TPgm_wx5ua8",
        "title": "[4K] 둘기얏 (1004ysus) -  Sexy Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "z3gcUXGaijI",
        "title": "【둘기얏/混剪】摩托摇~ 오토바이 RAIDER~｜1004ysus｜韩国BJ｜Twitch｜性感热舞  Korean Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "9xcuesuZq4o",
        "title": "【둘기얏 1004ysus】핫해 Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "G2ktPIrF14Y",
        "title": "【둘기얏/混剪】Gambare Gambare Senpai~ ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "XuWNV_WqvN8",
        "title": "【둘기얏/混剪】오빠 달려 붕붕2｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "Wc_DC6w2-cQ",
        "title": "【둘기얏/混剪】Caramelldansen2~ ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "f_LKxDLLBdA",
        "title": "【둘기얏/混剪】Toca Toca~ ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "NhcxxthooeU",
        "title": "【둘기얏/混剪】叮叮当当~ ｜See Tihn｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "NUxOmugYNMo",
        "title": "【둘기얏/混剪】오빠 달려 붕붕｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "MFzO3swK134",
        "title": "【둘기얏/混剪】叮叮当当2~ ｜See Tihn｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "iaP46eT85QU",
        "title": "【둘기얏/混剪】Gucci Boy ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "FruhhjR3BWo",
        "title": "【Banana Cha Cha】香蕉来了2~BANANA CHACHA ｜바나나차차｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "yl2atHmUM_I",
        "title": "귀여운 춤추는 소녀 - 1004ysus #twitch #clips #dance #girls#girldance"
      },
      {
        "source": "youtube",
        "vid": "wSFHcVsVf34",
        "title": "【둘기얏/混剪】来只小猫咪2~Be your cat｜츄정｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "Znq9q9x-ibc",
        "title": "【둘기얏/混剪】来只小猫咪~Be your cat｜츄정｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "eMIv7cA-Vnc",
        "title": "【둘기얏/混剪】香蕉来了~Banana Cha Cha ｜바나나차차｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "zDcsP3wz5gc",
        "title": "【둘기얏/混剪】Bumble Bee~ 大黄蜂来了3~ ｜韩国kpop｜Twitch｜性感热舞  Korean BJ｜1004ysus｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "quuwm46P_Js",
        "title": "【둘기얏/混剪】Caramelldansen~ ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "yU3AgKjrQrg",
        "title": "【둘기얏/混剪】Bumble Bee~ 大黄蜂来了2~ ｜韩国kpop｜Twitch｜性感热舞  Korean BJ｜1004ysus｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "3YA6JQxpILw",
        "title": "【둘기얏/混剪】Bumble Bee~ 大黄蜂来了~ ｜韩国kpop｜Twitch｜性感热舞  Korean BJ｜1004ysus｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "1TuV9mZdgL0",
        "title": "둘기얏/1004ysus 그녀는 화끈하고 아름다워요, 그렇죠?그녀가 춤을 추는 동안 그녀의 가슴은 펄럭인다.그녀는 몸을 잘 유지하고 있었다."
      },
      {
        "source": "youtube",
        "vid": "K8sJHprwzJs",
        "title": "korean bj dance 1004ysus 不小心走光 240323 前輩舞"
      },
      {
        "source": "youtube",
        "vid": "9jcuxXhgZG8",
        "title": "둘기얏 1004ysus Rider #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "krcc9th2npY",
        "title": "둘기얏1004ysus 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "ZjnV6teKjvs",
        "title": "둘기얏 1004ysus Daisuki  #1004ysus #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "TUwiXSQirv4",
        "title": "둘기얏 1004ysus Bumble Bee Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "L8l_woUrtJg",
        "title": "1004ysus - Phút Hơn #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "2jOaPyUovkw",
        "title": "【둘기얏 1004ysus】Meow Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "JtH1lx8PZdE",
        "title": "둘기얏/1004ysus dance cover@ 2023-12-10"
      },
      {
        "source": "youtube",
        "vid": "-7W_vO1XFnI",
        "title": "【둘기얏-1004ysus】 둘기얏 韓國正妹 #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "XCU3MUt_wQs",
        "title": "[1080p] 둘기얏 (1004ysus) - Rider  Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "YhoylvF2y2k",
        "title": "[1080p] 둘기얏 (1004ysus) -  Be Your Cat Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "2yj5F_6L8-k",
        "title": "둘기얏1004ysus Be Your Cat Dance Cover  20231018"
      },
      {
        "source": "youtube",
        "vid": "x13EqZS7b8U",
        "title": "둘기얏  1004ysus #1004ysus #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "TUib0ZawimQ",
        "title": "BJ [둘기얏|1004ysus] Rider Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "ySZ3xrK_EtI",
        "title": "[둘기얏/1004ysus] See Tình (Dance Cover) | 20231221"
      },
      {
        "source": "youtube",
        "vid": "CbGam4OGUXQ",
        "title": "1004ysus (둘기얏) | Gambare Gambare Senpai | Dance"
      },
      {
        "source": "youtube",
        "vid": "n6IRT55u7j8",
        "title": "【둘기얏-1004ysus】See Tình (Dance Cover) #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "GUpN9jB4rmU",
        "title": "1004ysus  - 둘기얏 韓國正妹 #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "-7Hm4U4j-DA",
        "title": "둘기얏 1004ysus KIDDING   ISEGYE IDOL Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "RqP9_dz5cZ4",
        "title": "DANCE 둘기얏-1004ysus 😍"
      },
      {
        "source": "youtube",
        "vid": "DgulYoyypAU",
        "title": "1004ysus - 기얏 韓國正妹 #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "EGz9oT4B5MI",
        "title": "[1080p] 둘기얏 (1004ysus) - Daisuki(大好き) Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "jijwMp5TKzM",
        "title": "#afreecatv #高级福利 #舞蹈 #巨乳 #女主播 #1004ysus"
      },
      {
        "source": "youtube",
        "vid": "HytpfF4mTb8",
        "title": "1004ysus（2）"
      },
      {
        "source": "youtube",
        "vid": "ZaOcQgbxMOs",
        "title": "1004ysus 2024/03/02 _2"
      },
      {
        "source": "youtube",
        "vid": "Lx-B5nsyPRs",
        "title": "AFREECATV 둘기얏  1004YSUS"
      },
      {
        "source": "youtube",
        "vid": "Fn9i7qhltSs",
        "title": "둘기얏(1004ysus)-E:ku"
      },
      {
        "source": "youtube",
        "vid": "Y6vqCd9jg14",
        "title": "1004ysus 2024/02/12"
      },
      {
        "source": "youtube",
        "vid": "DBSEnYf9oes",
        "title": "둘기얏(1004ysus)-Super Yuppers!"
      },
      {
        "source": "youtube",
        "vid": "aO8Via-bkms",
        "title": "둘기얏/1004ysus part of the live @ 2024-02-24"
      },
      {
        "source": "youtube",
        "vid": "K_neeztW_1s",
        "title": "둘기얏/1004ysus part of the live@ 2023-12-13"
      },
      {
        "source": "youtube",
        "vid": "uECGBTgWe_E",
        "title": "둘기얏(1004ysus)-さくらんぼ"
      },
      {
        "source": "youtube",
        "vid": "u-Aw00OYm44",
        "title": "1004ysus 2024/03/31"
      },
      {
        "source": "youtube",
        "vid": "ffA_trE1Skk",
        "title": "둘기얏/1004ysus part of the live @ 2024-02-12"
      },
      {
        "source": "youtube",
        "vid": "4oXpzrXLJwo",
        "title": "Korean Bj - 둘기얏(1004ysus)"
      },
      {
        "source": "youtube",
        "vid": "3gCtsVkhiwQ",
        "title": "1004ysus"
      },
      {
        "source": "youtube",
        "vid": "m8sNv5m4wPU",
        "title": "#Afreeca #둘기얏  #1004ysus  #bengbeng"
      },
      {
        "source": "youtube",
        "vid": "XpZGtqQl4Jo",
        "title": "巴塞罗那小画家"
      },
      {
        "source": "youtube",
        "vid": "Qihmkvgb9dQ",
        "title": "10_APRENDA CHINO MANDARIN CON CANCIONES我是小画家 (VOCABULARIO)"
      },
      {
        "source": "youtube",
        "vid": "zmDr8lpRtUs",
        "title": "小蓓蕾组合 - 粗心的小画家"
      },
      {
        "source": "youtube",
        "vid": "-B9KiTzkVkE",
        "title": "自闭小画家Tony梦想周游全世界 Autistic little painter Tony dreams of traveling around the world 赫掌门论自闭江湖29"
      },
      {
        "source": "youtube",
        "vid": "ck3YyldnqYI",
        "title": "粗心的小画家 (古筝版)"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-18",
      "2026-12-13",
      "2026-12-05"
    ],
    "avatar": "https://kkakd.com/media/images/9b6104bf48e22104f7094156.jpg"
  },
  {
    "id": "2do2do2",
    "name": "朵怡",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "youtube",
        "vid": "POKQpH6_064",
        "title": "啊~BJ 2do2do2 - 1"
      },
      {
        "source": "youtube",
        "vid": "-koITqbLLxU",
        "title": "도이♡ (2do2do2) KBJ Dance Highlights Pt. 1 | SOOP AfreecaTV (직캠 댄스 모음)"
      },
      {
        "source": "youtube",
        "vid": "9BIWhys0tgg",
        "title": "2do2do2   2026 10 11"
      },
      {
        "source": "youtube",
        "vid": "4utAj7qxu90",
        "title": "도이 | 2do2do2 | KBJ"
      },
      {
        "source": "youtube",
        "vid": "IwXvvd3cIkE",
        "title": "BJ도이 (2do2do2) - Natural H-cup E:ku 이쿠욧 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "Nu_KRLMaPdY",
        "title": "The Heels Sat This One Out 👠| 4K Dance | 2do2do2"
      },
      {
        "source": "youtube",
        "vid": "IsRVFmWm99E",
        "title": "BJ도이 (2do2do2) - Natural H-cup Ganbare Senpai 간바레 센빠이"
      },
      {
        "source": "youtube",
        "vid": "OFbf0qQsKPo",
        "title": "祝我生日快樂 朵怡COVER"
      },
      {
        "source": "youtube",
        "vid": "a9l2M5guyWY",
        "title": "我真的受傷了　朵怡COVER"
      },
      {
        "source": "youtube",
        "vid": "nHAGM7G2Lt4",
        "title": "도이 | 2do2do2 | KBJ"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-11",
      "2026-12-08",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/1152e6dab85d72ef58cf5105.jpg"
  },
  {
    "id": "babyrimi",
    "name": "狐霖",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "youtube",
        "vid": "diIPZcpH3kE",
        "title": "#afreeca  #babyrimi  #섹시 댄스 #sexy dance #여성 생방송 #섹시한 #Korea #BJ"
      },
      {
        "source": "youtube",
        "vid": "rC_xEm99aKU",
        "title": "BJ여우림(babyrimi) Bubble Pop! - Korean bj sexy dance afreecatv | BJ叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "o8_kxX-CatU",
        "title": "BJ여우림 (babyrimi) - Korea BJ sexy dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "U3R26Qxdzeo",
        "title": "BJ여우림(babyrimi) Come Back Down - Korean bj sexy dance afreecatv | BJ叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "yRLAfa3GST8",
        "title": "韩国主播 叶林 热舞 babyrimi KBJ SEXY DANCE SOOPLIVE"
      },
      {
        "source": "youtube",
        "vid": "7RM-M25KOFQ",
        "title": "性感舞蹈 sexy dance 여우림 babyrimi 27 07 22 2"
      },
      {
        "source": "youtube",
        "vid": "LmejXouCpRU",
        "title": "性感舞蹈 sexy dance 여우림 babyrimi 27 07 22 1"
      },
      {
        "source": "youtube",
        "vid": "WptqBvn6YhE",
        "title": "KBJ  여우림  babyrimi  约林   pick dress sexy aseductive 巨乳极致性感诱惑 260323"
      },
      {
        "source": "youtube",
        "vid": "gyW9DQHbi5c",
        "title": "BJ여우림 (babyrimi) - Saxophone Magic - KBJ dance - 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "sXm8-3CSU14",
        "title": "韩国女主播  热舞分享 直播录制  KBJ babyrimi Dance sooplive afreecatv pandatv"
      },
      {
        "source": "youtube",
        "vid": "LKp3YDB1P8o",
        "title": "BJ여우림 (babyrimi) - Party Train - Korea BJ dance - afreecatv 韩国女主播 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "FL9AdLNz2B0",
        "title": "BJ여우림 (babyrimi) -  하이힐 (High Heels) - KBJ dance afreecatv - 叶林 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "HyNXRV8ruHY",
        "title": "BJ여우림 (babyrimi) - Yasisi - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "_rlyFsAsYX8",
        "title": "BJ여우림 (babyrimi) - Party Train --Korea BJ dance - afreecatv 叶林 火车摇 热舞"
      },
      {
        "source": "youtube",
        "vid": "P3NL89xlbV8",
        "title": "BJ여우림 (babyrimi) - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "8BQCpXpAwFk",
        "title": "BJ여우림 (babyrimi) - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "UStSgr4yMkc",
        "title": "BJ여우림 (babyrimi) - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "t-bIq-4qdac",
        "title": "BJ여우림 (babyrimi) - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "SlSwwMX2LW0",
        "title": "BJ여우림 (babyrimi) - Korea BJ dance - afreecatv 叶林 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "kfyNcra_CYc",
        "title": "babyrimi 20230925  韩国女主播bj热舞"
      },
      {
        "source": "youtube",
        "vid": "gG9_BIi_cM8",
        "title": "Kbj Korean bj babyrimi dance"
      },
      {
        "source": "youtube",
        "vid": "GeUzec11ukg",
        "title": "babyrimi   Korean Dance"
      },
      {
        "source": "youtube",
        "vid": "LpEskT6orOE",
        "title": "Korean bj babyrimi dance kbj #kpop #asian #korean #japan #dance #shortvideo #ree"
      },
      {
        "source": "youtube",
        "vid": "ajg6NoSe4YQ",
        "title": "KBJToday - BJ여우림 babyrimi - Korea BJ dance"
      },
      {
        "source": "youtube",
        "vid": "IssjI7GgaP8",
        "title": "여우림♡ / babyrimi #dance #viralvideo #afreecatv #bts #btsarmy #blackpink #kpop #youtubeshorts #korean"
      },
      {
        "source": "youtube",
        "vid": "P7TI2BUdbt8",
        "title": "kbj babyrimi dance"
      },
      {
        "source": "youtube",
        "vid": "tq7qzTNC8EI",
        "title": "babyrimi 20231001korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "lSBdcA6YqEM",
        "title": "babyrimi -  Korean Dance #foryou #viral #viralvideo #viralshorts #video #girlfriends"
      },
      {
        "source": "youtube",
        "vid": "O8EG4l0WHbw",
        "title": "Korean bj babyrimi dance kbj #kpop #korean #asia #japan #dance #shortvideo #asian"
      },
      {
        "source": "youtube",
        "vid": "yDG89mNeIxo",
        "title": "KBJToday - Korean BJ #dance Countdown  BJ여우림♡babyrimi dance girl"
      },
      {
        "source": "youtube",
        "vid": "aKexMJHWV90",
        "title": "여우림♡ / babyrimi cute dance Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "NM6jdp7ku58",
        "title": "KBJToday - 여우림 babyrimi   Korea BJ Dance Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "CB4lFDHIzsw",
        "title": "babyrimi 韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover dance/韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "sxYxOYn45wE",
        "title": "KBJ  babyrimi #pandalive  #korean  #dance  #pandaclass  #jcrew  #mscrewpodcast  #햄찡 #girl"
      },
      {
        "source": "youtube",
        "vid": "z5CRV-jXHA4",
        "title": "babyrimi sooptv 🔥😍"
      },
      {
        "source": "youtube",
        "vid": "kFHGM8Nsnig",
        "title": "아잉지수:) babyrimi 大長腿黑絲🔥馬尾妹😍 - Full Moon"
      },
      {
        "source": "youtube",
        "vid": "7o1axVdmU88",
        "title": "Korean BJ 여우림 babyrimi"
      },
      {
        "source": "youtube",
        "vid": "z0pXG3Fk9mU",
        "title": "babyrimi split00"
      },
      {
        "source": "youtube",
        "vid": "gupdwXirXd4",
        "title": "韩国女主播 Korea BJ sooplive babyrimi 2026 05 11 212119"
      },
      {
        "source": "youtube",
        "vid": "CPT9BVNaTrQ",
        "title": "babyrimi 2024/03/14"
      },
      {
        "source": "youtube",
        "vid": "zez2pDcSpl4",
        "title": "babyrimi 20260314 split01"
      },
      {
        "source": "youtube",
        "vid": "jXuPwwhcuRk",
        "title": "아잉지수:) babyrimi 🪭😍 - E:ku"
      },
      {
        "source": "youtube",
        "vid": "wGW_Q2pOIvk",
        "title": "babyrimi  2024/04/16"
      },
      {
        "source": "youtube",
        "vid": "ABjksUUTc94",
        "title": "20261218 狐霖的後室 RPG｜Hulin Backrooms RPG ft 四月 玥玥 小熊"
      },
      {
        "source": "youtube",
        "vid": "JoRqPnsUJuM",
        "title": "🦊 狐霖的後室 RPG 💡 | Steam 官方預告片 | 在後室裡面玩TRPG跑團吧"
      },
      {
        "source": "youtube",
        "vid": "gGfSCUDqbIM",
        "title": "【狐霖的後室RPG】12/20 大更新~ 開團~｜小蝙｜圖奇雙開"
      },
      {
        "source": "youtube",
        "vid": "Z9xdA2nZp9g",
        "title": "20261125 狐霖的後室 RPG｜Hulin Backrooms RPG ft 四月 小蘋"
      },
      {
        "source": "youtube",
        "vid": "29glI87UQzY",
        "title": "20261206 狐霖的後室 RPG｜Hulin Backrooms RPG ft 四月 玥玥 九官鳥"
      },
      {
        "source": "youtube",
        "vid": "EymsR9vKBg0",
        "title": "20261205 狐霖的後室 RPG｜Hulin Backrooms RPG ft 四月 玥玥"
      },
      {
        "source": "youtube",
        "vid": "XHUCsX7Bsdo",
        "title": "【狐霖的後室 RPG】13@(*「00^^5 | 白成 亞豬聯動 271128"
      },
      {
        "source": "youtube",
        "vid": "6oNd7rhu2ic",
        "title": "babyrimi 20260314 02"
      }
    ],
    "dates": [
      "2026-12-12",
      "2026-12-11",
      "2026-12-06",
      "2026-12-03"
    ],
    "avatar": "https://kkakd.com/media/images/b659d11b4195e33b1c345054.jpg"
  },
  {
    "id": "dearhal",
    "name": "韩雅",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "youtube",
        "vid": "LuGMGWxioTU",
        "title": "kbj26022328 dearhal pink checkered bikini | dance performance"
      },
      {
        "source": "youtube",
        "vid": "P7RZmAH6OkY",
        "title": "심청이(dearhal) 261205 dance"
      },
      {
        "source": "youtube",
        "vid": "vYjKCr9smr8",
        "title": "심청이 dearhal 20260107 dance"
      },
      {
        "source": "youtube",
        "vid": "IKl51sWsQ1E",
        "title": "Shimcheong dearhal 05/19/2026 dance2"
      },
      {
        "source": "youtube",
        "vid": "o59bTKr9xYQ",
        "title": "심청이(dearhal) 261123 dance"
      },
      {
        "source": "youtube",
        "vid": "B1wcbpXAN8I",
        "title": "Shimcheong dearhal 05/19/2026 dance1"
      },
      {
        "source": "youtube",
        "vid": "3rH-Drww_j0",
        "title": "심청이 dearhal 20251209 dance"
      },
      {
        "source": "youtube",
        "vid": "3TEe3U3CKHI",
        "title": "심청이(dearhal) 261205 dance"
      },
      {
        "source": "youtube",
        "vid": "GP__3ZOuW4k",
        "title": "심청이 dearhal 20251205 dance2"
      },
      {
        "source": "youtube",
        "vid": "78e1xuNxMjA",
        "title": "심청이(dearhal) 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "ycxYtYuhvAc",
        "title": "심청이 dearhal 20251205 dance1"
      },
      {
        "source": "youtube",
        "vid": "222opq8agtg",
        "title": "Simcheong dearhal 20260301 dance"
      },
      {
        "source": "youtube",
        "vid": "Rlh6XONgzLw",
        "title": "dearhal"
      },
      {
        "source": "youtube",
        "vid": "9Ir5FtWaNeg",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "f3yJSYf2pzc",
        "title": "dearhal 2026 05 23 Highlights"
      },
      {
        "source": "youtube",
        "vid": "7UpaQMHLTE0",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "yGqNuGFpJGo",
        "title": "심청이(dearhal)"
      },
      {
        "source": "youtube",
        "vid": "3t8at1VL5uA",
        "title": "dearhal 20260519192320 1 6105"
      },
      {
        "source": "youtube",
        "vid": "mcVECRUie_0",
        "title": "BJ韓雅 dearhal 007"
      },
      {
        "source": "youtube",
        "vid": "E_YOiAHUqsA",
        "title": "dearhal千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "lKDZf-2wFao",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "H48kGmbCr6o",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "dKNE65m25Vg",
        "title": "dearhal千元私人订制更多福利定制加Q3854466710完整版在会员群"
      },
      {
        "source": "youtube",
        "vid": "oqUCXy9KxXc",
        "title": "심청이(dearhal)"
      },
      {
        "source": "youtube",
        "vid": "yZ3_IL7qByg",
        "title": "dearhal 2026 05 24 Highlights"
      },
      {
        "source": "youtube",
        "vid": "ioc74PW7N3g",
        "title": "dearhal 20260108"
      },
      {
        "source": "youtube",
        "vid": "DSamaJqsEcM",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "gXaKNGs1gzI",
        "title": "dearhal 20260310"
      },
      {
        "source": "youtube",
        "vid": "u_wtBWk2kqo",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "cRasD9lCDgw",
        "title": "dearhal 2026 06 15 Highlights"
      },
      {
        "source": "youtube",
        "vid": "z3YwO1VNgIM",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "JQFJ608xYHs",
        "title": "dearhal 2026 06 05 Highlights"
      },
      {
        "source": "youtube",
        "vid": "ktZXuN6b8RQ",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "ic0b7xzXSrs",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "8tAKJqTYQ04",
        "title": "심청이(dearhal)"
      },
      {
        "source": "youtube",
        "vid": "yZ4MhL9AOes",
        "title": "심청이(dearhal)"
      },
      {
        "source": "youtube",
        "vid": "DiDEuvh5ebE",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "EJES8RoxWDE",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "-cB3J1JUyDU",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "1YMk_3SfBn8",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "nTNqmhAeqaU",
        "title": "심청이(dearhal)"
      },
      {
        "source": "youtube",
        "vid": "_gW9BJNNFOo",
        "title": "dearhal"
      },
      {
        "source": "youtube",
        "vid": "MmUsDwX3lLw",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "rp8ns9bWVDA",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "yqvch-jfd2Y",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "lqSjIK37T30",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "uGGRKfN0WmU",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "gECsLU2azkw",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "AQ4oNAlAHvo",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "ZsDZd-Di2f4",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "7V_8azLxpEA",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "4xUukloOG6o",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "MB3kdW1eqxk",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "A4--jw_Pd0g",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "PZopBeAWXyc",
        "title": "심청이 | dearhal | KBJ"
      },
      {
        "source": "youtube",
        "vid": "AAqsQWykpNk",
        "title": "심청이 | dearhal | KBJ"
      }
    ],
    "dates": [
      "2026-12-15",
      "2026-12-14",
      "2026-12-05",
      "2026-12-03"
    ],
    "avatar": "https://kkakd.com/media/images/f6eacb0fa9b5067a6d32901c.jpg"
  },
  {
    "id": "hanny27",
    "name": "玫瑰",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "youtube",
        "vid": "P0eirEyAoH4",
        "title": "Sexy Korea BJ Dance HOT hanny27"
      },
      {
        "source": "youtube",
        "vid": "tEEtXb6XmHY",
        "title": "4K Korean BJ Dance |AfreecaTV 韩国女主播hanny27 可爱 大尺度 舞蹈 抖臀诱惑｜可爱兔子舞｜2024最新舞蹈精选｜korea sexy lady dance"
      },
      {
        "source": "youtube",
        "vid": "XlLylVZpqt8",
        "title": "Korean Bj hanny27 Sexy Dance 韩国BJ主播性感舞蹈 24"
      },
      {
        "source": "youtube",
        "vid": "lXJqIjYrG0M",
        "title": "Korean Bj hanny27 Sexy Dance 韩国BJ主播性感舞蹈 18"
      },
      {
        "source": "youtube",
        "vid": "lJk0t1GeSNw",
        "title": "Korean BJ Dance | AfreecaTV韩国女主播 로즈쨈 玫瑰酱 hanny27 热舞  大摆锤｜性感走光露臀舞蹈| 2024"
      },
      {
        "source": "youtube",
        "vid": "tRdkJkxDIk4",
        "title": "KBJ Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV｜抖音 网易cc"
      },
      {
        "source": "youtube",
        "vid": "GzeKZFBivfg",
        "title": "女主播系列 hanny27 Korean BJ Dance AfreecaTV 多視角性感熱舞  15分長片請享用"
      },
      {
        "source": "youtube",
        "vid": "aPzqNNv0w88",
        "title": "Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV kbj | 韩国女主播hanny27 性感舞蹈"
      },
      {
        "source": "youtube",
        "vid": "RV1j5wtm8Qk",
        "title": "Hanny27 - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "iUc75S-plHQ",
        "title": "Some Hanny27 Challenges! // Geometry Dash"
      },
      {
        "source": "youtube",
        "vid": "8acjvbsy-5A",
        "title": "Fragmented Colors - Pawis7, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "JuxTMIn4JwU",
        "title": "Nubb - VyTheCreator, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "PLkDyVV93YY",
        "title": "Modern Pixel Arts - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "6idfvYOZtIE",
        "title": "Brisa - SebasuGD, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "gCazGk6f8tY",
        "title": "Parce II - Am0r, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "Fyg6-qU_STM",
        "title": "moo moo moo - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "YakBdk-9RVo",
        "title": "Hanny Vibes - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "OkkpudjE6UU",
        "title": "How my \"Mulpan Challenge\" get top!! // Hanny27 stories"
      },
      {
        "source": "youtube",
        "vid": "Dw6yS9SLFX0",
        "title": "baisic - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "4yb4Ok8PFB0",
        "title": "Together - Sebasthian60, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "K90eBbxs-yY",
        "title": "[NONG] daniwell - Linear Slope (layout) - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "apNi_y3Rhp4",
        "title": "pamaypay - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "8I6YKS249j4",
        "title": "Hanny and Friends - Hanny27, Twandash & more"
      },
      {
        "source": "youtube",
        "vid": "OAaoOtpTEEo",
        "title": "Modern Pixel by Hanny27 (me) - progress #1"
      },
      {
        "source": "youtube",
        "vid": "Q-zwricYhj8",
        "title": "Serve Up 2 (collab with @Hanny27 )"
      },
      {
        "source": "youtube",
        "vid": "Wd8vP1rdJws",
        "title": "Kasu06 part in Hanny and Friends 2 by Hanny27 (me) & more"
      },
      {
        "source": "youtube",
        "vid": "HJgwVvQgbv0",
        "title": "SupaCLUCK by Hanny27 (me) - progress #2"
      },
      {
        "source": "youtube",
        "vid": "baBCM77yDlE",
        "title": "Unnamed 6 by Hanny27 (me) & Mistls - progress #2"
      },
      {
        "source": "youtube",
        "vid": "NZ45OKWiWFs",
        "title": "Rainbow Energy - Cesardavid21GD, Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "Fd5dAFUl7Qo",
        "title": "Picturesque - StarLyGMD, Hanny27, Tfor1 & Aerid"
      },
      {
        "source": "youtube",
        "vid": "iPU9lZ4_AQ0",
        "title": "Arrownote part in Hanny and Friends 2 by Hanny27 (me) & more"
      },
      {
        "source": "youtube",
        "vid": "jExaxwMpsiA",
        "title": "Hanny27 Fragmented Colors part - progress #1"
      },
      {
        "source": "youtube",
        "vid": "Dx9adkICeRI",
        "title": "I BEATING ALL LEVELS FROM HANNY27 | Geometry Dash 2.208 @Hanny27"
      },
      {
        "source": "youtube",
        "vid": "xOKzDhSs1Sc",
        "title": "Nyanco by Hanny27 | Geometry Dash"
      },
      {
        "source": "youtube",
        "vid": "D3HTJeGnbdk",
        "title": "Unnamed 6 - Hanny27 & Mistls"
      },
      {
        "source": "youtube",
        "vid": "r8CzRTPk2OQ",
        "title": "Hanny Vibes by Hanny27 (me) - progress #4"
      },
      {
        "source": "youtube",
        "vid": "VO1tOgiimzs",
        "title": "Pawis7 part in \"Hanny and Friends\" by Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "HR9htHYYGz8",
        "title": "latteeee & DeadVoxelx parts in Yulo by Hanny27 (me) & more"
      },
      {
        "source": "youtube",
        "vid": "8s3uH9FDYDk",
        "title": "the kiannuh - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "4RCAVg8Ndy0",
        "title": "My Part in \"Hanny and Friends 2\" by Hanny27 & more | Geometry Dash 2.2"
      },
      {
        "source": "youtube",
        "vid": "Wzkenxp6nao",
        "title": "SupaCLUCK by Hanny27 (me) - progress"
      },
      {
        "source": "youtube",
        "vid": "uaL_X8-hjd0",
        "title": "@Galaxnium And @Hanny27 Split Animation Meme"
      },
      {
        "source": "youtube",
        "vid": "OHAn-gd6m6U",
        "title": "Geometry Dash - Hanny Birthday 2 - By Hanny27 & More (Harder) 100% Complete (3 coins)"
      },
      {
        "source": "youtube",
        "vid": "EomGf2IT5sQ",
        "title": "Hanny Birthday - Hanny27 & YunHaSeu14"
      },
      {
        "source": "youtube",
        "vid": "6aSw7eIy8bY",
        "title": "(All Coins) SupaCLUCK by Hanny27 - Geometry Dash"
      },
      {
        "source": "youtube",
        "vid": "yTqQnz6P6ho",
        "title": "toyfoxy part in Hanny and Friends 2 by Hanny27 (me) & more"
      },
      {
        "source": "youtube",
        "vid": "HDqm4Uqyyi8",
        "title": "water level by Hanny27 (me) & Kasu06 - progress #3 (first part)"
      },
      {
        "source": "youtube",
        "vid": "d5tBIDiB7vU",
        "title": "Exploder - 3ddie, Hanny27 & KoromiGD"
      },
      {
        "source": "youtube",
        "vid": "J3gpdOnQi_w",
        "title": "??? by Hanny27 (me) & YunHaSeu14 - progress #1"
      },
      {
        "source": "youtube",
        "vid": "JsbQeZQlh6U",
        "title": "Hanny Birthday 2 - Hanny27, CireGDGaming, Wkgoated & Krboy369"
      },
      {
        "source": "youtube",
        "vid": "Fu-Q6vwJZPI",
        "title": "Geometry Dash - Hanny and Friends 2 by Hanny27 (harder 7 star) | 15,000 harders. ID: 110325840"
      },
      {
        "source": "youtube",
        "vid": "ezzmXV_30pk",
        "title": "\"Lovefall\" By SebasuGD and @Hanny27  | Geometry Dash 2.2"
      },
      {
        "source": "youtube",
        "vid": "7zpevY2oMt8",
        "title": "AisuAura part in \"Hanny and Friends\" by Hanny27 & more"
      },
      {
        "source": "youtube",
        "vid": "WdLcEQK86Zk",
        "title": "Hanny27 by FloryFlux (me) | Geometry Dash"
      },
      {
        "source": "youtube",
        "vid": "Y-sWfs8QV5s",
        "title": "[116792102] Modern Pixel Arts (by Hanny27, Hard) [Geometry Dash]"
      },
      {
        "source": "youtube",
        "vid": "WL32iipK1tQ",
        "title": "jazzy thing - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "NyVoO_3gQys",
        "title": "\" Electric fan \" by Hanny27 [ALL COINS] | Geometry Dash Daily"
      },
      {
        "source": "youtube",
        "vid": "TAY9rltFM-4",
        "title": "??? by Hanny27 (me) & YunHaSeu14 - progress #2"
      },
      {
        "source": "youtube",
        "vid": "PKi9uPrsAiU",
        "title": "epik glow - Hanny27, Cesardavid21GD & more"
      },
      {
        "source": "youtube",
        "vid": "YTvkqXTYXBc",
        "title": "hanny27 part0"
      },
      {
        "source": "youtube",
        "vid": "tLbts4zJJVQ",
        "title": "【色狗嗅韓妞】KBJ｜暗黑紅玫瑰馬甲裙！極限平口X薄紗透光，高貴誘惑肉感暴走，防線全毀視覺重力壓迫！"
      },
      {
        "source": "youtube",
        "vid": "z7TKCZoaOVk",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 103"
      },
      {
        "source": "youtube",
        "vid": "5T6hkL9rCVQ",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 101"
      },
      {
        "source": "youtube",
        "vid": "Nq0ijnpsFKQ",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 94"
      },
      {
        "source": "youtube",
        "vid": "TNfU-_eKjFA",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 93"
      },
      {
        "source": "youtube",
        "vid": "VQoVvHz57r0",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 92"
      },
      {
        "source": "youtube",
        "vid": "w1YbwSx6Du0",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 88"
      },
      {
        "source": "youtube",
        "vid": "WAlXIM4l6Bw",
        "title": "KBJ | BJ 로즈쨈♥ hanny27 | Ep. 87"
      },
      {
        "source": "youtube",
        "vid": "z09nimUwOeM",
        "title": "hanny27 20260309"
      }
    ],
    "dates": [
      "2026-12-14",
      "2026-12-10",
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/30d9eb5113b61a51978bc2ee.jpg"
  },
  {
    "id": "aidaid00",
    "name": "尤彩琳",
    "platform": "SOOP",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "cpBqjiEpLso",
        "title": "Korean BJ sexy dance | bj유채린aidaid00"
      },
      {
        "source": "youtube",
        "vid": "TMlTSle0_DU",
        "title": "Korean BJ sexy dance | bj유채린aidaid00(3)"
      },
      {
        "source": "youtube",
        "vid": "qPKOkoLwnqw",
        "title": "Korean BJ sexy dance | bj유채린aidaid00"
      },
      {
        "source": "youtube",
        "vid": "IzVapb_GfNQ",
        "title": "Korean BJ sexy dance | bj유채린aidaid00(5)"
      },
      {
        "source": "youtube",
        "vid": "Bz-RVpHgWqI",
        "title": "Korean BJ sexy dance | bj유채린aidaid00(4)"
      },
      {
        "source": "youtube",
        "vid": "tH-_zR77viA",
        "title": "【KBJ】 aidaid00  유채린_ 20240612   BGM：엉덩이가 큰 그녀  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "P2mnBBkO3V4",
        "title": "【KBJ】 aidaid00  유채린_ 20240610   BGM：엉덩이가 큰 그녀  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "VoYasOd5D2Y",
        "title": "aidaid00 0310"
      },
      {
        "source": "youtube",
        "vid": "fRPRekxXrbg",
        "title": "aidaid00 尤彩琳"
      },
      {
        "source": "youtube",
        "vid": "-GHrcwA02nY",
        "title": "유채린(aidaid00)"
      },
      {
        "source": "youtube",
        "vid": "1MIAZC02J0k",
        "title": "Sweet Vibe Dance Smooth Moves 유채린 (aidaid00) ❤️ Korean"
      },
      {
        "source": "youtube",
        "vid": "XFEgS3qKiJY",
        "title": "유채린(aidaid00)"
      },
      {
        "source": "youtube",
        "vid": "r1m7SQU_Ag4",
        "title": "유채린(aidaid00)"
      },
      {
        "source": "youtube",
        "vid": "JLTLgE44JTo",
        "title": "유채린(aidaid00)"
      },
      {
        "source": "youtube",
        "vid": "cYcz6jazoe0",
        "title": "유채린(aidaid00)"
      },
      {
        "source": "youtube",
        "vid": "caKxADFZ1Lo",
        "title": "尤彩琳 유채린 aidaid00 20260224"
      }
    ],
    "dates": [
      "2026-12-15",
      "2026-12-14",
      "2026-12-08"
    ],
    "avatar": "https://kkakd.com/media/images/2dbe2a1a87d6c6f97ba3e605.jpg"
  },
  {
    "id": "kimbbem5018",
    "name": "韩彩珠",
    "platform": "PandaTV",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "AKZJywCBIts",
        "title": "panda kimbbem5018"
      },
      {
        "source": "youtube",
        "vid": "SbaprSnUZGU",
        "title": "panda kimbbem5018 05/07/2026"
      },
      {
        "source": "youtube",
        "vid": "6JceNR-w4uU",
        "title": "panda kimbbem5018"
      },
      {
        "source": "youtube",
        "vid": "AvmtWa4ssGo",
        "title": "kimbbem 20260430"
      }
    ],
    "dates": [
      "2026-12-11",
      "2026-12-10",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/864d21787878920a57d804ee.jpg"
  },
  {
    "id": "nheaneezo1",
    "name": "泫妮",
    "platform": "PandaTV",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "S6JeqI5V_R8",
        "title": "[nheaneezo1]  I'll be back soon!!"
      },
      {
        "source": "youtube",
        "vid": "OJyQ7oQYyTg",
        "title": "【혠니♡-nheaneezo1】這牌子的好喝"
      }
    ],
    "dates": [
      "2026-12-08",
      "2026-12-05",
      "2026-12-02"
    ],
    "avatar": "https://kkakd.com/media/images/d34e857698dd22e74556cabf.jpg"
  },
  {
    "id": "qkrwldnjs614",
    "name": "朴智媛",
    "platform": "PandaTV",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "3yLmE1JqLHs",
        "title": "[BJ KR] @qkrwldnjs614 2 Phut Hon Sexy Dance🔥 "
      },
      {
        "source": "youtube",
        "vid": "oteGuZWK2bE",
        "title": "KBJ #QKRWLDNJS614 20261103 #1"
      },
      {
        "source": "youtube",
        "vid": "6Sp6Joy6CKo",
        "title": "KBJ #QKRWLDNJS614 20260911 #0"
      },
      {
        "source": "youtube",
        "vid": "cyLg8ODk-Yw",
        "title": "KBJ #QKRWLDNJS614 20261103 MARTINI"
      },
      {
        "source": "youtube",
        "vid": "6hqxlMk40QY",
        "title": "KBJ #QKRWLDNJS614 20261103 #2"
      },
      {
        "source": "youtube",
        "vid": "awSDzJ18cgs",
        "title": "KBJ #QKRWLDNJS614 20260911 #4"
      },
      {
        "source": "youtube",
        "vid": "Upi-TxG7T7A",
        "title": "KBJ #QKRWLDNJS614 20260911 예술이야(IT'S ART)"
      },
      {
        "source": "youtube",
        "vid": "2Ji9mQWwOLU",
        "title": "KBJ #QKRWLDNJS614 20260911 #1"
      }
    ],
    "dates": [
      "2026-12-16",
      "2026-12-08",
      "2026-12-07"
    ],
    "avatar": "https://kkakd.com/media/images/6757326e2064ead519807b39.webp"
  },
  {
    "id": "bumzi98",
    "name": "哈妮妮",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "MDI6HrWNnpg",
        "title": "kbj bumzi98 sexy bikini model dance 混剪"
      },
      {
        "source": "youtube",
        "vid": "5NYGxiB11kI",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "NDA785eEMLQ",
        "title": "하니니  bumzi98 20260918 dance"
      },
      {
        "source": "youtube",
        "vid": "7CZGcHHGRM0",
        "title": "Korean bj bumzi98 kbj dance #kpop #dance #korean #asia #japan #korea #asiantv #r"
      },
      {
        "source": "youtube",
        "vid": "Vzd5noj8R3o",
        "title": "하니니 (bumzi98) 261022 dance highlight"
      },
      {
        "source": "youtube",
        "vid": "nQQTGmFkAgg",
        "title": "Sweet Vibe Dance Smooth Moves ❤️ 하니니 (bumzi98) ❤️ Korean"
      },
      {
        "source": "youtube",
        "vid": "U_zCR3KbFHY",
        "title": "하니니  bumzi98 20260728 dance"
      },
      {
        "source": "youtube",
        "vid": "9iVdzEAe9pk",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "vyX62e4lDUk",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "NMLZSlpjL-s",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "1qpEoeCQvDI",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "xpZZYlXhwzA",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "abp2rYKHLWE",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "jW8GDetV60M",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "UF9QcaqIwCQ",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "PETx7cQbQ6I",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "U06-iV2UuX4",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "WjlhPvG9egc",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
      },
      {
        "source": "youtube",
        "vid": "7hEPPDOX70c",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "2ABgW6aGS_8",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "lx_nDdHBHGw",
        "title": "하니니 bumzi98 Dancing in Live! Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "ZhtKJ9B9I98",
        "title": "Hanini bumzi98 20260801 dance"
      },
      {
        "source": "youtube",
        "vid": "jDnbO6oTNJ4",
        "title": "하니니  bumzi98 20250421 dance"
      },
      {
        "source": "youtube",
        "vid": "qVM5YDbo0Gc",
        "title": "하니니 (bumzi98) Dancing in Live!  | Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "g1wqvvp2xD0",
        "title": "hanini bumzi98 04/03/2025 dance"
      },
      {
        "source": "youtube",
        "vid": "oZSqraQ0lYw",
        "title": "[SOOPLive] BJ 하니니 (bumzi98) Bj Dance #3"
      },
      {
        "source": "youtube",
        "vid": "FbXcaThIDkM",
        "title": "[SOOPLive] BJ 하니니 (bumzi98) Bj Dance #2"
      },
      {
        "source": "youtube",
        "vid": "ceCSKuuo_xg",
        "title": "[SOOPLive] BJ 하니니 (bumzi98) Bj Dance #1"
      },
      {
        "source": "youtube",
        "vid": "doMxJ8wyyXc",
        "title": "Kbj korean bj bumzi98 dance #kpop #dance #korean #asia #japan #korea #asiantv #reel "
      },
      {
        "source": "youtube",
        "vid": "_TEIPVd2TyA",
        "title": "SOOP 하니니 bumzi98 dance"
      },
      {
        "source": "youtube",
        "vid": "HAgckyZGGjw",
        "title": "하니니 (bumzi98) Dancing in Live!  | Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "y5x1WiXOv6c",
        "title": "하니니 (bumzi98) Dancing in Live!  | Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "BYa_rPYtkZw",
        "title": "하니니 (bumzi98) Dancing in Live!  | Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "SyFeqSvt79M",
        "title": "Korean bj bumzi98 new dance video. #koreanbjdance #bjdance #koreanbj"
      },
      {
        "source": "youtube",
        "vid": "dx_Nj1HW9gA",
        "title": "bumzi98 20260822"
      },
      {
        "source": "youtube",
        "vid": "jDK5MmaSi00",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "4vLqnKkBKpA",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "3Ibb3SVJA6E",
        "title": "bumzi98 20260723"
      },
      {
        "source": "youtube",
        "vid": "ZC_2YmvZzpY",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "w4zmj50y5U0",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "VDPbKNyGMwU",
        "title": "kbj bumzi98 Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "CErW8hTUAS0",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "QOdwtmluXRc",
        "title": "[4K] Good-night Kiss BJ Hanini♥ bumzi98 hanini vertical"
      },
      {
        "source": "youtube",
        "vid": "QkpYX3qR-2o",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "GaQ-LKFVjWM",
        "title": "[4K] [Slowly] Body bumzi98 hanini BJ 하니니♥"
      },
      {
        "source": "youtube",
        "vid": "aPILrUpg0lk",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "NtX7nyisbHs",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "URC6BUPSnRQ",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "8EFiWlhujJ4",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "7Cm13B0S9gA",
        "title": "#Bumzi98#"
      },
      {
        "source": "youtube",
        "vid": "V9EPCB-CMLc",
        "title": "bumzi98 20260810"
      },
      {
        "source": "youtube",
        "vid": "lrWPOOIivYU",
        "title": "Hanini bumzi98 20260701 #2"
      },
      {
        "source": "youtube",
        "vid": "NaPbTDxembY",
        "title": "bumzi98 20260918"
      },
      {
        "source": "youtube",
        "vid": "2UfQBTjqEls",
        "title": "BJ bumzi98 하니니 [Enhanced HD]"
      },
      {
        "source": "youtube",
        "vid": "ljIYLcI4Q3I",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "GDXUyXJyuhk",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "moOyU4fjcIE",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "udMEXYJsQsg",
        "title": "하니니 (bumzi98) Dancing in Live!  | Korean BJ Danc"
      },
      {
        "source": "youtube",
        "vid": "rU5KpuVjFMA",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "s3AqgCB3bgY",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "-fRreG9dNx4",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "gAgN0MphkvE",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "6780VQXLJLw",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "3yYaRTc5qAM",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "_sJB1Lpzf4I",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "-Bkxi9KddL4",
        "title": "KBJ Hanini bumzi98 Female Streamer Highlight"
      },
      {
        "source": "youtube",
        "vid": "yVyHB3k8r0U",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "6jDfM4uMtEA",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "XJvjNkaWjG4",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "sMKgqlM2BfE",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "KhnWVhCqlpk",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "mRx8SN2SuYs",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "_hRiWvoDWL4",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "BQJDV2qiymo",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "hOYVfb4XkfI",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "bhhTiPoYMdo",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "1tnE1oroxpc",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "_dJPXswx94o",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "Su7EbLBWiX8",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      },
      {
        "source": "youtube",
        "vid": "7IQfiIB4Uko",
        "title": "하니니 | bumzi98 | HaNiNi | DJ & Streamer"
      }
    ],
    "dates": [
      "2026-11-18",
      "2026-11-17"
    ],
    "avatar": "https://kkakd.com/media/images/a26f1f727cf405e4630c9c7e.jpg"
  },
  {
    "id": "gmlsk7541",
    "name": "希多",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "kwQymnhYB3Q",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy costume Dance 러말즈 (Leellamarz), TOIL - 엉덩이가 큰 그녀"
      },
      {
        "source": "soop",
        "vid": "61178310",
        "title": "BJ히또 섹시댄스 (현아 - 어때?)"
      },
      {
        "source": "youtube",
        "vid": "h7Vlm3RAoKg",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy latex costume  Dance 간바레 센빠이"
      },
      {
        "source": "youtube",
        "vid": "-eV_PmSN5YU",
        "title": "KBJ 히또 (gmlsk7541) 이쿠욧 댄스 4K sexy costume Dance fanvod"
      },
      {
        "source": "youtube",
        "vid": "CMtw0Z4cvCI",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy costume Dance"
      },
      {
        "source": "youtube",
        "vid": "ibVK-eYfzS0",
        "title": "KBJ 히또 (gmlsk7541) 4K sexy costume Dance 앙카 & 터미널 댄스 Ankha Zone, Terminal fanvod"
      },
      {
        "source": "youtube",
        "vid": "-4fyMirtuTA",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy cutie costume Dance 오빠 나 믿지? (Oppa, Do you trust me?)"
      },
      {
        "source": "youtube",
        "vid": "ulA6J4k0hhc",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy cutie costume Dance 제로투 댄스 Phao - 2 Phut Hon"
      },
      {
        "source": "youtube",
        "vid": "nwgi1Jtki6s",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy cutie costume Dance fan vod / Body, 도깨비불 (Illusion)"
      },
      {
        "source": "youtube",
        "vid": "31JLsYcjtoM",
        "title": "KBJ 히또 (gmlsk7541) 앙카존 댄스 4K sexy costume Dance fanvod"
      },
      {
        "source": "youtube",
        "vid": "7UtvXXAz1kQ",
        "title": "그냥히또 gmlsk7541 20260405"
      },
      {
        "source": "youtube",
        "vid": "YZG_NYNSCFY",
        "title": "그냥히또(gmlsk7541) - Superstar [2025.10.24]"
      },
      {
        "source": "youtube",
        "vid": "_hw2Y4CsFXQ",
        "title": "그냥히또(gmlsk7541) - Hentai [2025.10.19]"
      },
      {
        "source": "youtube",
        "vid": "1KpWqUQ2Yrs",
        "title": "gmlsk7541 20260104"
      },
      {
        "source": "youtube",
        "vid": "7ajgsffEuv8",
        "title": "gmlsk7541  2024/04/20"
      },
      {
        "source": "youtube",
        "vid": "RIQI2ISCGaY",
        "title": "SOOP gmlsk7541"
      },
      {
        "source": "youtube",
        "vid": "1y_5-FbyWQM",
        "title": "啊~ BJ gmlsk7541 - 17"
      },
      {
        "source": "youtube",
        "vid": "LvVbp7xfKm0",
        "title": "Korean bj gmlsk7541 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "HUkgOEq8mbg",
        "title": "그냥히또(gmlsk7541) - Tears [2025.10.24]"
      },
      {
        "source": "youtube",
        "vid": "gHIgq_lElEg",
        "title": "그냥히또(gmlsk7541) - Tears [2025.10.25]"
      },
      {
        "source": "youtube",
        "vid": "XOwBSlNq2s4",
        "title": "啊~ BJ gmlsk7541 - 15"
      },
      {
        "source": "youtube",
        "vid": "MCmOhNNd77k",
        "title": "그냥히또(gmlsk7541) - Touch [2025.10.19]"
      },
      {
        "source": "youtube",
        "vid": "CmI73xb7zww",
        "title": "啊~ BJ gmlsk7541 - 16"
      },
      {
        "source": "youtube",
        "vid": "mNqV4q1vKTc",
        "title": "gmlsk7541  2024/04/07"
      },
      {
        "source": "youtube",
        "vid": "EbWF2qOsmv8",
        "title": "kbj26050203 gmlsk7541"
      },
      {
        "source": "youtube",
        "vid": "HxfE68SaTF8",
        "title": "그냥히또(gmlsk7541) - YAMETE [2025.10.10]"
      },
      {
        "source": "youtube",
        "vid": "LqgvuRPzddc",
        "title": "그냥히또(gmlsk7541) - Dope Track [2025.10.19]"
      },
      {
        "source": "youtube",
        "vid": "Mp8Hcj_C60g",
        "title": "卓拉领地的希多 Part1 修复卓拉铠甲 被淤泥埋没的石像 断裂的石牌 前往天空的线索 100%攻略简单明了 塞尔达传说：王国之泪"
      },
      {
        "source": "youtube",
        "vid": "5MOGLzPJWqA",
        "title": "追光茶话会开始！张卫健建议迪玛希多交中国朋友，吴建豪开健身小组 |《#追光吧！S2》Shine! Super Brothers S2 EP1【东方卫视官方频道】"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-06"
    ],
    "avatar": "https://kkakd.com/media/images/bb8b6162c87cb3ce47f669fd.webp"
  },
  {
    "id": "hahop123",
    "name": "素恩",
    "platform": "PandaTV",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "0_vIy1hZkbM",
        "title": "Afreecatv Sooplive 소은 aski12349 hahop123 Dance"
      },
      {
        "source": "youtube",
        "vid": "MJKiWEBZARw",
        "title": "FEZ-HK-SER-Desperado part 2 (素恩_01)"
      }
    ],
    "dates": [
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/0e1067e50f75ae88366f45ba.webp"
  },
  {
    "id": "kmj87990",
    "name": "彩景",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "URgplPfPupM",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 27 07 22 1"
      },
      {
        "source": "youtube",
        "vid": "mmo4YRYJuRc",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 8"
      },
      {
        "source": "youtube",
        "vid": "-_vmlzCRmvA",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 27 07 22 2"
      },
      {
        "source": "youtube",
        "vid": "DBglwPohOf0",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 7"
      },
      {
        "source": "youtube",
        "vid": "ug_e0OaO1NA",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 27 07 22 3"
      },
      {
        "source": "youtube",
        "vid": "Wp78fqqKnWg",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 27 07 22 4"
      },
      {
        "source": "youtube",
        "vid": "vm1I6vuEBFQ",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 9"
      },
      {
        "source": "youtube",
        "vid": "cTU1wbTZscQ",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 5"
      },
      {
        "source": "youtube",
        "vid": "IbxHRGJuY9M",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 10"
      },
      {
        "source": "youtube",
        "vid": "nZQQhOMJ-oA",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞"
      },
      {
        "source": "youtube",
        "vid": "Vmak-yrgDFU",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 10"
      },
      {
        "source": "youtube",
        "vid": "uxsvAJklmB4",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 07"
      },
      {
        "source": "youtube",
        "vid": "c6XQMNfdlGM",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞"
      },
      {
        "source": "youtube",
        "vid": "p7WgiHrd6JU",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 11"
      },
      {
        "source": "youtube",
        "vid": "eYyFYS0xXLI",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 13"
      },
      {
        "source": "youtube",
        "vid": "3KYfwDbip9Q",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 05"
      },
      {
        "source": "youtube",
        "vid": "ASW6m_MWi9A",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 04"
      },
      {
        "source": "youtube",
        "vid": "UG7ia4t7Xs8",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 06"
      },
      {
        "source": "youtube",
        "vid": "-M-JpkhWENw",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 14"
      },
      {
        "source": "youtube",
        "vid": "FXyxIHHko40",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 03"
      },
      {
        "source": "youtube",
        "vid": "GcYfpCboUyU",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 12"
      },
      {
        "source": "youtube",
        "vid": "iL8s9HSf4mk",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 08"
      },
      {
        "source": "youtube",
        "vid": "nuc1i6TePZM",
        "title": "kmj87990 20260325 2"
      },
      {
        "source": "youtube",
        "vid": "r04xI9yhNfU",
        "title": "kmj87990 0311"
      },
      {
        "source": "youtube",
        "vid": "scL3fkPobZs",
        "title": "kmj87990 20260325 1"
      },
      {
        "source": "youtube",
        "vid": "yvpdBpE0SOU",
        "title": "kmj87990 20260611"
      },
      {
        "source": "youtube",
        "vid": "CxfS_H8M0YE",
        "title": "kmj87990"
      },
      {
        "source": "youtube",
        "vid": "v7YtQWpuWM8",
        "title": "kmj87990 02"
      },
      {
        "source": "youtube",
        "vid": "2Mftd_g4e_M",
        "title": "kmj87990 20260525"
      },
      {
        "source": "youtube",
        "vid": "EW2tLZBMgn4",
        "title": "kmj87990 20260329"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-20"
    ],
    "avatar": "https://kkakd.com/media/images/04ccc4754cd5abbb61598ff5.webp"
  },
  {
    "id": "ohhanna",
    "name": "吴汉娜",
    "platform": "PandaTV",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "IuwKWMK9hxE",
        "title": "吴汉娜 紧身瑜伽裤 热舞"
      },
      {
        "source": "youtube",
        "vid": "966ohFp_F-I",
        "title": "panda ohhanna"
      },
      {
        "source": "youtube",
        "vid": "Ncd57TqNYt4",
        "title": "韩国主播 ohhanna 2026 02 27 1"
      },
      {
        "source": "youtube",
        "vid": "PUMXmi01xvo",
        "title": "panda ohhanna 20260323 1"
      },
      {
        "source": "youtube",
        "vid": "xxz109Kasrc",
        "title": "panda ohhanna 20260323 2"
      },
      {
        "source": "youtube",
        "vid": "if1QsV2Pc8k",
        "title": "韩国女主播 Korea BJ ohhanna 2025 11 17 190320 seg1"
      },
      {
        "source": "youtube",
        "vid": "44hsZGIJmJw",
        "title": "韩国女主播 Korea BJ ohhanna 2025 11 18 183255 seg3"
      },
      {
        "source": "youtube",
        "vid": "fS-hEMwI9WM",
        "title": "panda ohhanna 20260210"
      },
      {
        "source": "youtube",
        "vid": "GtCVZN2F3mw",
        "title": "panda ohhanna  20260326"
      }
    ],
    "dates": [
      "2026-12-10",
      "2026-12-05"
    ],
    "avatar": "https://kkakd.com/media/images/94cf6361e8421f7ef2b4ae64.jpg"
  },
  {
    "id": "sol3712",
    "name": "韩璐",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "s_ERL8_Ipj4",
        "title": "Korean BJ HARU S2 하루S2 sol3712 韩璐––Sensual dance in black lace lingerie 黑色蕾丝内衣透视装(1)"
      },
      {
        "source": "youtube",
        "vid": "3v-mvhCoOko",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 20250311"
      },
      {
        "source": "youtube",
        "vid": "vyiMf8SqKVQ",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—Push Up"
      },
      {
        "source": "youtube",
        "vid": "rXQctknRVM8",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—New Thang"
      },
      {
        "source": "youtube",
        "vid": "yjot6b1FOuM",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—Terminal"
      },
      {
        "source": "youtube",
        "vid": "-z8VL67Gog0",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202502221"
      },
      {
        "source": "youtube",
        "vid": "VRH88z5cM3o",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance"
      },
      {
        "source": "youtube",
        "vid": "flpEbmnAGx8",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—Love Tonight"
      },
      {
        "source": "youtube",
        "vid": "Tu_7mU8P09I",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202502131"
      },
      {
        "source": "youtube",
        "vid": "_prLeBi5wjc",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—B.B.B"
      },
      {
        "source": "youtube",
        "vid": "F4dFaGUDJos",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—난 예술이야"
      },
      {
        "source": "youtube",
        "vid": "xwnLCjCcEJ0",
        "title": "混剪 | BJ 韩璐 하루S2 Haru sol3712 afreecatv  sexy dance | The Lady - Extended Mix | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "u_RtHABOD6s",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202403094"
      },
      {
        "source": "youtube",
        "vid": "6F6SxOvOYXM",
        "title": "KBJToday - Korean BJ Dance - BJ Dance - Sexy Dance - Afreeca TV BJ 하루S2 (Haru S2)(sol3712)"
      },
      {
        "source": "youtube",
        "vid": "hh3ml-GIWrs",
        "title": "KBJ.Today - BJ 하루S2 Haru S2 sol3712 Girl sexy dance"
      },
      {
        "source": "youtube",
        "vid": "g3zhOVmxAms",
        "title": "Korean BJ sexy dance | BJ HaruS2韩璐(7)"
      },
      {
        "source": "youtube",
        "vid": "lNEdwbKoTH4",
        "title": "Korean BJ sexy dance | BJ HaruS2韩璐(7)"
      },
      {
        "source": "youtube",
        "vid": "3suxEVVIQ6A",
        "title": "Korean BJ sexy dance | BJ HaruS2韩璐(6)"
      },
      {
        "source": "youtube",
        "vid": "7-LHKt32eK0",
        "title": "Korean BJ sexy dance | BJ하루S2 HaruS2韩璐(5)"
      },
      {
        "source": "youtube",
        "vid": "Ur5X2Chjbv4",
        "title": "Korean BJ sexy dance | BJ하루S2 HaruS2韩璐(4)"
      },
      {
        "source": "youtube",
        "vid": "loWItNPfkU4",
        "title": "Korean BJ sexy dance | BJ하루S2 HaruS2韩璐(3)"
      },
      {
        "source": "youtube",
        "vid": "5e2Cj7-8iQ0",
        "title": "Korean BJ sexy dance | BJ하루S2 HaruS2韩璐"
      },
      {
        "source": "youtube",
        "vid": "K3O3vNXcXdU",
        "title": "Korean BJ sexy dance | BJ하루S2 HaruS2韩璐"
      },
      {
        "source": "youtube",
        "vid": "dOJU4cSdKWM",
        "title": "BJ  sexy 하루S2 (Haru S2)(sol3712) No.32 ( [4K ENHANCED"
      },
      {
        "source": "youtube",
        "vid": "Iu40-mrqPSQ",
        "title": "Korean BJ HARU S2 하루S2 sol3712 韩璐––Football model performing energetic dance moves足球宝贝热舞(3)"
      },
      {
        "source": "youtube",
        "vid": "_cO8p0sJgB0",
        "title": "KBJToday - Haru 하루S (2sol3712) Twerk & Dance So Hot and Twerk with"
      },
      {
        "source": "youtube",
        "vid": "d5ti9TJUK7A",
        "title": "SOOP - Twerk Shake Drop Repeat - 1 2 3 4 🔥 This HaruS2 (sol3712) Dance is TOO GOOD"
      },
      {
        "source": "youtube",
        "vid": "EJt2qVINtbQ",
        "title": "HaruS2 (sol3712) INSANE “Rollin – 묵찌빠” Addictive Dance | SOOP Highlights 🔥"
      },
      {
        "source": "youtube",
        "vid": "L19di3178_A",
        "title": "SOOP Streamer HaruS2 (sol3712) 💃 \"Pink Lady\" Dance Highlights! 🔥"
      },
      {
        "source": "youtube",
        "vid": "269pG1X99Sw",
        "title": "Sooplive Streamer HaruS2 (sol3712) 🔥 \"B.B.B\" | Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "-_LVzHrATig",
        "title": "Boss B*tch - LALALILALA Dance Cover 💥 Afreecatv BJ Haru (sol3712)"
      },
      {
        "source": "youtube",
        "vid": "4BTKdHUKb1U",
        "title": "🔥 Triple Heat! HaruS2 (sol3712) Dances Kokain, Banana & Martini | SOOP Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "FJKHf0Mmj5A",
        "title": "LALALILALA Dance Cover by SOOP streamer 💥 HaruS2 (sol3712)"
      },
      {
        "source": "youtube",
        "vid": "tUD0hInKMGE",
        "title": "A Party Worth Staying In For  | 4K Dance sol3712"
      },
      {
        "source": "youtube",
        "vid": "aqB8WvkoZ5A",
        "title": "Kbj korean bj sol3712 dance #kpop #asia  #korean #japan #dance #shortvideo #reel"
      },
      {
        "source": "youtube",
        "vid": "A_XVW75H8_I",
        "title": "Afreeca tv streamer BJ sol3712 DANCE reaction - Just Blow, Come Back Down"
      },
      {
        "source": "youtube",
        "vid": "vwHkNBLrfQw",
        "title": "HaruS2 (sol3712) “Kokain - 덜덜덜” Dance Will Keep You Hooked | SOOP Best Moments"
      },
      {
        "source": "youtube",
        "vid": "lfDFzqU8l-c",
        "title": "SOOP Clip | HaruS2 (sol3712) 💃 “Zero Two Dance – Samsara” Korean dance"
      },
      {
        "source": "youtube",
        "vid": "HYiRBpCCMmY",
        "title": "SOOP HaruS2 (sol3712) Dance Cover 💃 | 'Full Bodied - さくらんぼ 🌸' Performance"
      },
      {
        "source": "youtube",
        "vid": "JHrUt5Tk818",
        "title": "Korean SOOP HaruS2 (sol3712) 💝 \"ZeroTwo\" Dance for 10 Epic Minutes! 💃"
      },
      {
        "source": "youtube",
        "vid": "UBKDjQw-qDQ",
        "title": "\"La La La - I’m Blue\" Dance Performance by SOOP Streamer HaruS2 (sol3712) 💃"
      },
      {
        "source": "youtube",
        "vid": "AvxzzY18dl8",
        "title": "AfreecaTV HaruS2 (sol3712) - \"Something\" Dance Cover | Highlights"
      },
      {
        "source": "youtube",
        "vid": "3_Kapm2uhLg",
        "title": "Korean HaruS2 (sol3712) - Oh! my mistake 🙅‍♀️ Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "47sDXx4J14w",
        "title": "AfreecaTV BJ Haru S2 (sol3712) 😻 Like a cat - Sakuranbo 🌸 Dance"
      },
      {
        "source": "youtube",
        "vid": "Oo5LTR7k3p0",
        "title": "Slave to the Rave Dance Cover 👮‍♀️💖 Korean BJ Haru (sol3712)"
      },
      {
        "source": "youtube",
        "vid": "MO2uRzpfoko",
        "title": "sol3712 하루 dance 240622"
      },
      {
        "source": "youtube",
        "vid": "dPegqaEdcDw",
        "title": "Korean bj sol3712 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "5QEXhw0txpY",
        "title": "sol3712 - SOOP Dance #1"
      },
      {
        "source": "youtube",
        "vid": "MK5lm2GODVg",
        "title": "Korean bj sol3712 dance kbj #kpop #korean #asia #japan #dance #southkorea #shorts"
      },
      {
        "source": "youtube",
        "vid": "mYPrl1eYIA0",
        "title": "Korean bj sol3712 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "mRzHD9wLBw0",
        "title": "Korean bj sol3712 dance kbj #korean #asia #kpop #japan #dance #shortvideo #reels "
      },
      {
        "source": "youtube",
        "vid": "roHRqsekMZw",
        "title": "Korean bj sol3712 dance kbj #korean #asian #kpop #asia #japan #dance #shortvideo #reel "
      },
      {
        "source": "youtube",
        "vid": "oeHv6xvODsU",
        "title": "Korean bj sol3712 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels "
      },
      {
        "source": "youtube",
        "vid": "18m_hZ0IbRM",
        "title": "Korean bj sol3712 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #asian"
      },
      {
        "source": "youtube",
        "vid": "-uaI7n1ucGs",
        "title": "Korean bj sol3712 dance kbj #kpop #korean #asia #japan #dance #shortvideo #asian "
      },
      {
        "source": "youtube",
        "vid": "RHaPgE-YTKY",
        "title": "BJToday - BJ 하루S2 Haru S2sol3712 Korea BJ dance - afreecatv"
      },
      {
        "source": "youtube",
        "vid": "zFMFHhdBJ80",
        "title": "BJ 하루S2 sol3712 - 250128 motorcycle"
      },
      {
        "source": "youtube",
        "vid": "kwdGXahfrjo",
        "title": "【色狗嗅韓妞】KBJ｜防禦力全面歸零！sol3712 透膚蕾絲拼接極限短裙，溢出感太犯規！近距離捕捉心跳加速的精彩瞬間！ #SOOPTV #KBJ #soopl"
      },
      {
        "source": "youtube",
        "vid": "10a_buKQ1rs",
        "title": "[AfreecaTV] [하루S2/sol3712] - LSD"
      },
      {
        "source": "youtube",
        "vid": "ijjOy-YpMpQ",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐—Come Back Down"
      },
      {
        "source": "youtube",
        "vid": "9eAhIsX5g18",
        "title": "sol3712 2026 12 05 1"
      },
      {
        "source": "youtube",
        "vid": "8_pc4gJfsdU",
        "title": "BJ 하루 (sol3712) - Banana (ft. Denis) (4K Quality)"
      },
      {
        "source": "youtube",
        "vid": "nNo25_auA6w",
        "title": "[1440p 60fps] sol3712 하루S2 RAIDER (Original Mix)摩托搖"
      },
      {
        "source": "youtube",
        "vid": "kPLAYgqe6CM",
        "title": "VOD 9: Art: sol3712 - BGM: PHIФИΞPI"
      },
      {
        "source": "youtube",
        "vid": "EsVHMAmToVI",
        "title": "sol3712 2026 06 02 Highlights"
      },
      {
        "source": "youtube",
        "vid": "XB60GS2nxy8",
        "title": "하루S2 (sol3712) - six seven 67"
      },
      {
        "source": "youtube",
        "vid": "uZZZ_4e5k-g",
        "title": "VOD No5: Art: sol3712 - BGM: Handclap"
      },
      {
        "source": "youtube",
        "vid": "wvpeJ-Mo73w",
        "title": "[sol3712] BJ 하루S2 (Haru S2) Raltobike (Performance Version)"
      },
      {
        "source": "youtube",
        "vid": "ca39GUNs7QQ",
        "title": "BJ sol3712하루S2    Good night Kiss4K ENHANCED"
      },
      {
        "source": "youtube",
        "vid": "PrhXwKGbT7Q",
        "title": "BJ HaruS2 (sol3712) - 'Undress Rehearsal' 4K強化版"
      },
      {
        "source": "youtube",
        "vid": "CVTPVOpOc00",
        "title": "sol3712 2026 06 03"
      },
      {
        "source": "youtube",
        "vid": "Z1lrcYIkaNY",
        "title": "[AfreecaTV] [하루S2/sol3712] - Be Your Cat"
      },
      {
        "source": "youtube",
        "vid": "0N6L-vkGMi8",
        "title": "[AfreecaTV] [하루S2/sol3712] - 알려줄게"
      },
      {
        "source": "youtube",
        "vid": "wlpqx8IeCEY",
        "title": "BJ 하루S2 sol3712 - 250201"
      },
      {
        "source": "youtube",
        "vid": "5py9AMjXk-w",
        "title": "kbj sol3712 - l1nk in b1o"
      },
      {
        "source": "youtube",
        "vid": "guwgFmpWD_s",
        "title": "KBJ Korean BJ #soop #sol3712 #韩璐 2026.05.16"
      },
      {
        "source": "youtube",
        "vid": "5iSqecGyocw",
        "title": "BJ ( sol3712 ) 하루S2 - I’m Blue   [ portrait ]"
      },
      {
        "source": "youtube",
        "vid": "FIoI5jpjeJA",
        "title": "BJ하루S2 (sol3712) - Just Blow (Original Mix) (4K Enhanced)"
      },
      {
        "source": "youtube",
        "vid": "A_qV9NyFu9E",
        "title": "Afreecatv BJ Haru (sol3712) → 오빠 나 믿지? - 난 예술이야(I'm ill)"
      },
      {
        "source": "youtube",
        "vid": "aQDRq61y8dc",
        "title": "KBJToday - KOREANBJ - 하루S2 (Haru S2 - sol3712) - Good night"
      }
    ],
    "dates": [
      "2026-12-12",
      "2026-12-05"
    ],
    "avatar": "https://kkakd.com/media/images/a48cd62c8a2391fdbfe9964a.jpg"
  },
  {
    "id": "tnwl9630",
    "name": "苏吉",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "6RcaaWVKFX8",
        "title": "tnwl9630 / ruri930209 / 쑤지 / SSUZI ~ Sooplive ~ korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "0iBaP0YHl5s",
        "title": "BJ쑤지 (tnwl9630) - Kokain Sexy Dance [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "_2qsA2Npv4E",
        "title": "BJ지아(tnwl9630) - RAIDER - Korea BJ dance afreecatv - 秀吉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "Gt9cXH-EfO4",
        "title": "BJ지아 (tnwl9630) - Rollin' - KBJ dance afreecatv - 秀吉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "EL8OgcPgXfU",
        "title": "tnwl9630 KBJDANCE 韩国女主播  直播热舞 SOOPTV AFREECA"
      },
      {
        "source": "youtube",
        "vid": "_OviaEPgx8o",
        "title": "BJ지아 (tnwl9630) - Come Back Down -  KBJ dance afreecatv - 秀吉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "1FcP6jJJXdc",
        "title": "BJ쑤지 (tnwl9630) - E:ku 이쿠욧 Twerking 트워킹"
      },
      {
        "source": "youtube",
        "vid": "ctFinud284c",
        "title": "tnwl9630 KBJ DANCE 韩国主播热舞录制 AfreecaTV SOOPTV KBJSVIP"
      },
      {
        "source": "youtube",
        "vid": "WUBn9Rvj3OM",
        "title": "BJ지아 tnwl9630 - Know Me Too Well - Korean BJ dance  - 秀吉 韩国女主播 热舞录制"
      },
      {
        "source": "youtube",
        "vid": "po2aeTqXse0",
        "title": "BJ지아 (tnwl9630)  - Korea BJ dance - afreecatv 女主播秀吉 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "3W1Ti9PaCsg",
        "title": "BJ지아 (tnwl9630) - 넘버나인 (No.9) - KBJ dance afreecatv 秀吉 韩国女主播 热舞录制"
      },
      {
        "source": "youtube",
        "vid": "2h-K0Wc7Ih4",
        "title": "tnwl9630 20250605"
      },
      {
        "source": "youtube",
        "vid": "46g3rthbGfY",
        "title": "KBJ 쑤지 tnwl9630 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "Mpp1V_hThR4",
        "title": "skbj 쑤지 tnwl9630 16 01 26"
      },
      {
        "source": "youtube",
        "vid": "iwQGvpjMHsE",
        "title": "KBJ Korean BJ #soop #tnwl9630 #苏芷 #2026 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "MHAKijPAi1Q",
        "title": "tnwl9630 20260201"
      },
      {
        "source": "youtube",
        "vid": "1Ywbf99CPCc",
        "title": "SKBJ 쑤지 tnwl9630 22 08 25"
      },
      {
        "source": "youtube",
        "vid": "bNeUhE3cYm0",
        "title": "The Real Reason Getting Ready Takes So Long 👖| 4K Dance | tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "tXqtByvrSUA",
        "title": "tnwl9630 20260513"
      },
      {
        "source": "youtube",
        "vid": "BB1M0lW8stU",
        "title": "Denim & Attitude 🤍 | 4K Dance tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "4sBckst894o",
        "title": "tnwl9630 20260524"
      },
      {
        "source": "youtube",
        "vid": "rbKn5ja4B_g",
        "title": "BJ 쑤지 (tnwl9630) - Superstar (VIP Mix) (4K Quality)"
      },
      {
        "source": "youtube",
        "vid": "VHl_EvwKuXo",
        "title": "BJ 쑤지 (tnwl9630) - Terminal + Kick Drum Bass + Ganbare Senpai [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "HyyBjke8U9M",
        "title": "[4K BJ] korean dance  tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "4WxMt9jAxeQ",
        "title": "tnwl9630 20251004"
      },
      {
        "source": "youtube",
        "vid": "Qd10yk0dtks",
        "title": "tnwl9630 2025 11 18 highlights 2"
      },
      {
        "source": "youtube",
        "vid": "1Q7S-be2I6c",
        "title": "kbj tnwl9630 dance"
      },
      {
        "source": "youtube",
        "vid": "GvYV7VTs7LE",
        "title": "afreecatv tnwl9630 2026 07 06 02 06 29 1080p 판타지유 화요일 직급전 5시시작 BJ지유"
      },
      {
        "source": "youtube",
        "vid": "NSW_ML0_iiA",
        "title": "tnwl9630 202605131"
      },
      {
        "source": "youtube",
        "vid": "tzUX9liaBmw",
        "title": "tnwl9630 2025 11 18 highlights 1"
      },
      {
        "source": "youtube",
        "vid": "AVcprfLUl9M",
        "title": "afreecatv tnwl9630 2026 04 04 04 00 2M반반님1M사건조사쑤지빽발베니풍조 다들 감사합"
      },
      {
        "source": "youtube",
        "vid": "c9K7tbQN0Pc",
        "title": "[4K BJ] korean dance  tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "M3EaC3R2HCE",
        "title": "[4K BJ] korean dance  tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "5R1y9_SErbU",
        "title": "Korean bj tnwl9630 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "IsaZer8ai_s",
        "title": "Korean bj dance tnwl9630 쑤지 01"
      },
      {
        "source": "youtube",
        "vid": "ZWyAni1q7xM",
        "title": "쑤지 tnwl9630 2024-10-08-00.01.21.393-00.03.28.027"
      },
      {
        "source": "youtube",
        "vid": "dlthIDMjyAs",
        "title": "tnwl9630 쑤지 20250626"
      },
      {
        "source": "youtube",
        "vid": "S34MZxpiiY4",
        "title": "Korean bj dance tnwl9630 쑤지 03"
      },
      {
        "source": "youtube",
        "vid": "NkrXWTpC5vk",
        "title": "Ssu지아아(tnwl9630)韩国BJ AfreecaTv舞蹈"
      },
      {
        "source": "youtube",
        "vid": "lQYYrW15oVU",
        "title": "Korean bj tnwl9630 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "Y7A1Qy-rihc",
        "title": "afreecatv tnwl9630 2026 05 10 09 44 28 360p 하앙 내일은 휴방~"
      },
      {
        "source": "youtube",
        "vid": "olW4keBsvxY",
        "title": "韩国主播 afreeca tnwl9630 童颜巨乳萝莉低胸露乳吊带胸罩裸舞 大秀高清丰乳肥臀小蛮腰诱惑 全尺度乳沟内裤走光福利 万部定制视频永久更新+Q群199218238"
      },
      {
        "source": "youtube",
        "vid": "DKfsuAO9jzw",
        "title": "[4K BJ] korean dance  tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "gUXzzQRvvWE",
        "title": "Kbj Korean bj tnwl9630 dance #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "FlQmNKRpbfo",
        "title": "Korean bj dance tnwl9630 쑤지 02"
      },
      {
        "source": "youtube",
        "vid": "eKOf4yXm5Js",
        "title": "tnwl9630 20230925 Korean bj dance"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-01"
    ],
    "avatar": "https://kkakd.com/media/images/0d2a70c2c008c336b5f349fc.jpg"
  },
  {
    "id": "youjamjam",
    "name": "刘在咪",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "youtube",
        "vid": "ds9n14jbxmw",
        "title": "KBJ | BJ Youjamjam | Ep. 24"
      },
      {
        "source": "youtube",
        "vid": "f_kDhvzpHqk",
        "title": "youjamjam ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "nt5S4rs3898",
        "title": "촉촉아영♡ (youjamjam) KBJ Dance Highlights Pt. 1 | SOOP AfreecaTV (직캠 댄스 모음)"
      },
      {
        "source": "youtube",
        "vid": "zHZx4Sd4x-s",
        "title": "youjamjam ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "siubJCGK2JQ",
        "title": "【色狗嗅韓妞】KBJ｜youjamjam 透膚蕾絲拼接極限短裙！呼吸直接停滯！這段熱舞看十遍都不夠過癮！ #SOOPTV #KBJ #sooplive #BJ "
      },
      {
        "source": "youtube",
        "vid": "Wx40Ct6skNA",
        "title": "afreecatv youjamjam 2026 07 14 12 28 20 1080p 오목오빠 열혈♡ 겨우 가림 ㅓㅜㅑ적셔도 돼"
      }
    ],
    "dates": [
      "2026-12-07",
      "2026-12-03"
    ],
    "avatar": "https://kkakd.com/media/images/644afe772e2bb0054e319b01.jpg"
  },
  {
    "id": "flower1023",
    "name": "金邦橘",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "T9aEvtGV7AU",
        "title": "4K60 BJ 김빵귤 flower1023   B B B 엉덩이가 큰 그녀   Sexy Korean Girl Dance"
      },
      {
        "source": "youtube",
        "vid": "S4XaALn24pA",
        "title": "Korea BJ - Flower1023 #sexydance"
      },
      {
        "source": "youtube",
        "vid": "6Rz1GVVBwow",
        "title": "4K60BJ김빵귤flower1023 sexydance"
      },
      {
        "source": "youtube",
        "vid": "U-cIXQOK1GU",
        "title": "KBJ 김빵귤 (flower1023) ~ Sexy BJ Dance ~ Highlights"
      },
      {
        "source": "youtube",
        "vid": "ebrdEVmIwWs",
        "title": "KBJ 김빵귤 (flower1023) ~ Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "CHM3VQg9rYM",
        "title": "KBJ 김빵귤 (flower1023) Slave to the Rave 4K sexy dance"
      },
      {
        "source": "youtube",
        "vid": "SU6tNqEygqY",
        "title": "BJ김빵귤 flower1023 Dance Mania - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "35Byxx78CPs",
        "title": "混剪 | BJ 金邦橘 afreecatv sexy dance | Do lt - EA7 | PreviewVersion"
      },
      {
        "source": "youtube",
        "vid": "W__Zhmu_hhk",
        "title": "BJ김빵귤 flower1023 Short Dance 2 - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "nY5Q_HJQUGs",
        "title": "BJ김빵귤 flower1023 Short Dance - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "IgDCzDlo7nI",
        "title": "KBJToday - BJ김빵귤 dance flower1023 - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance ¦ Afreec"
      },
      {
        "source": "youtube",
        "vid": "sQApLYjyK-c",
        "title": "KBJToday - KOREANBJ - flower1023 Sexy dance bj"
      },
      {
        "source": "youtube",
        "vid": "0yKxj7lNVV4",
        "title": "BJ김빵귤 flower1023 Slave To The Rave 2 - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "OqIUttbgFlc",
        "title": "BJ김빵귤 flower1023 B.B.B - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "4ph6hfC94pc",
        "title": "BJ김빵귤 flower1023 Slave To The Rave - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "5xLF1Vf1Nas",
        "title": "BJ김빵귤 flower1023 Ahegao - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "RpTIh2OGDJg",
        "title": "BJ김빵귤 flower1023 Kokain - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "8cbvhNTjm1Q",
        "title": "BJ김빵귤 flower1023 Come Back Down - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "aNpLAjQgmn0",
        "title": "Korean Streamer Goes CRAZY on Dance Medley | 김빱귤 (flower1023) SOOP Clip 🔥"
      },
      {
        "source": "youtube",
        "vid": "6l7wEZJ6o1Q",
        "title": "김빱귤 (flower1023) Dance Medley is WILD & Addictive 🔥 SOOP Best Moments"
      },
      {
        "source": "youtube",
        "vid": "qJc8bT_rmoY",
        "title": "거짓말 - Dance cover 💥 김빵귤 (flower1023) Korean stream highlights"
      },
      {
        "source": "youtube",
        "vid": "yftVCKwdxpk",
        "title": "✨ 2 Phut Hon - Queen Bee (Radio Edit) 💥 Korean Dance Cover → BJ 김빵귤 (flower1023)"
      },
      {
        "source": "youtube",
        "vid": "uxWc4t_uDLg",
        "title": "SOOP Streamer 김빵귤 (flower1023) Best ZeroTwo Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "tjbA1X-6HRA",
        "title": "kbj flower1023 dance"
      },
      {
        "source": "youtube",
        "vid": "VMJMH9nvv7Y",
        "title": "김빵귤(flower1023) 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "tl9fv0EP9mk",
        "title": "Dance Medley by 김빱귤 (flower1023) is TOO GOOD | Watch SOOP Clips"
      },
      {
        "source": "youtube",
        "vid": "jj2FDwzXPy8",
        "title": "💃 Non-Stop Dance Medley | Korean Streamer 김빱귤 (flower1023) 🍊 | SOOP Highlight Clip"
      },
      {
        "source": "youtube",
        "vid": "eKNkSuS1HRE",
        "title": "Korean Streamer 🍊김빱귤 (flower1023) - Dance mix | SOOP Highlights"
      },
      {
        "source": "youtube",
        "vid": "tjRdCJ-qC5E",
        "title": "Dance Medley Highlights 💃 김빵귤 (flower1023) 🌸 SOOP Stream"
      },
      {
        "source": "youtube",
        "vid": "B0ynAdYCH9g",
        "title": "Korean Streamer 김빵귤 (flower1023) 🌸 E:ku | Best Dance Moments!"
      },
      {
        "source": "youtube",
        "vid": "BfV13-Fy5Sc",
        "title": "Streamer 김빵귤 (flower1023) 🌸 몸(Body) - Give Me L*S*D | Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "xjCiWe-RUG4",
        "title": "Korean Streamer 김빵귤 (flower1023) ✨ Terminal Dance Cover | Highlight Moments"
      },
      {
        "source": "youtube",
        "vid": "Utd7DwSBDJw",
        "title": "Korean stream 김빵귤 (flower1023) Dance Cover ✨ Gambare Gambare Senpai - 거짓말"
      },
      {
        "source": "youtube",
        "vid": "S1NEiLNyXhk",
        "title": "Korean BJ 김빵귤 (flower1023) ✨ E: ku - Flower 🌸 Dance Cover 💃"
      },
      {
        "source": "youtube",
        "vid": "LeuHez81Z9k",
        "title": "Afreecatv BJ 김빵귤 (flower1023) ‖ Queen Bee - Give it to me (remix) Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "nD5ExWGA9l4",
        "title": "KoreanBJ 김빵귤 (flower1023) → E: ku — 1, 2, 3, 4 - Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "JCoGYthOYFI",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023 [Bemax - Ahegao Dance]"
      },
      {
        "source": "youtube",
        "vid": "oDvC9I_8VYU",
        "title": "flower1023 uniform dance"
      },
      {
        "source": "youtube",
        "vid": "ipecxRPf9gs",
        "title": "🌷flower1023🌷 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "vxE5sCZrtsA",
        "title": "김빵귤flower1023 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "x1S-rnjCD2I",
        "title": "김빵귤(flower1023) 261125 dance"
      },
      {
        "source": "youtube",
        "vid": "ty4sLbG1sZU",
        "title": "kbj flower1023 dance"
      },
      {
        "source": "youtube",
        "vid": "4CKP7dfXssQ",
        "title": "💃 김빱귤 (flower1023) Delivers Unreal Dance Medley | SOOP Highlights"
      },
      {
        "source": "youtube",
        "vid": "NaU2tiTb-hE",
        "title": "Korean Dance Medley by 김빵귤 (flower1023) | AfreecaTV Highlights"
      },
      {
        "source": "youtube",
        "vid": "7czOi1B0LpQ",
        "title": "AfreecaTV 김빵귤 (flower1023) Korean Dance — Hent😛i - Gambare Gambare Senpai"
      },
      {
        "source": "youtube",
        "vid": "feELeXHKfro",
        "title": "김빵귤 (flower1023) Korean Dance Highlights — Ahega😛 - Twisted Love (2 Phut Hon 2)"
      },
      {
        "source": "youtube",
        "vid": "V3BSz2Agnjs",
        "title": "KBJ Dance - Flower1023"
      },
      {
        "source": "youtube",
        "vid": "clkhDIFEj3A",
        "title": "Korean Streamer 김빵귤 (flower1023) 🌸 Shakes It Up with \"TUDISHI & Terminal\" Twerk 🔥"
      },
      {
        "source": "youtube",
        "vid": "tIRO1kgHG6U",
        "title": "4K60 BJ 김빵귤 flower1023   TWERK BaDinga!"
      },
      {
        "source": "youtube",
        "vid": "Emsf8YujBzk",
        "title": "Korean 김빵귤 (flower1023) 🍊 Best \"Hent💥i\" | SOOP Stream Highlights"
      },
      {
        "source": "youtube",
        "vid": "UG_VqKaL_dQ",
        "title": "김빵귤 (flower1023) SOOP Highlights 🍊 \"B.B.B\" Twerk jean shorts"
      },
      {
        "source": "youtube",
        "vid": "icFlQX1zxsI",
        "title": "김빵귤 flower1023 SOOP Highlights 🍊 'B B B' Twerk jean shorts"
      },
      {
        "source": "youtube",
        "vid": "8RgMaGnFjfE",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023 [Initio, JERIDE - Kokain 2021]"
      },
      {
        "source": "youtube",
        "vid": "hA0os6Dkhlw",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023 [2 Phút Hơn (KAIZ Extended Remix)]"
      },
      {
        "source": "youtube",
        "vid": "sQjpHT4hsxU",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "w-chgdDYrBw",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "o0mB2ycuYAo",
        "title": "4K60 BJ 김빵귤 flower1023   HENTAI 헨타이    240127 1080p60"
      },
      {
        "source": "youtube",
        "vid": "ULbf_wDXrlc",
        "title": "AfreecaTV stream highlights 김빵귤 (flower1023) 💝 Gambare Gambare Senpai - B.B.B (Feat. The Quiett)"
      },
      {
        "source": "youtube",
        "vid": "1CDCJz2UpVk",
        "title": "Afreecatv BJ 김빵귤 (flower1023) → E: ku and Ready Or Not Cover"
      },
      {
        "source": "youtube",
        "vid": "TM7FdAD7eUw",
        "title": "BJ 김빵귤 (flower1023) - Gambare Senpai 간바레 센빠이 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "lLMMMPiQRTY",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "UkI2uRoadfk",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "9osbS8Q84v4",
        "title": "Korea BJ - Flower1023"
      },
      {
        "source": "youtube",
        "vid": "B0BplSyAsiM",
        "title": "KBJ | BJ Flower1023 | Ep. 20"
      },
      {
        "source": "youtube",
        "vid": "ra6_TPn0FQA",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "d5oaDFItU6s",
        "title": "kbj flower1023 - l1nk in b1o"
      },
      {
        "source": "youtube",
        "vid": "OenT5tlX5mo",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "Nh1ZtPxC0lo",
        "title": "KBJ | BJ Flower1023 | Ep. 21"
      },
      {
        "source": "youtube",
        "vid": "qQwrsLtl7sg",
        "title": "KBJ Flower1023"
      },
      {
        "source": "youtube",
        "vid": "rma6MozEWuU",
        "title": "Korea BJ - Flower1023"
      },
      {
        "source": "youtube",
        "vid": "aO0zT561Pxc",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "YSC21Dqn0qs",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "vIeOi8kvQ3w",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "AUE_UIy5_lM",
        "title": "KBJ Flower1023"
      },
      {
        "source": "youtube",
        "vid": "WSb4-cEUV4w",
        "title": "BJ김빵귤 (flower1023) - Senpai Yamete Kudasai [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "n6zAiEG_fZI",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "VbirvDx14tE",
        "title": "Korean Stream Highlights 김빵귤 (flower1023) - B.B.B | SOOP"
      },
      {
        "source": "youtube",
        "vid": "RfNvwc43AVk",
        "title": "KBJToday - 韓國女主播BJ김빵귤 - flower1023"
      },
      {
        "source": "youtube",
        "vid": "8AYl1LBrQ3I",
        "title": "KBJ | BJ 김빵귤♥ flower1023 | Ep. 117"
      },
      {
        "source": "youtube",
        "vid": "W_Vda3kRLCw",
        "title": "KBJ | BJ 김빵귤♥ flower1023 | Ep. 119"
      }
    ],
    "dates": [
      "2026-12-21"
    ],
    "avatar": "https://kkakd.com/media/images/c9f2e81f2060ca70df0526d4.jpg"
  },
  {
    "id": "jdabyeol2",
    "name": "郑多星",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "Xkyqfo7gXHw",
        "title": "KBJ | Korean BJ Dance | BJ 정다별이 jdabyeol2 鯊魚比基尼 shark bikini"
      },
      {
        "source": "youtube",
        "vid": "z6PSp3nrzzU",
        "title": "[4K] 2026 AGF 미스틱뮤즈 코스프레 모델 정다별이 직캠 (2026 AGF Mystic Muse Cosplay Model jdabyeol"
      },
      {
        "source": "youtube",
        "vid": "l6eUa5sgfSA",
        "title": "jdabyeol2"
      },
      {
        "source": "youtube",
        "vid": "6zR5kWZ7v58",
        "title": "BJ 정다별이 Jdabyeol2 여캠 highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "dcJmxYnYuiM",
        "title": "서코 정다별이 (jdabyeol2) | 260816"
      },
      {
        "source": "youtube",
        "vid": "tEnUmXD0APo",
        "title": "스트리머 겸 모델 정다별이 Jdabyeol2 환승모델 쇼케이스 | 크리에이터 미디어 산업대전 | 4K 직캠"
      },
      {
        "source": "youtube",
        "vid": "UTl11DuZrCM",
        "title": "정다별이 jdabyeol2 02搖"
      },
      {
        "source": "youtube",
        "vid": "tpR1wcEPS_4",
        "title": "정다별이 (jdabyeol2) - 2026 SOOP 스트리머 플리마켓 - 니케 신데렐라 코스프레 직캠 (26.05.16)"
      },
      {
        "source": "youtube",
        "vid": "cxegiZ8tDDM",
        "title": "정다별이 (jdabyeol2) - AGF 2025 - 데스노트 아마네 미사 코스프레 직캠 (25.12.07)"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://kkakd.com/media/images/8a036af8b5637243f3cd06cc.jpg"
  },
  {
    "id": "jung7447",
    "name": "闵秀妍",
    "platform": "PandaTV",
    "archives": 1,
    "clips": [],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://kkakd.com/media/images/0102c290326a098c63c15e18.webp"
  },
  {
    "id": "kjjeong0609",
    "name": "韩宥河",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "8cFku7QNz2o",
        "title": "오빠달려 붕붕 AfreecaTV BJ Korean 한유하♥ (kjjeong0609) Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "KmGgbDWtKkM",
        "title": "야시시🍑 씨나인 AfreecaTV BJ Korean Girl 한유하♥ (kjjeong0609) Sexy Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "BgZp0RLEOgU",
        "title": "20250117 kjjeong0609 #kbj #pandalive  #korean  #dance  #pandaclass #jcrew"
      },
      {
        "source": "youtube",
        "vid": "ostBIk2w5tU",
        "title": "한유하♥kjjeong0609 0118 2"
      },
      {
        "source": "youtube",
        "vid": "hpqeRbFTSqM",
        "title": "한유하♥kjjeong0609 0118 1"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://kkakd.com/media/images/b344b47a983f176853b0ab1d.jpg"
  },
  {
    "id": "namuh0926",
    "name": "蔡诗雅",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "l9T7NdQm42E",
        "title": "namuh0926 korean bj dance sooplive afreecatv 韩国女主播 热舞"
      },
      {
        "source": "youtube",
        "vid": "KWsW9LiGRtU",
        "title": "KBJ namuh0926 KOREAN DANCE"
      },
      {
        "source": "youtube",
        "vid": "7r3-zIba2UQ",
        "title": "kbj namuh0926 2025/07/04  #pandalive   #korean   #dance   #pandaclass  #jcrew  #"
      },
      {
        "source": "youtube",
        "vid": "6V9ui_q0wZ8",
        "title": "Korean bj namuh0926 dance #kpop #korean #japan #dance #shorts #asia #shortvideo"
      },
      {
        "source": "youtube",
        "vid": "aT-kxqEweck",
        "title": "Namuh0926"
      },
      {
        "source": "youtube",
        "vid": "7HJaowFr9u4",
        "title": "KBJ Korean BJ #soop #namuh0926 #徐夕 2026.05.06"
      },
      {
        "source": "youtube",
        "vid": "QKvWa2SHzBI",
        "title": "namuh0926(채시아♥)"
      },
      {
        "source": "youtube",
        "vid": "ePl3CltqKns",
        "title": "【色狗嗅韓妞】KBJ｜namuh0926 高張力熱舞剪裁造型！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ "
      },
      {
        "source": "youtube",
        "vid": "eOcpXvSzjDs",
        "title": "【色狗嗅韓妞】KBJ｜namuh0926 深色系高張力舞蹈剪裁！重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #sooplive #BJ "
      },
      {
        "source": "youtube",
        "vid": "fNdSlfhw21c",
        "title": "BJ 채시아 (namuh0926) - Saxophone Magic [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "WKXdHjTi2hM",
        "title": "韩国主播 namuh0926 颜值女神风骚露臀短裤裸舞 大秀高清白嫩蜜桃臀 全尺度巨乳大奶走光福利 万部定制视频永久更新+Q群199218238"
      },
      {
        "source": "youtube",
        "vid": "HZM-oAm0snE",
        "title": "KBJ  채시아  namuh0926   蔡诗雅   perspective OL outfit 透视 OL装 巨乳诱惑 260325"
      },
      {
        "source": "youtube",
        "vid": "NPXp2ouTwSk",
        "title": "BJ 채시아 (namuh0926) - Sex on the Beach [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "1uoo6seaCHE",
        "title": "namuh0926"
      },
      {
        "source": "youtube",
        "vid": "rfKgJ_wslRY",
        "title": "BJ 채시아 (namuh0926) - Ganbare Senpai 간바레센빠이 [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "P1ADCeDG97o",
        "title": "#afreeca#pandatv#namuh0926"
      },
      {
        "source": "youtube",
        "vid": "Ys79gPfm0Rk",
        "title": "namuh0926 채시아♥ 20250623#afreeca#pandatv"
      },
      {
        "source": "youtube",
        "vid": "RailzTjGAXQ",
        "title": "【色狗嗅韓妞】KBJ｜namuh0926 魅力全開！甜美純欲粉色荷葉邊抹胸搭配高能律動，視覺焦點全面失守！近距離微距特寫太震撼！ #SOOPTV #KBJ #sooplive #B"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://kkakd.com/media/images/9df795d028c060053d585dbc.jpg"
  },
  {
    "id": "tildaaa",
    "name": "蒂尔达",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "o_pEMeuowxc",
        "title": "The Dress Code Just Got an Update  | 4K Dance tildaaa"
      },
      {
        "source": "youtube",
        "vid": "5mxgvbo8LqY",
        "title": "KBJ korean BJ dance #tildaaa"
      },
      {
        "source": "youtube",
        "vid": "miEiBXZcnEk",
        "title": "tildaaa 250102"
      },
      {
        "source": "youtube",
        "vid": "2TYxANozRTA",
        "title": "kbj #tildaaa"
      },
      {
        "source": "youtube",
        "vid": "9TgrOzOXC50",
        "title": "tildaaa 2024/02/26"
      },
      {
        "source": "youtube",
        "vid": "g043pBWzY2I",
        "title": "tildaaa 박틸다 dance spidergirl"
      },
      {
        "source": "youtube",
        "vid": "4DD0OLElPTg",
        "title": "韩国主播 afreeca tildaaa 禁欲系爆乳人妻性感包臀裙裸舞 近距离高清大秀裙底黑色内裤福利 全尺度乳沟走光诱惑 万部定制视频永久更新+Q群19921"
      },
      {
        "source": "youtube",
        "vid": "ojOmmD_EDXk",
        "title": "韩国女主播tildaaa"
      },
      {
        "source": "youtube",
        "vid": "5689pooHuZM",
        "title": "tildaaa 4"
      },
      {
        "source": "youtube",
        "vid": "LliXwQGWIaY",
        "title": "kbj Korean BJ tildaaa"
      },
      {
        "source": "youtube",
        "vid": "6fHl1cRmmeA",
        "title": "tildaaa"
      },
      {
        "source": "youtube",
        "vid": "P8dRnkw4Vk8",
        "title": "BJ Tildaaa (tildaaa) ID 15824"
      },
      {
        "source": "youtube",
        "vid": "qtvYK53jGE4",
        "title": "tildaaa - 跳舞剪輯 白黑套裝 (2025/07/07)"
      },
      {
        "source": "youtube",
        "vid": "JPaV4bjUF6k",
        "title": "KBJ korean BJ dance #tildaaa"
      },
      {
        "source": "youtube",
        "vid": "CLl1p-yi-no",
        "title": "video 2025 01 09 15 47 15   tildaaa"
      },
      {
        "source": "youtube",
        "vid": "uTUH4Gxg0Tw",
        "title": "se me tildaaa..  jugamos a fre gente😳✌"
      },
      {
        "source": "youtube",
        "vid": "sYZF4tGcifI",
        "title": "agar.io  se me tildaaa"
      },
      {
        "source": "youtube",
        "vid": "cYXi3vnYZ3A",
        "title": "박틸다(蒂尔达)|4K흥겨운 춤을 즐기다(踊ってみました)"
      },
      {
        "source": "youtube",
        "vid": "sraHMu7qKB0",
        "title": "BJ蒂尔达 6"
      },
      {
        "source": "youtube",
        "vid": "edkxIKaWDDQ",
        "title": "BJ蒂尔达"
      },
      {
        "source": "youtube",
        "vid": "uIyoRxA_CWo",
        "title": "MLBB 瑪蒂爾達 Mathilda 精采雙排完整示範｜Mobile legends 無盡對決 決勝巔峰 連技介紹 華語解說教學 玛蒂尔达 无尽对决 决胜巅峰 连技介绍 华语解说教学 中文"
      },
      {
        "source": "youtube",
        "vid": "JSKRt2Od4VA",
        "title": "294 漫谈音乐剧《玛蒂尔达》的戏里戏外"
      }
    ],
    "dates": [
      "2026-12-20"
    ],
    "avatar": "https://kkakd.com/media/images/43a46b4221322cb02d982d90.webp"
  },
  {
    "id": "world1104",
    "name": "世溪",
    "platform": "Twitch",
    "archives": 1,
    "clips": [
      {
        "source": "youtube",
        "vid": "gWoLjWJqkRU",
        "title": "KBJ 세계 (world1104) ~ Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "ciPeGMa75xY",
        "title": "KBJ 세계 (world1104) ~ Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "WjH-7rVOGGA",
        "title": "world1104 Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "e1cu3k5xQeU",
        "title": "[en/kr] 🐹game | #Twitch의 #world1104"
      },
      {
        "source": "youtube",
        "vid": "GlnzoYv-np4",
        "title": "world1104(세계) _The Death of EDM _Dancing"
      },
      {
        "source": "youtube",
        "vid": "SEztU1PFjO0",
        "title": "NCC cadet#viral #school #schoolmemes #tanvi_  world1104#viral"
      },
      {
        "source": "youtube",
        "vid": "MXrkWnRziBk",
        "title": "Hentai - Bemax | dance by world1104"
      },
      {
        "source": "youtube",
        "vid": "9q2r8LI0e8k",
        "title": "［2016.6.11］四川省成都市郫县绵世溪地湾小区业主维权遭警察围殴抓捕（一）"
      },
      {
        "source": "youtube",
        "vid": "0U2q4rX0xMg",
        "title": "Lawmakers perform BTS \"MIC Drop\" at World Games Stadium; their dance skills stun"
      },
      {
        "source": "youtube",
        "vid": "Y3A-gkDsc1w",
        "title": "Shakira, Burna Boy - Dai Dai DANCE WORKOUT | Official FIFA World Cup 2026 Song |"
      },
      {
        "source": "youtube",
        "vid": "uDSxpU7IO_U",
        "title": "world1104(세계) _song TJamelia - Superstar remix _Dancing"
      },
      {
        "source": "youtube",
        "vid": "BBDsPi4ZT2E",
        "title": "world1104(세계) _song TJamelia - Superstar remix _Dancing with nun outfit"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://kkakd.com/media/images/1a28fed440b7681f9cf4794b.webp"
  },
  {
    "id": "13457457832",
    "name": "云朵",
    "platform": "PandaTV",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "KeQ3wvaqiRU",
        "title": "13457457832 2026 08 18 2"
      },
      {
        "source": "youtube",
        "vid": "UrkSZF0YfJA",
        "title": "云朵直播藏羌汉语演唱《北京的金山上》欣赏"
      },
      {
        "source": "youtube",
        "vid": "uSAWfhx9VoI",
        "title": "云朵&央金措藏汉双语演唱《北京的金山上》直播现场版欣赏"
      },
      {
        "source": "youtube",
        "vid": "QoB7_IVQmZ0",
        "title": "云朵《点赞中国》於北京太庙录制"
      },
      {
        "source": "youtube",
        "vid": "n3BDWkRGbPI",
        "title": "云朵 – 北京煙火 - YY神曲"
      },
      {
        "source": "youtube",
        "vid": "u4ixu9bypOQ",
        "title": "云朵在北京直播吟唱《思念》欣赏"
      },
      {
        "source": "youtube",
        "vid": "Me2Qf-0LsmY",
        "title": "云朵直播演唱北京小曲《探清河水》讲述清末民初发生在老北京类似孔雀东南飞的爱情悲剧"
      },
      {
        "source": "youtube",
        "vid": "_2yI8yOph2g",
        "title": "云朵演唱《北京的金山上》精彩欣赏2026大年初六直播秀"
      },
      {
        "source": "youtube",
        "vid": "CXOywBofNzw",
        "title": "云朵直播藏汉语演唱歌曲《北京的金山上》连线歌手石头"
      },
      {
        "source": "youtube",
        "vid": "SyL6UFZHSTc",
        "title": "云朵汉藏羌语欢乐演唱歌曲《北京的金山上》欣赏"
      },
      {
        "source": "youtube",
        "vid": "mzyKht-eWng",
        "title": "BJ 구름수용소 (13457457832)-Покинула Чат"
      },
      {
        "source": "youtube",
        "vid": "MLbGvyFOKZU",
        "title": "云朵央金措羌藏汉语演唱《北京的金山上》922直播秀"
      },
      {
        "source": "youtube",
        "vid": "fe_IcuB3Ksw",
        "title": "一段真实录音曝光！云朵有没有背叛刀郎，听听北京知名人士的评价"
      },
      {
        "source": "youtube",
        "vid": "-CH7YgkuiFg",
        "title": "云朵北京直播吟唱《常回家看看》欣赏"
      },
      {
        "source": "youtube",
        "vid": "_RnD6sfv0gk",
        "title": "[综艺盛典]歌曲《坐上高铁去北京》 演唱：云朵 扎西顿珠 | CCTV"
      },
      {
        "source": "youtube",
        "vid": "5UOgt9KKMVk",
        "title": "云朵演唱《北京的金山上》藏语版欣赏"
      },
      {
        "source": "youtube",
        "vid": "1zc3irJ3bV4",
        "title": "云朵直播演唱北京小曲儿《探清河水》欣赏"
      },
      {
        "source": "youtube",
        "vid": "DLf6BLtoftY",
        "title": "云朵直播演唱北京小曲《探清河水》欣赏"
      },
      {
        "source": "youtube",
        "vid": "PAmlTRN-LLQ",
        "title": "云朵离开刀郎还能火吗，北京老哥开门见山，心里话"
      },
      {
        "source": "youtube",
        "vid": "WTjJmvz6lW0",
        "title": "云朵羌语演唱《北京的金山上》2026大年初六直播秀"
      },
      {
        "source": "youtube",
        "vid": "LceorhhX-eM",
        "title": "云朵演唱北京小曲《探清河水》精彩欣赏"
      },
      {
        "source": "youtube",
        "vid": "k3b-zD_cPoA",
        "title": "云朵和妈妈开心放歌《北京的金山上》庆祝羌历新年"
      },
      {
        "source": "youtube",
        "vid": "UZpiyz8y9mM",
        "title": "刀郎北京跨年演唱会：很燃！云朵四大免费唱歌路径曝光！"
      },
      {
        "source": "youtube",
        "vid": "mxvP9MTZCnk",
        "title": "云朵和妈妈开心放歌合唱《北京的金山上》展现高亢云端音/Beijing's Jinshan"
      },
      {
        "source": "youtube",
        "vid": "Cy9_QKCwC98",
        "title": "云朵演唱《站在草原望北京》人声版精彩欣赏626直播秀"
      },
      {
        "source": "youtube",
        "vid": "yKLbae_8gqE",
        "title": "云朵到北京中铁十四局体验年轻员工的火热生活"
      },
      {
        "source": "youtube",
        "vid": "lqmd7iLLPR0",
        "title": "云朵演唱《站在草原望北京》人声精彩篇2026大年初六直播秀"
      },
      {
        "source": "youtube",
        "vid": "2fSZ6lvM6TY",
        "title": "赵露思被老板打了，北京老哥用刀郎和云朵举例说明，心里话"
      },
      {
        "source": "youtube",
        "vid": "GTNhKpa52mU",
        "title": "云朵演唱北京小曲《探清水河》欣赏"
      },
      {
        "source": "youtube",
        "vid": "S4H4E7O0eTk",
        "title": "云朵直播唱北京小曲《探清水河》欣赏"
      },
      {
        "source": "youtube",
        "vid": "kt98D6SXi5E",
        "title": "宝骏云朵记忆领航，挑战北京＆上海城区，能行吗？#宝骏云朵 #宝骏云朵大疆高阶智驾 #新能源汽车"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/8c93d286ac690a3ba3063233.webp"
  },
  {
    "id": "beatberry_314",
    "name": "光莓",
    "platform": "Twitch",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "BnH6N8y3ziA",
        "title": "Twitch Highlight 🔥 | 빛베리 (beatberry_314) 🍓 “Eureka / New Thang / Booty Bounce” Dance"
      },
      {
        "source": "youtube",
        "vid": "1QWR9NIw4lQ",
        "title": "Twitch Stream 빛베리 (beatberry_314) 🍓 Lip & Hip 💋 몸매 (MOMMAE) - Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "QlacSInqPKs",
        "title": "Twitch Korean Stream 빛베리 (beatberry_314) 🍓 Booty Bounce 🍑 Emergency 🚑"
      },
      {
        "source": "youtube",
        "vid": "Ut_brsfFvTM",
        "title": "L*S*D - Dance Highlights by Twitch Streamer 🍓 빛베리 (beatberry_314) 🎉🔥"
      },
      {
        "source": "youtube",
        "vid": "5zjAiCzjt4c",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-14"
      },
      {
        "source": "youtube",
        "vid": "CXTJaqceWZo",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-27"
      },
      {
        "source": "youtube",
        "vid": "2cJ3WVPVItw",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-19 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "AUUGBCunc_U",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-09-06"
      },
      {
        "source": "youtube",
        "vid": "taEfMH4nTWI",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-11-18"
      },
      {
        "source": "youtube",
        "vid": "Ts30Bp1y2yI",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-21"
      },
      {
        "source": "youtube",
        "vid": "xBSfN88StkM",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-09-16"
      },
      {
        "source": "youtube",
        "vid": "O1yRcpED5Qg",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-12 (Part 5)"
      },
      {
        "source": "youtube",
        "vid": "mirQglCg8wE",
        "title": "빛베리 (beatberry_314) 🍓  \"1, 2, 3, 4 / Best Friend\" Dance is TOO GOOD 😍 Twitch Hig"
      },
      {
        "source": "youtube",
        "vid": "20KnemHWlDg",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-30"
      },
      {
        "source": "youtube",
        "vid": "k3Vp6fXeIdU",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-09"
      },
      {
        "source": "youtube",
        "vid": "tz1TA92CSzg",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-24 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "f7AS2fpmPbA",
        "title": "SHAKE IT x Swalla - 빛베리 (beatberry_314) Korean Dance 🍓 | Twitch Highlights"
      },
      {
        "source": "youtube",
        "vid": "Fc4gyqAPOPQ",
        "title": "빛베리 (beatberry_314) INSANE “Samsara - 야몽음인” Dance 🍓 Must Watch Twitch Highlights"
      },
      {
        "source": "youtube",
        "vid": "gA28S59l1m4",
        "title": "🍓 빛베리 (beatberry_314) Korean “Freaky Deaky x Do It” Cover Dance | Twitch"
      },
      {
        "source": "youtube",
        "vid": "LFxkPHdO8_Y",
        "title": "Twitch Highlight — 빛베리 (beatberry_314) Stunning “Superstar (VIP Mix)” Dance"
      },
      {
        "source": "youtube",
        "vid": "hxvMxbd3MLw",
        "title": "Korean Dance Medley 10 minutes 🍓 빛베리 (beatberry_314) - Best Twitch Moments"
      },
      {
        "source": "youtube",
        "vid": "ScnkkkFWVIU",
        "title": "Twitch Highlights 🍓 빛베리 (beatberry_314) Best Dance Moments - \"Full Moon & Espresso\"! ✨"
      },
      {
        "source": "youtube",
        "vid": "Bzyi6wtLaWg",
        "title": "Twitch Dance - 빛베리 (beatberry_314) 🍓 | \"Kokain\" & \"Daisuki\" - Santa Berry 🎅"
      },
      {
        "source": "youtube",
        "vid": "ivkp5WggT-4",
        "title": "Boys - Dance Highlights by Korean Streamer 🍓 빛베리 (beatberry_314)"
      },
      {
        "source": "youtube",
        "vid": "Oxrp8DcJ6n0",
        "title": "Korean Twitch Streamer 빛베리 (beatberry_314) 🍓 Samsara Dance Cover | SoldierBerry"
      },
      {
        "source": "youtube",
        "vid": "dwy5ERKhdxc",
        "title": "Korean Dance Stream 빛베리 (beatberry_314) 🍓 E:ku"
      },
      {
        "source": "youtube",
        "vid": "MjnPOxSyo4o",
        "title": "Korean stream 빛베리 (beatberry_314) 🍓 E: ku - Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "5u9iIysCODM",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-18 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "Db7zL0k2uDQ",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-09-22 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "DmOu9cnCg2M",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-09-05 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "sOvGVOPQC18",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-09 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "tdR5hmQcz2M",
        "title": "빛베리(beatberry_314) 🖤👯‍♀️兔女郎永不過時👯‍♀️🖤 #danceclips #koreanbj #bunnygirl  #黑丝 #兔女郎 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "Ragj8SlQ80k",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-25 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "OCDKw39eHpw",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-20 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "XGe_FfAVzts",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-24 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "H8geAvWynPQ",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-22"
      },
      {
        "source": "youtube",
        "vid": "xHHiYCcCVzs",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-09 (Part 4)"
      },
      {
        "source": "youtube",
        "vid": "uWQhFBCQn_4",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-24 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "YU3izSh7Z6E",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-12 (Part 6)"
      },
      {
        "source": "youtube",
        "vid": "zXv4gCBvToI",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-25"
      },
      {
        "source": "youtube",
        "vid": "Rru5KxSXW1g",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-11"
      },
      {
        "source": "youtube",
        "vid": "qbkyw-gzX-c",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-19 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "UFkE1hD60R0",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-04 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "V-CAxBvU49s",
        "title": "Korean BJ빛베리 (beatberry_314) 🍓 Dance Medley"
      },
      {
        "source": "youtube",
        "vid": "Jy94nBQc18M",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-20 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "VUy5RTwyON4",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-12 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "gBNyTUkc4aU",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-05-09 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "w_jSngPf0dU",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-12 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "GMqsWob-pVo",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-23"
      },
      {
        "source": "youtube",
        "vid": "OGOQKT5uLOw",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-18 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "hcplcJsbODQ",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-12 (Part 4)"
      },
      {
        "source": "youtube",
        "vid": "8832_uQ6biw",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-02 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "_jdipdzLgsw",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-25 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "v2sBf1npLxc",
        "title": "Twitch Korean Dance 빛베리 (beatberry_314) Highlights 🍓 Terminal 🚄"
      },
      {
        "source": "youtube",
        "vid": "8MyiI8PtbB4",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-09-05 (Part 2)"
      },
      {
        "source": "youtube",
        "vid": "NRQCqo8h088",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-08-25 (Part 3)"
      },
      {
        "source": "youtube",
        "vid": "FVtVmfR2JLY",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-06-02"
      },
      {
        "source": "youtube",
        "vid": "WEKJfcscs4U",
        "title": "빛베리 (beatberry_314) 🍓 “Like a Cat” Playful Dance | Twitch Highlight"
      },
      {
        "source": "youtube",
        "vid": "G6x4KdeL9Yo",
        "title": "Twitch Stream 빛베리 (beatberry_314) 🍓Slays \"UP&DOWN x Best Friend\" Dance!"
      },
      {
        "source": "youtube",
        "vid": "JGFwgZVQ4TA",
        "title": "Twitch BJ빛베리 (beatberry_314) 🍓 '위아래' (UP&DOWN) Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "MGjF3245lHU",
        "title": "빛베리 (beatberry_314) Dance Compilation 2026-07-02 (Part 1)"
      },
      {
        "source": "youtube",
        "vid": "6WofnR8-QbU",
        "title": "Korean Twitch stream 🍓 빛베리 (beatberry_314) - \"Samsara 💥 Gambare Gambare Senpai\""
      },
      {
        "source": "youtube",
        "vid": "gGc_ria-c00",
        "title": "Twitch Highlights 빛베리 (beatberry_314) 🍓 Samsara 💥 Buttercup"
      },
      {
        "source": "youtube",
        "vid": "SbI31yBC37Y",
        "title": "빛베리 (beatberry_314) Serves Pure Fire with Samsara - 계엄령 - Superstar Medley 🍓 Twitch Best Moments"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/9db917b701bf297e13a89cda.jpg"
  },
  {
    "id": "glglehddl",
    "name": "塔米米",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "QK-nqWEApB0",
        "title": "塔米米 牛仔裤"
      },
      {
        "source": "youtube",
        "vid": "AGfDcjSsGsA",
        "title": "塔米米 直播性感舞蹈片段 Dynamic Live Dance Performance Stream e2bf6d783340dce"
      },
      {
        "source": "youtube",
        "vid": "MmBGL6Io17Q",
        "title": "17歲少女塔米米 巴人反抗運動新代表人物"
      },
      {
        "source": "youtube",
        "vid": "W51SG76Pnrs",
        "title": "巴勒斯坦女孩塔米米有多勇敢"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/ea8adc8736ca1b93beb036d3.jpg"
  },
  {
    "id": "mm3mmm",
    "name": "秋静",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "eflROzURj8U",
        "title": "어른을 위한 사쿠란보 매운맛"
      },
      {
        "source": "youtube",
        "vid": "GuE36AMdxiM",
        "title": "요즘 핫하다는 이꾸욧댄스 창작자/E:ku - 아스터(ASTER), JERIDE"
      },
      {
        "source": "youtube",
        "vid": "OXkD79Y3b40",
        "title": "츄정의 뜨거운 제로투 액기스 교차편집 | Phut hon remix"
      },
      {
        "source": "youtube",
        "vid": "SUlNSRuKYm4",
        "title": "MMD 秋静葉DANCE"
      },
      {
        "source": "youtube",
        "vid": "vUit18nhxoc",
        "title": "【東方LostWord】秋静葉紹介動画"
      },
      {
        "source": "youtube",
        "vid": "bi3CbRokC2U",
        "title": "【東方LostWord】秋静葉紹介動画"
      },
      {
        "source": "youtube",
        "vid": "6ccITgh1YAo",
        "title": "『秋静葉・秋穣子』徹底解説‼【東方原作キャラ別解説】No.46【ゆっくり解説】"
      },
      {
        "source": "youtube",
        "vid": "FwrI8DEyc-E",
        "title": "【東方LostWord】[風EX]寂しすぎと終わりすぎの象徴 秋静葉 紹介動画"
      },
      {
        "source": "youtube",
        "vid": "qmAMik1gzVw",
        "title": "秋姉妹のラストスペルを作ってみた　秋静葉編"
      },
      {
        "source": "youtube",
        "vid": "vtVZ85vKTdI",
        "title": "秋静"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/d5a48e7889d8adc18c4d2a83.webp"
  },
  {
    "id": "nlke0600",
    "name": "徐麟",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "bgqTug0BuSA",
        "title": "nlke0600"
      },
      {
        "source": "youtube",
        "vid": "wW5nJ3rYvVQ",
        "title": "KBJ nlke0600"
      },
      {
        "source": "youtube",
        "vid": "ZVeZifVAkGk",
        "title": "贵州书记徐麟二十一大将接重庆书记还是天津、广东书记？贵州省长李炳军也是一匹黑马？徐麟与杨晓渡一起援过藏在上海获习赏识！有韩正、丁薛祥做靠山！与李希、黄坤明共过事"
      },
      {
        "source": "youtube",
        "vid": "b0_95mogXIU",
        "title": "【国务院海外发言人】：习近平让出茅台酒利益，徐麟站稳贵州！陈敏尔前秘书丁雄军离任茅台董事长。「台北时间2024.4.27 19:00」第87集"
      },
      {
        "source": "youtube",
        "vid": "_S9cRfDXr1E",
        "title": "（中国政治快讯）（2026全国两会相关）贵州代表团举行组团会议 推选徐麟为代表团团长 李炳军陶长海为副团长"
      },
      {
        "source": "youtube",
        "vid": "qaoXwNzK8po",
        "title": "【新上海市長傳聞】2：徐麟擔任上海市市長？李強為什麼最希望徐麟來搭班子？2020年的第一場政治平衡！"
      },
      {
        "source": "youtube",
        "vid": "tPd_-073uis",
        "title": "二十大高层人事密调：徐麟执掌广电总局乐玉成意外出局；人教社教材插图事件再升级！女生走光男生袭胸等画面登堂入室；上海宣布启动万名消杀人员蚊蝇高峰压制行动 | 华尔"
      },
      {
        "source": "youtube",
        "vid": "oDWZ9bMRAjE",
        "title": "樂玉成大熱倒灶失蹤 中俄外交頭號代罪羔羊 徐麟兼任国家广播电视总局局长，广电总局网站“总局领导”栏目不見樂玉成蹤影，去向不明，煞是蹊蹺；《華盛頓郵報》炒作中俄關"
      },
      {
        "source": "youtube",
        "vid": "5_xdXBWIHtk",
        "title": "查老常委前戏，徐麟前后皆深渊，痛批孙志刚表忠心；外界是否夸大中国经济危机？纽约时报实地调查；越南既要美国航母，也要中国高铁｜华尔街联报"
      },
      {
        "source": "youtube",
        "vid": "gOPSC1x3fEA",
        "title": "中共最怕資本操縱輿論 　民營新媒體發揮空間將再收窄　中宣部副部長徐麟明言「堅決防止借融合發展之名淡化黨的領導　堅決防範資本操縱輿論的風險」"
      },
      {
        "source": "youtube",
        "vid": "EJ4G6YRnwh0",
        "title": "二十一大四个直辖市和两个大省一把手预测！重庆书记徐麟？广东书记李书磊？上海书记殷勇？天津书记唐登杰？新疆书记信长星？北京书记王浩？"
      },
      {
        "source": "youtube",
        "vid": "MuaBkEr6HHE",
        "title": "完結《你一個交警，不管理交通處理起刑事案件了？》1-1177 變成了一個警校畢業生。 徐麟接到分配單位的時候，一臉茫然。 他一個從刑偵專業全優滿分畢業的準刑警，被分配到了交警隊，這是幾個意思？"
      },
      {
        "source": "youtube",
        "vid": "3b9urNLgZY8",
        "title": "《你一个交警抢刑侦的案子合适吗》最新1-820 穿越平行世界，變成了一個警校畢業生。徐麟接到分配單位的時候，一臉茫然。他一個從刑偵專業全優滿分畢業的準刑警，被分配到了交警隊，這是幾個意思？"
      },
      {
        "source": "youtube",
        "vid": "Rn4T0wtTf9M",
        "title": "20大前官场人事变动： 徐麟已经接掌广电总局，王小洪接替赵克志任公安部长。被视为下任外交部长人选的外交部副部长乐玉成，任国家广电总局副局长。国家市场监管总局长张工接任4月突然去世的天津市长廖国勋，"
      },
      {
        "source": "youtube",
        "vid": "WNwo9bH0ShY",
        "title": "独家：网信办习家军被查：不止有政治问题；水利专家堵住中国权力最大的部门，徐麟背后是孙力军孟建柱；上海市长龚正悼念爱妻刘茶，刘鹤妹妹追悼会现场，生前去错医院｜华尔街论坛（20221011）"
      },
      {
        "source": "youtube",
        "vid": "cw35zrTa90U",
        "title": "11.7【娛樂快訊】TVB又6uo當有趣！港姐五強徐麟因半咸淡口音獲邀加入獎門人節目組 更刻意把她定位女版金剛😑"
      },
      {
        "source": "youtube",
        "vid": "6-1hAvlT6b4",
        "title": "徐麟改任佐证李上，丹东折腾原因，查帝师暗示李佳琦，杭州大火"
      },
      {
        "source": "youtube",
        "vid": "cYHn2FOzmOs",
        "title": "韓正不當上海幫幫主，楊曉渡徐麟被重用是習近平一句話；王毅很痛苦很微妙，劉結一劉海星被用？台灣人很聰明！痛哉烏克蘭｜點點今天事（20220530）"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/46e01c86f5fa2eeb58c2795c.jpg"
  },
  {
    "id": "seosils2",
    "name": "夏施",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "ToMcMTL-Kqw",
        "title": "BJ 서실♡ (seosils2) Dance #5"
      },
      {
        "source": "youtube",
        "vid": "pmGNpJLNRZg",
        "title": "BJ 서실♡ (seosils2) Dance #7"
      },
      {
        "source": "youtube",
        "vid": "LMk-ltmOaxo",
        "title": "BJ 서실♡ (seosils2) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "xaeOcss6r9Q",
        "title": "BJ 서실♡ (seosils2) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "TeUX_Vu7JbA",
        "title": "BJ 서실♡ (seosils2) Dance #2"
      }
    ],
    "dates": [],
    "avatar": "https://kkakd.com/media/images/3987ed3566de4fd0f41e3cab.jpg"
  },
  {
    "id": "jinricp",
    "name": "Jinricp女团",
    "platform": "PandaTV",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "X49Vk4oxkYw",
        "title": "매력적이고 아름다운 몸매를 가진 여성들의 최고의 춤. pandaclass jinricp"
      },
      {
        "source": "youtube",
        "vid": "5HW5mysLY2g",
        "title": "누가 가장 즐거운 춤인지 가리는 댄스 대결. #JINRICP #댄스챌린지 #KBJ #韩国女团 #PANDACLASS #랜덤댄스"
      },
      {
        "source": "youtube",
        "vid": "BgcdelEVQ8w",
        "title": "우리 삼촌의 우상이 배우기 어려운 전설적인 춤을 췄습니다.#JINRICP #댄스챌린지 #KBJ #韩国女团 #PANDACLASS #랜덤댄스"
      },
      {
        "source": "youtube",
        "vid": "PPMLH9pHRIE",
        "title": "기본 상체 및 하체 움직임을 모두 연습해야 하는 춤입니다. #JINRICP #댄스챌린지 #KBJ #PANDACLASS"
      },
      {
        "source": "youtube",
        "vid": "6MZMhdfivS8",
        "title": "Korean pandalive 2026.12.17 #ksd432 #ksd433 #x_kbj #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "GuClGj7eQ5E",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part50"
      },
      {
        "source": "youtube",
        "vid": "FwS2SIwcDv0",
        "title": "Korean-PandaLive-Best-Dance-Compilation-pandaclass-pandalive-jinricp-koreanl-part24"
      },
      {
        "source": "youtube",
        "vid": "sz51XcrAGS4",
        "title": "Korean-PandaLive-Best-Dance-Compilation-pandaclass-pandalive-jinricp-koreanl-part19"
      },
      {
        "source": "youtube",
        "vid": "Tc0J3r0srQU",
        "title": "Korean-PandaLive-Best-Dance-Compilation-pandaclass-pandalive-jinricp-koreanl-part12"
      },
      {
        "source": "youtube",
        "vid": "y8-CgTEhqhI",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part39"
      },
      {
        "source": "youtube",
        "vid": "gXfrRQE2KKg",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part46"
      },
      {
        "source": "youtube",
        "vid": "KFZewTIvxeo",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part109"
      },
      {
        "source": "youtube",
        "vid": "zqV2Wh5Jvak",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part112"
      },
      {
        "source": "youtube",
        "vid": "ODg_3cFl3Go",
        "title": "Asian-Dance-Eli-KBJTV-pandalive-jinricp-PandaClass-part35"
      },
      {
        "source": "youtube",
        "vid": "xAYeRt7UWBw",
        "title": "Korean pandalive 2025.12.22 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "EL8WPyUtg4Q",
        "title": "Korean pandalive 2025.07.29 #x_kbj #x_kbj82 #pandalive #jinricp #koreanlive #fancam #dance #직캠 #댄스  "
      },
      {
        "source": "youtube",
        "vid": "_AmqRH8f5jM",
        "title": "Korean pandalive 2025.11.16 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "NqmkfJa8xxc",
        "title": "Jinricp PandaLive PandaClass Sexy Dance 熊猫班 韩宝贝 韩国女团 女主播热舞 直播骚舞裸舞"
      },
      {
        "source": "youtube",
        "vid": "dq-IImPXvsg",
        "title": "PandaLive Jinricp PandaClass Sexy Dance 熊猫班 韩宝贝 韩国女团 女主播热舞 直播"
      },
      {
        "source": "youtube",
        "vid": "WY4djx6VAc0",
        "title": "매우 섹시한 일본 댄스 kbj jinricp kbj dance pandaclass"
      },
      {
        "source": "youtube",
        "vid": "4Quzcd3-rDw",
        "title": "섹시 댄스에 숨겨진 놀라운 사실들! 아마 몰랐을 거예요! 섹시 댄스는 아주 은밀하고 사적인 춤이랍니다. kbj jinricp kbj dance pandaclass"
      },
      {
        "source": "youtube",
        "vid": "ihBGv8HfvXg",
        "title": "관객들을 충격에 빠뜨린 섹시한 댄스 공연이었는데, 그 이유는 잘 익은 수박이 너무 맛있었기 때문이었다. kbj jinricp kbj dance pandaclass"
      },
      {
        "source": "youtube",
        "vid": "P0UxzBBnRoU",
        "title": "JINRICP PandaClass 热舞"
      },
      {
        "source": "youtube",
        "vid": "ylsMbQlU-pE",
        "title": "jinricp, 🔥 Warning: Too Stunning to Ignore #kpop #dance #viral"
      },
      {
        "source": "youtube",
        "vid": "UYo42Z1bMQ0",
        "title": "Jinricp K-Pop Girl Group Hot Dance, Sensual Performance, Full Uncut and Uncensor"
      },
      {
        "source": "youtube",
        "vid": "f_etUHO9bo8",
        "title": "jinricp pandaclass kbj dance pandalive 熊猫班 韩国女团 热舞 女主播"
      },
      {
        "source": "youtube",
        "vid": "BDc5b6Z23H8",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.83 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "wQdf1fwdZJY",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.82 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "LP18Dw_uHDk",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.81 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "7Azk0TrpKAE",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.78 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "wnOhn_P7hvs",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.79 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "mRAG5v1mTVU",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.77 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "A5qgj9Gvxz8",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.76 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "oqIXpp-4MBY",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.75 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "9bh26ftlxDE",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.74 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "gU37cz08qf0",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.73 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "2CNeRglfy3E",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.72 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "2fZXCkldt1w",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.80 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "ZRT9Wa3sgoo",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.71 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "KwwjPmjaKGw",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.69 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "B7fS9b7N-IM",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.70 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "Ju6wmMxAxts",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.68 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "sA_uGZV4j_8",
        "title": "KBJ 댄스 & 안무 하이라이트 | 무대 퍼포먼스 에디트 Ep.67 #KBJ #dance #hotdance #Pandalive #PandaTV #Pandaclass #Jinricp"
      },
      {
        "source": "youtube",
        "vid": "uWqAMWeHHxU",
        "title": "KBJ Korean PandaLive Best Dance Compilation #jinricp"
      },
      {
        "source": "youtube",
        "vid": "IrzqLi8ueW0",
        "title": "Korean BJ jinricp dance"
      },
      {
        "source": "youtube",
        "vid": "A5RqgVpX51w",
        "title": "jinricp, 💫 Own Your Moment #dance #viral #kpop"
      },
      {
        "source": "youtube",
        "vid": "mCclfD7tYCM",
        "title": "jinricp, Her Dance Skills Are Next Level 💃 #dance #viral #kpop"
      },
      {
        "source": "youtube",
        "vid": "qK2M-36d0Pg",
        "title": "Korean pandalive 2026.04.14 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "m3pyYHX2WLE",
        "title": "Korean pandalive 2026.09.30 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "TTsGcpgxIQ8",
        "title": "Korean pandalive 2026.04.26 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "qXZVUQ5v6fs",
        "title": "Pandalive, Jinricp, Fancam, Pandaclass, Kbj 03"
      },
      {
        "source": "youtube",
        "vid": "vnH4TJsX7TI",
        "title": "Korean pandalive 2026.03.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "65DP8CXeuPI",
        "title": "Korean pandalive 2026.09.30 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "dfPq7ejk_qc",
        "title": "Korean pandalive 2026.04.20 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "LtG6uxKWbNA",
        "title": "Korean pandalive 2026.03.01 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "3svcqxceRJA",
        "title": "Korean pandalive 2026.04.16 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "YpH_4pxDfzU",
        "title": "Korean pandalive 2026.04.16 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "GQjjWyZfIg4",
        "title": "Korean pandalive 2026.01.21 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "DcMSf_u5iZ4",
        "title": "관객들을 땀 흘리게 만드는 춤 #kbj #jinricp #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "jumKI7pkdUQ",
        "title": "Korean pandalive 2026.04.14 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "9lyucHc2Frc",
        "title": "Pandalive, Jinricp, Fancam, Pandaclass, Kbj 02"
      },
      {
        "source": "youtube",
        "vid": "1obU34qYXu8",
        "title": "Korean pandalive 2026.04.14 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "PMQWv8ILSbw",
        "title": "Pandalive, Jinricp, Fancam, Pandaclass, Kbj 01"
      },
      {
        "source": "youtube",
        "vid": "Cq6QPfYWalI",
        "title": "Korean pandalive 01/04/2026 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "zUEE8kH-Hwk",
        "title": "Korean pandalive 2026.04.14 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "esh8Yxc1xhw",
        "title": "Korean Pandalive 12/23/2025 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "pcFlQPJhamY",
        "title": "Korean pandalive 2026.04.13 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "pqL0xexAqt4",
        "title": "Korean Pandalive 12/23/2025 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "jrGcGhFYfJg",
        "title": "Korean pandalive 2026.04.13 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "bAvIpxW406M",
        "title": "Korean Pandalive 12/23/2025 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "_mTwo35U2Og",
        "title": "Korean pandalive 2026.09.13 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "043u8QD8mpU",
        "title": "Korean pandalive 2026.04.13 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "VWci9RrsHoA",
        "title": "Korean pandalive 2026.08.13 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop "
      },
      {
        "source": "youtube",
        "vid": "EZRcQys9KAw",
        "title": "Korean pandalive 2026.04.12 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "iaITCK4FKeY",
        "title": "Korean pandalive 2026.04.12 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "41-mR3ouyDE",
        "title": "Korean pandalive 12/22/2025 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "ie4VeYbivKA",
        "title": "Korean pandalive 2026.04.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "Cg6QW_GnjB8",
        "title": "Korean pandalive 2025.12.22 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "NYIQqaJ8nOw",
        "title": "Korean pandalive 2026.04.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "Timncg4BAoU",
        "title": "Korean Pandalive 12/21/2025 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "BwW0T1yX308",
        "title": "Korean pandalive 2026.04.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "gFCqm5T6Qcs",
        "title": "Korean pandalive 2025.12.21 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "vuPlcxgLX-U",
        "title": "Korean pandalive 2026.04.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "-z8d1LyVkGo",
        "title": "Korean pandalive 2025.12.21 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "ievg1jxIbR4",
        "title": "Korean pandalive 2026.04.11 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "9ZGU71VUOqU",
        "title": "Korean pandalive 2025.12.13  #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "oQLfyB9Jl4A",
        "title": "Korean pandalive 2026.04.10 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "4NdnN2BcuIM",
        "title": "Korean pandalive 2025.12.13 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "gpluntfNJKA",
        "title": "Korean pandalive 2026.04.10 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "ytoMnpiFsy4",
        "title": "Korean pandalive 2025.11.29 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam  "
      },
      {
        "source": "youtube",
        "vid": "so9WHMR8TSA",
        "title": "Korean pandalive 2026.04.10 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "UUGXjhcstqY",
        "title": "Korean pandalive 2025.11.23 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "i-63v2rsUEw",
        "title": "Korean pandalive 2026.04.10 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "73ac4UgxAJ4",
        "title": "Korean pandalive 2025.11.21 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam "
      },
      {
        "source": "youtube",
        "vid": "EuIu2FZc3-k",
        "title": "Korean pandalive 2026.04.09 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      },
      {
        "source": "youtube",
        "vid": "XVkaL0CbOVo",
        "title": "Korean pandalive 2025.11.21 #x_kbj #x_kbj82 #pandaclass #pandalive #jinricp #koreanlive #fancam"
      },
      {
        "source": "youtube",
        "vid": "sV9UonYZdTE",
        "title": "Korean pandalive 2026.04.09 #x_kbj #xkbj82 #x_kbj82 #pandaclass #pandalive #jinricp #fancam #kpop"
      }
    ],
    "dates": [],
    "avatar": ""
  },
  {
    "id": "kkok7816",
    "name": "徐艺真",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/kk/kkok7816/kkok7816.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "DmtGannd5Ek",
        "title": "【4K】bj korean dance 韓國熱舞 kkok7816"
      },
      {
        "source": "youtube",
        "vid": "V4XZ7jZ-a44",
        "title": "The Camera Gets This Dance 🌸| 4K Dance | kkok7816"
      },
      {
        "source": "youtube",
        "vid": "IW7ShV7cdGA",
        "title": "kkok7816미디♡ korean dance"
      },
      {
        "source": "youtube",
        "vid": "89qVyQ6SA8c",
        "title": "【4K】bj korean dance 韓國熱舞 kkok7816"
      },
      {
        "source": "youtube",
        "vid": "CDlLvljphkc",
        "title": "【4K】bj korean dance 韓國熱舞 kkok7816"
      },
      {
        "source": "youtube",
        "vid": "Tf8fDatQBlA",
        "title": "KOREA DANCE kkok7816미디♡"
      },
      {
        "source": "youtube",
        "vid": "DPVsGSZfFks",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "OaitlRIl4aw",
        "title": "kkok7816 20240322"
      },
      {
        "source": "youtube",
        "vid": "MVye0x6CASg",
        "title": "kkok7816"
      },
      {
        "source": "youtube",
        "vid": "B2aUj9dWLe0",
        "title": "1080 KBJ | kkok7816 미디이 | Torino by DJ Carpet"
      },
      {
        "source": "youtube",
        "vid": "-er63nc4KA0",
        "title": "kkok7816 20240115"
      },
      {
        "source": "youtube",
        "vid": "h5HjVWKdflY",
        "title": "1080 KBJ | kkok7816 미디이 | Raider"
      },
      {
        "source": "youtube",
        "vid": "WPwbWaVN3jY",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "mVR4Ie_S7V4",
        "title": "【KBJ】 kkok7816  미디♡ 20240319  BGM：Losing My Head   TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "KcObkZpM0cs",
        "title": "【色狗嗅韓妞】KBJ｜溢出感太犯規！kkok7816 鏡頭近距離鎖定，重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #sooplive #"
      },
      {
        "source": "youtube",
        "vid": "urvMTiGZGUo",
        "title": "【KBJ】 kkok7816  미디♡ 20240331  BGM：알려줄게   TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "NcWSRjCl__I",
        "title": "kkok7816 20250511"
      },
      {
        "source": "youtube",
        "vid": "wZCP7AbolGE",
        "title": "kkok7816 20250516"
      },
      {
        "source": "youtube",
        "vid": "Z1cKpyWrRsY",
        "title": "kkok7816 20240307"
      },
      {
        "source": "youtube",
        "vid": "RTQN-qOcjcc",
        "title": "kkok7816 20240331"
      },
      {
        "source": "youtube",
        "vid": "OnVSBcmJDJw",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 極窄粉色比基尼中空大鏤空！傲人雙峰撐破布料防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "e6cpIDVtToc",
        "title": "kkok7816 20240130"
      },
      {
        "source": "youtube",
        "vid": "DBg4hHtvjn8",
        "title": "kkok7816 20240128"
      },
      {
        "source": "youtube",
        "vid": "pEphU2XZSl8",
        "title": "kkok7816 20240126"
      },
      {
        "source": "youtube",
        "vid": "4vtCGvvKw9g",
        "title": "kkok7816"
      },
      {
        "source": "youtube",
        "vid": "XBwpIWBVmgs",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "5K7V8_OzlSM",
        "title": "kkok7816 20250721"
      },
      {
        "source": "youtube",
        "vid": "ljeWQ2zZ71E",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 激萌貓耳造型下的危險試探！極致大低胸快撐破這甜美防線！"
      },
      {
        "source": "youtube",
        "vid": "hzTBND7U1cQ",
        "title": "kkok7816  20260406"
      },
      {
        "source": "youtube",
        "vid": "EWNi67ZDMUA",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 黑色掛脖極限誘惑！深 V 背心熱舞＋魔鬼曲線，這波誠意色狗看到窒息！"
      },
      {
        "source": "youtube",
        "vid": "nFXrRxFqsj4",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "t2aCDreZil0",
        "title": "4K KBJ | kkok7816 미디이 | Ahegao"
      },
      {
        "source": "youtube",
        "vid": "PnevTxOa_Ag",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 紅色誘惑！極致深V剪裁，這視覺衝擊力太犯規了！"
      },
      {
        "source": "youtube",
        "vid": "spMXxNu0aYk",
        "title": "kkok7816 20240304"
      },
      {
        "source": "youtube",
        "vid": "r2PQkgmgtgM",
        "title": "kkok7816 20250606"
      },
      {
        "source": "youtube",
        "vid": "iNszhX5Qa3Q",
        "title": "kkok7816 20250608"
      },
      {
        "source": "youtube",
        "vid": "B150ehQcTLM",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 深色系高張力舞蹈剪裁！溢出感太犯規！近距離捕捉心跳加速的精彩瞬間！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "h9O6dqvyml0",
        "title": "kkok7816 20250605"
      },
      {
        "source": "youtube",
        "vid": "-MMAkhnDN28",
        "title": "1080 KBJ | kkok7816 미디이 | Torino by DJ Carpet"
      },
      {
        "source": "youtube",
        "vid": "5MgkoDRN-lg",
        "title": "1080 KBJ | kkok7816 | Raltobike"
      },
      {
        "source": "youtube",
        "vid": "BaOL-1mH8MA",
        "title": "1080 KBJ | kkok7816 | Push My Button"
      },
      {
        "source": "youtube",
        "vid": "sPP9pPi59Mo",
        "title": "1080 KBJ | kkok7816 | Thicc by OZEO | Loop"
      },
      {
        "source": "youtube",
        "vid": "5yXEokToIno",
        "title": "kkok7816 20250503"
      },
      {
        "source": "youtube",
        "vid": "XsAewszEQYc",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "Ea8j2rqxoso",
        "title": "kkok7816 20250615"
      },
      {
        "source": "youtube",
        "vid": "Yql_BHfnOdc",
        "title": "kkok7816 20250611"
      },
      {
        "source": "youtube",
        "vid": "789_rgdRS24",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "pOnlacZ9o3w",
        "title": "20250126北京時間 #徐藝真 #徐艺真"
      },
      {
        "source": "youtube",
        "vid": "LyJxg4-nMlw",
        "title": "离谱又好笑！徐艺真错认徐志胜为宋木子！#主咖和Ta的朋友们 #脱口秀 #搞笑"
      },
      {
        "source": "youtube",
        "vid": "k782O4rxA8Y",
        "title": "2024年短剧女演员年度人气增长总结，谁才是真正的人气王了？ #短剧演员排行榜 #王格格 #徐艺真 #马秋元 #好剧推荐 #中国电视剧"
      },
      {
        "source": "youtube",
        "vid": "Fb2CBuQTKdY",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 魅力全開精選舞台穿搭！布料極限挑戰！鏡頭張力全面拉滿差點失控！ #SOOPTV #KBJ #sooplive #BJ #soop #soop"
      },
      {
        "source": "youtube",
        "vid": "DDQ0sYhJStg",
        "title": "[4K KBJ][kkok7816][Thicc by OZEO][Soop]"
      },
      {
        "source": "youtube",
        "vid": "eigR_2V_Bo4",
        "title": "[4K KBJ][kkok7816][Nee Sensei by Jerride & Frog]"
      },
      {
        "source": "youtube",
        "vid": "S4tKv_3LUzM",
        "title": "[4K KBJ][kkok7816][Higher by JERIDE ft. JUNG]"
      },
      {
        "source": "youtube",
        "vid": "KAw7ZvWtqr0",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "nRdIG-lkdOA",
        "title": "1080 KBJ | kkok7816 | Raltobike by RalRal"
      },
      {
        "source": "youtube",
        "vid": "vXRqpptuPYk",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "ODaRbLIdJOM",
        "title": "1080 KBJ | kkok7816 미디이 | Torino by DJ Carpet"
      },
      {
        "source": "youtube",
        "vid": "5h-V44nbFHg",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "FPSYFHCo9oY",
        "title": "1080 KBJ | kkok7816 | Raltobike"
      },
      {
        "source": "youtube",
        "vid": "8xpnzn98ZHQ",
        "title": "1080 KBJ | kkok7816 미디이 | Torino by DJ Carpet"
      },
      {
        "source": "youtube",
        "vid": "ZIaKrj3pWAs",
        "title": "1080 KBJ | kkok7816 | Push My Button | Loop"
      },
      {
        "source": "youtube",
        "vid": "phcYCTAyZSk",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "KcyBD8tMTAA",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "uqyyEs4i7CI",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "wtZdSVlLv3c",
        "title": "4K KBJ | kkok7816 미디이 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "CfnRH6pm3K8",
        "title": "4K KBJ | kkok7816 미디이 | Torino by DJ Carpet"
      },
      {
        "source": "youtube",
        "vid": "qd0myiQPAiA",
        "title": "KBJ | kkok7816 | “Raltobike” by RalRal | Loop"
      },
      {
        "source": "youtube",
        "vid": "SlRbA2LUyzo",
        "title": "【色狗嗅韓妞】KBJ｜這鏡頭太犯規！kkok7816 戰鬥級貼身微透短版背心登場，絕美弧線無懈可擊！鏡頭聚焦每一個動態微表情！ #SOOPTV #KBJ #sooplive #BJ"
      },
      {
        "source": "youtube",
        "vid": "UmBqtkzcGEY",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 極限修身舞台熱舞套裝！誠意滿滿！舞蹈節奏與畫面張力同步飆破極限！ #SOOPTV #KBJ #sooplive #BJ #soop #soo"
      },
      {
        "source": "youtube",
        "vid": "a5ftxbZKpOI",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 深色系高張力舞蹈剪裁！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #soop #soo"
      },
      {
        "source": "youtube",
        "vid": "TuCFUMVt1MU",
        "title": "【色狗嗅韓妞】KBJ｜kkok7816 極限短版上衣布料告急！南半球失守邊緣 雙手一抬險走光 #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      }
    ],
    "dates": []
  },
  {
    "id": "olison",
    "name": "哈娘",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ol/olison/olison.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "bd38xl0KNww",
        "title": "Korean BJ olison"
      },
      {
        "source": "youtube",
        "vid": "vmois6N7m-s",
        "title": "Olison Ukraine - Fog (unreleased)"
      },
      {
        "source": "youtube",
        "vid": "g33rm5CHTiE",
        "title": "Olison Ukraine May 2026 Mix"
      },
      {
        "source": "youtube",
        "vid": "02x1kEVMnMw",
        "title": "Olison Music - Mix №3"
      },
      {
        "source": "youtube",
        "vid": "kkPFHAtQjr0",
        "title": "SAVA By OLISON afficial music 🎶 lyrics"
      },
      {
        "source": "youtube",
        "vid": "dxMes5wvucE",
        "title": "My music | Olison Ukraine - Kaleidoscope"
      },
      {
        "source": "youtube",
        "vid": "Dqj0T1Gjx0M",
        "title": "What Existed Before Adam and Eve? Hidden Bible Mysteries | Dr. Larry Olison 2026"
      },
      {
        "source": "youtube",
        "vid": "kRyO4Q_1XQA",
        "title": "Depeche Mode - People Are People (Olison Ukraine Remix)"
      },
      {
        "source": "youtube",
        "vid": "UuCW4jPhGPk",
        "title": "Disqette, Olison Ukraine - Higher (Official Audio) |Techno | Tech House"
      },
      {
        "source": "youtube",
        "vid": "VmXfldu5gYY",
        "title": "Olison & Company   Asset Map Video   2024"
      },
      {
        "source": "youtube",
        "vid": "njUTkxOTelE",
        "title": "WHAT EXISTED BEFORE ADAM AND EVE? The Hidden Mystery of Creation | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "RDYlbJvBwhc",
        "title": "Dr. Larry Olison – 7 Spiritual Battle Strategies to Defeat the Enemy | Let God Fight for You!"
      },
      {
        "source": "youtube",
        "vid": "2Kwt5kmsSSM",
        "title": "OLISON MUSIC MIX 14.11.26"
      },
      {
        "source": "youtube",
        "vid": "DcyhwNBbL_M",
        "title": "THE LAST DAYS ARE HERE! JESUS IS COMING SOON! | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "aF5A4LMthoo",
        "title": "STOP WORRYING ABOUT TOMORROW! Trust God and Defeat Fear | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "2pugdseI6d8",
        "title": "JESUS EXISTED BEFORE CREATION! The Eternal Truth About Christ | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "Xz6AB3fv_GM",
        "title": "Dr. Larry Olison | How to Break the Power of Sin and Walk in God’s Grace"
      },
      {
        "source": "youtube",
        "vid": "cMSk5ekKVEo",
        "title": "EXPOSED! The Hidden Power of Fallen Angels & Demons | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "iquEzttQXIg",
        "title": "Dr. Larry Olison | Don’t Let Strife Destroy Your Peace and Block God’s Blessings!"
      },
      {
        "source": "youtube",
        "vid": "W7Kvi9juRTE",
        "title": "The Rapture and Beyond - Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "PQk1ZdLqrc4",
        "title": "WHAT HAPPENS AFTER DEATH? A SHOCKING NEAR-DEATH TESTIMONY | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "vVGriC2-XX0",
        "title": "GOD WILL RESTORE EVERYTHING YOU LOST! | Dr. Larry Olison | Powerful Sermon"
      },
      {
        "source": "youtube",
        "vid": "Z6bEvqirJeA",
        "title": "Tevin Olison #2 | Official Fresh. Mixtape"
      },
      {
        "source": "youtube",
        "vid": "MhCqpn8PxJ8",
        "title": "GOD WANTS YOU HEALED — ACTIVATE YOUR FAITH TODAY! | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "iVPVihnT6EI",
        "title": "God’s Power Has Not Changed! Expect Miracles Today | Dr. Larry Olison"
      },
      {
        "source": "youtube",
        "vid": "5lcALkDQZQA",
        "title": "Speak Faith, Not Fear! Your Words Shape Your Future | Dr. Larry Olison Sermon"
      },
      {
        "source": "youtube",
        "vid": "OtN8N_XZJoQ",
        "title": "Dr. Larry Olison 2026 | God Has a Greater Plan for Your Victory – No Weapon Shall Prosper!"
      },
      {
        "source": "youtube",
        "vid": "WWaw03j4xYY",
        "title": "Tevin Olison is ELITE! Flyers guard puts on a show vs Manchester Giants @BritishBasketballLeague"
      },
      {
        "source": "youtube",
        "vid": "whljs5N_h5A",
        "title": "STOP SPEAKING DEFEAT! YOUR WORDS HAVE POWER | Dr. Larry Olison | Faith & Victory"
      },
      {
        "source": "youtube",
        "vid": "y_tC2RxvQEg",
        "title": "olison  20260407"
      }
    ],
    "dates": []
  },
  {
    "id": "aesoon_96",
    "name": "爱顺",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ae/aesoon_96/aesoon_96.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "YumBkdgTtOw",
        "title": "애순이  (aesoon_96) - 336"
      },
      {
        "source": "youtube",
        "vid": "Va_wJuydTJQ",
        "title": "애순이  (aesoon_96) - 340"
      },
      {
        "source": "youtube",
        "vid": "vqwq8OWYtA4",
        "title": "애순이  (aesoon_96) - 319"
      },
      {
        "source": "youtube",
        "vid": "-ttsOALA12g",
        "title": "애순이  (aesoon_96) - 337"
      },
      {
        "source": "youtube",
        "vid": "6ez2vMgYEp8",
        "title": "#aesoon_96 #afreecatv #섹시 댄스 #sexy dance #여성 생방송 #섹시한 #Korea #BJ"
      },
      {
        "source": "youtube",
        "vid": "BS4Z7f9q7DM",
        "title": "aesoon_96 (애순이) | Bikini Sexy BJ Dance | 2025-05-03 VOD"
      },
      {
        "source": "youtube",
        "vid": "FI7rpMiRNsc",
        "title": "#aesoon_96 #afreecatv #섹시 댄스 #sexy dance #여성 생방송 #섹시한 #Korea #BJ"
      },
      {
        "source": "youtube",
        "vid": "8XhalajYdMM",
        "title": "Korean BJ【aesoon_96】KBJ Dance - Sexy Dance collection 2023.08.11"
      },
      {
        "source": "youtube",
        "vid": "-oMoYap2BfI",
        "title": "KBJ aesoon_96 (애순이) |  Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "UdTkGpT9yXI",
        "title": "KBJ aesoon_96 (애순이) | Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "8_z8paPOsqk",
        "title": "Korean BJ【aesoon_96】KBJ Dance - Sexy Dance collection 2023.08.11"
      },
      {
        "source": "youtube",
        "vid": "P_FZEK83AMA",
        "title": "KBJ aesoon_96 (애순이) ~ Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "VGtS1nAfGF8",
        "title": "KBJ 애순이 (aesoon_96) Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "euhUvaf9Iko",
        "title": "Korean BJ【aesoon_96】KBJ Dance - Sexy Dance collection 2023.08.11"
      },
      {
        "source": "youtube",
        "vid": "LecGsVjP9mc",
        "title": "KBJ aesoon_96 (애순이) | Sexy Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "a8ixNwnluBA",
        "title": "Aesoon_96 Dance"
      },
      {
        "source": "youtube",
        "vid": "Y0VsPi2jKnk",
        "title": "애순이 (aesoon_96) 한국 여자 아름다운 춤😚"
      },
      {
        "source": "youtube",
        "vid": "j0VFZM6Bwyg",
        "title": "Aesoon_96 Dance , Beat Of My Drum 🥁"
      },
      {
        "source": "youtube",
        "vid": "UhUxHVbHaMI",
        "title": "Golaniyule0 & Aesoon_96 Dance Collection Part 1"
      },
      {
        "source": "youtube",
        "vid": "b374XoZC3ik",
        "title": "애순이  (aesoon_96) - 141"
      },
      {
        "source": "youtube",
        "vid": "osH2E3RRc4A",
        "title": "애순이  (aesoon_96) - 339"
      },
      {
        "source": "youtube",
        "vid": "Q-H2Hv0Bsx0",
        "title": "애순이  (aesoon_96) - 283"
      },
      {
        "source": "youtube",
        "vid": "nCBjCI9njZU",
        "title": "애순이  (aesoon_96) - 32"
      },
      {
        "source": "youtube",
        "vid": "Zs-Hmnh11EY",
        "title": "aesoon_96 2024/02/11"
      },
      {
        "source": "youtube",
        "vid": "PUMrx3niyd0",
        "title": "애순이  (aesoon_96) - 285"
      },
      {
        "source": "youtube",
        "vid": "iKwGDOA_QW0",
        "title": "aesoon_96 (애순이) | Pink - Eventually"
      },
      {
        "source": "youtube",
        "vid": "o4hkD8Kad38",
        "title": "aesoon_96 2024/02/12"
      },
      {
        "source": "youtube",
        "vid": "bLDlmmLPmrg",
        "title": "4K KBJ | aesoon_96 | Raider by DJ RR"
      },
      {
        "source": "youtube",
        "vid": "Hwsm2sirueQ",
        "title": "aesoon_96 2024/02/08"
      },
      {
        "source": "youtube",
        "vid": "ALwXiCDyPLU",
        "title": "aesoon_96 (애순이) | GHOST DATA - PROJEKT MELODY (feat. AL!CE)"
      },
      {
        "source": "youtube",
        "vid": "jvxVgrrdLTk",
        "title": "4K KBJ | aesoon_96 애순 | Raltobike RalRal & Juncoco | Loop"
      },
      {
        "source": "youtube",
        "vid": "TIElg96su9E",
        "title": "애순이  (aesoon_96) - 122"
      },
      {
        "source": "youtube",
        "vid": "-_OxFrpLuJY",
        "title": "애순이  (aesoon_96) - 232"
      },
      {
        "source": "youtube",
        "vid": "IuNn1z7NvgY",
        "title": "애순이  (aesoon_96) - 439"
      },
      {
        "source": "youtube",
        "vid": "XzJkk1UDTW0",
        "title": "애순이  (aesoon_96) - 116"
      },
      {
        "source": "youtube",
        "vid": "DgR5DNxYor0",
        "title": "애순이  (aesoon_96) - 269"
      },
      {
        "source": "youtube",
        "vid": "f45WhlGkz8M",
        "title": "애순이  (aesoon_96) - 227"
      },
      {
        "source": "youtube",
        "vid": "_PAoiXzqNuI",
        "title": "애순이  (aesoon_96) - 405"
      },
      {
        "source": "youtube",
        "vid": "csvHQIHE7x8",
        "title": "애순이  (aesoon_96) - 252"
      },
      {
        "source": "youtube",
        "vid": "GdNLxnRvPvI",
        "title": "애순이  (aesoon_96) - 284"
      },
      {
        "source": "youtube",
        "vid": "5Vl4A6LP_n8",
        "title": "애순이 aesoon_96 202425好纯"
      },
      {
        "source": "youtube",
        "vid": "_7c4YRlq0O4",
        "title": "애순이  (aesoon_96) - 430"
      },
      {
        "source": "youtube",
        "vid": "xZM6NuE9Ou0",
        "title": "애순이  (aesoon_96) - 356"
      },
      {
        "source": "youtube",
        "vid": "kH7RMDmoHNo",
        "title": "애순이  (aesoon_96) - 253"
      },
      {
        "source": "youtube",
        "vid": "WL3-2ePw-p4",
        "title": "애순이  (aesoon_96) - 483"
      },
      {
        "source": "youtube",
        "vid": "acqQNqcUm4Q",
        "title": "애순이  (aesoon_96) - 379"
      },
      {
        "source": "youtube",
        "vid": "8CnPVaA2dOA",
        "title": "애순이  (aesoon_96) - 447"
      },
      {
        "source": "youtube",
        "vid": "Dsp-PNJwwgc",
        "title": "애순이  (aesoon_96) - 256"
      },
      {
        "source": "youtube",
        "vid": "N2yY6gPzz2M",
        "title": "애순이  (aesoon_96) - 416"
      },
      {
        "source": "youtube",
        "vid": "_XdDrqWOjA8",
        "title": "애순이  (aesoon_96) - 299"
      },
      {
        "source": "youtube",
        "vid": "aAlvshK0kfs",
        "title": "애순이  (aesoon_96) - 264"
      },
      {
        "source": "youtube",
        "vid": "5lH8XMgTfCY",
        "title": "애순이  (aesoon_96) - 377"
      },
      {
        "source": "youtube",
        "vid": "vVvTL8lVgAc",
        "title": "애순이  (aesoon_96)"
      },
      {
        "source": "youtube",
        "vid": "sUMENt0LIFA",
        "title": "애순이  (aesoon_96) - 406"
      },
      {
        "source": "youtube",
        "vid": "HT2ZhENXlgw",
        "title": "애순이  (aesoon_96)"
      },
      {
        "source": "youtube",
        "vid": "OqKAW2Lxwxc",
        "title": "애순이  (aesoon_96)"
      },
      {
        "source": "youtube",
        "vid": "XS1efhIp5CI",
        "title": "Aesoon (aesoon_96)"
      },
      {
        "source": "youtube",
        "vid": "UOaXkQZ_WtE",
        "title": "애순이  (aesoon_96) - 324"
      },
      {
        "source": "youtube",
        "vid": "M0YTRIytZlk",
        "title": "애순이  (aesoon_96) - 467"
      },
      {
        "source": "youtube",
        "vid": "NgxXuu9uJqk",
        "title": "애순이  (aesoon_96) - 314"
      },
      {
        "source": "youtube",
        "vid": "UFrbMelLT20",
        "title": "애순이 Aesoon_96 170823 part1"
      },
      {
        "source": "youtube",
        "vid": "hGxoIseGtEQ",
        "title": "애순이  (aesoon_96)"
      },
      {
        "source": "youtube",
        "vid": "3vRH67sSjYY",
        "title": "애순이  (aesoon_96) - 332"
      },
      {
        "source": "youtube",
        "vid": "wXxmTipX2WA",
        "title": "애순이  (aesoon_96) - 321"
      },
      {
        "source": "youtube",
        "vid": "dq-u_ZR_yBc",
        "title": "애순이  (aesoon_96) - 131"
      },
      {
        "source": "youtube",
        "vid": "6Aqme794-MA",
        "title": "爱与不爱顺其自然（阿尼节奏版）"
      },
      {
        "source": "youtube",
        "vid": "aQSb8Mqmefk",
        "title": "KBJ-23121602 kbj23121602_aesoon_96_20230803 - Aesoon（1）"
      },
      {
        "source": "youtube",
        "vid": "4k2dJZfa6IQ",
        "title": "[4K KBJ] [ yunyeson3015 aesoon_96 ] [ 윤예손3015 애순_96 ][ HIGHER (feat. JUNG Ent.) JERIDE ]"
      },
      {
        "source": "youtube",
        "vid": "cTTipuhr4D8",
        "title": "[4K KBJ] [ yunyeson3015 aesoon_96 ] [ 윤예손3015 애순_96 ][ HIGHER (feat. JUNG Ent.) JERIDE ]"
      },
      {
        "source": "youtube",
        "vid": "SCRaZQ7xBrs",
        "title": "[4K KBJ][ yunyeson3015 aesoon_96 ] [ 윤예손3015 애순_96 ] [RaltobikeRalRal & Juncoco]"
      },
      {
        "source": "youtube",
        "vid": "ILBGcTC-vOc",
        "title": "[1080p KBJ] [ yunyeson3015 aesoon_96 ] [ 윤예손3015 애순_96 ][ HIGHER (feat. JUNG Ent.) JERIDE "
      },
      {
        "source": "youtube",
        "vid": "zxpE2S6jI-U",
        "title": "4K KBJ | yunyeson3015 윤예손3015 / Aesoon_96 애순_96 | Thicc by OZEO"
      },
      {
        "source": "youtube",
        "vid": "kzJZ7bxSJ7c",
        "title": "4K KBJ | aesoon_96 | Raider by DJ RR"
      },
      {
        "source": "youtube",
        "vid": "5Z-qJnZkEko",
        "title": "4K KBJ | aesoon_96 | Raider by DJ RR | Loop"
      },
      {
        "source": "youtube",
        "vid": "_wxG6PJiBbo",
        "title": "4K KBJ | aesoon_96 | Raider by DJ RR"
      }
    ],
    "dates": []
  },
  {
    "id": "askl12349",
    "name": "素恩2",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/as/askl12349/askl12349.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "lQBkQ2qOo2o",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "rVtwO1wD9UY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "vQZ2Fc35gS4",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "2DWGeAObrfg",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "fikKf9V39B0",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "Xo8Y-uKcKWA",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "oJv85RLoCIw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "NkciGe4RacM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "QSd7NdCgcBk",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "TPCwQMVp1aA",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "b4-3KCncatE",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ukKP4TCXSmM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "YWtSzbTEXzo",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "C4U4Ky19E8A",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "9H-tzHG0H6g",
        "title": "[Pandalive] Motorcycle ~ 소은 - askl12349 Bj Dance #3"
      },
      {
        "source": "youtube",
        "vid": "VmkJoNBTujY",
        "title": "Soeun askl12349 20251115 dance"
      },
      {
        "source": "youtube",
        "vid": "pIy2fHjt94I",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "S-8f3AyijmQ",
        "title": "소은 askl12349 20251127 dance"
      },
      {
        "source": "youtube",
        "vid": "aIiV0n4BD_Q",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "VxHTraGxKY8",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "NpbuBWv_hSs",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ynY5wtpG2Zs",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "I0GCHrXdNO0",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "MLH-rhlTZfw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "BEWogWjjA3A",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "RE5mN0EM2Ec",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "bqtX9q8BKr8",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "zf8mAcmGR_A",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "JKucHKo7fTE",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "WLW_t29nSGU",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "T5o4TtGr8aM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "dYy4va0g5hY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "W4Xe-qZI-4k",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "s8g4kJQAbWA",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "WfGJmSF9QfY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "pky-El3ZIMQ",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ePwJflh58Fw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 06152 cảnh01"
      },
      {
        "source": "youtube",
        "vid": "y3O2UicrJ2E",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 06152 cảnh02"
      },
      {
        "source": "youtube",
        "vid": "2YyvzoMMNZM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 06152 cảnh03"
      },
      {
        "source": "youtube",
        "vid": "wuK16AX9Jv8",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 06152 cảnh04"
      },
      {
        "source": "youtube",
        "vid": "Ah_h3Be6Uc8",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 06152 cảnh05"
      },
      {
        "source": "youtube",
        "vid": "zkbt4hHzFQY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "mVeeUYUX3Gw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "Jew4GUQFN14",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "gA8MnEDWclI",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "b1BkULOQJtM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "3BvufNp8gHk",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ZFi_lwegj34",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "o_PdAd9HveE",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "2rdNbDY6G-w",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "_Q1RYKPNuK0",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "vBMHKSvPyJc",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "9GfCUbwz5lw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ard_EzMpMY0",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "0vWEd3mIC7Y",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "iWmHCUR25P4",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "5TqAHhPhTjA",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "qDkL4dCAh6k",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 12 05 21 41 35 cảnh04"
      },
      {
        "source": "youtube",
        "vid": "lmy6nhnjAHE",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 12 05 21 41 35 cảnh03"
      },
      {
        "source": "youtube",
        "vid": "4w6abHZseio",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 12 05 21 41 35 cảnh05"
      },
      {
        "source": "youtube",
        "vid": "ghDRN0AZayY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영2026 12 05 21 41 35 cảnh02"
      },
      {
        "source": "youtube",
        "vid": "e--PePk6sMM",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 12 05 21 41 35 cảnh01"
      },
      {
        "source": "youtube",
        "vid": "DoFqnMx0MnU",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "esCqKh8cKZI",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "84yuodRqil4",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 11 29 12 10 24 cảnh03"
      },
      {
        "source": "youtube",
        "vid": "AQnTtzQsKSY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영 2026 11 29 12 10 24 cảnh03"
      },
      {
        "source": "youtube",
        "vid": "DY0Uu0rCvVg",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #11"
      },
      {
        "source": "youtube",
        "vid": "V0QYAE7crrE",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #10"
      },
      {
        "source": "youtube",
        "vid": "Tu9EE2b0rEg",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #9"
      },
      {
        "source": "youtube",
        "vid": "BVQRquRSMlI",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #8"
      },
      {
        "source": "youtube",
        "vid": "upFSUXFF-l4",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #7"
      },
      {
        "source": "youtube",
        "vid": "CYsunKaLfSA",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #6"
      },
      {
        "source": "youtube",
        "vid": "ubnv8PxBbiw",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #5"
      },
      {
        "source": "youtube",
        "vid": "6Mp2M8CiG0E",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #4"
      },
      {
        "source": "youtube",
        "vid": "9Rf5IJ4gfus",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #2"
      },
      {
        "source": "youtube",
        "vid": "PM_TavkkiTo",
        "title": "[Pandalive] Goddess Korean Dance 소은 - askl12349 Bj Dance #1"
      },
      {
        "source": "youtube",
        "vid": "IaihRyc2ybE",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "GZwwENCZpjU",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "E8HT2Wp6qJo",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "Yx93qDkdzgk",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "0ZW_W2gMqdU",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "ZnNuYzmNRjI",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "O4Dhv75Wt6A",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "tEACTauyRr8",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "_ZCplSXsHcw",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "W7bNnP7ThcU",
        "title": "소은 | askl12349 | KBJ"
      },
      {
        "source": "youtube",
        "vid": "6PrWnLwzbkc",
        "title": "소은 | askl12349 | KBJ"
      },
      {
        "source": "youtube",
        "vid": "BBguoY4YgHM",
        "title": "askl12349 20260107"
      },
      {
        "source": "youtube",
        "vid": "R6kiuHWqskA",
        "title": "【色狗嗅韓妞】KBJ｜askl12349 魅力全開精選舞台穿搭！溢出感太犯規！近距離捕捉心跳加速的精彩瞬間！ #SOOPTV #KBJ #sooplive #B"
      },
      {
        "source": "youtube",
        "vid": "gpVvX-ZBPpU",
        "title": "【色狗嗅韓妞】KBJ｜askl12349 소은｜眼鏡娘戰袍「極限下拉」重力壓迫，4K 溢出感視覺盛宴"
      },
      {
        "source": "youtube",
        "vid": "cPOYFTqctqc",
        "title": "BJ 소은（askl12349）🥛"
      },
      {
        "source": "youtube",
        "vid": "8sVRhS_zvWA",
        "title": "【色狗嗅韓妞】KBJ｜askl12349 深色系高張力舞蹈剪裁！誠意滿滿！舞蹈節奏與畫面張力同步飆破極限！ #SOOPTV #KBJ #sooplive #BJ"
      },
      {
        "source": "youtube",
        "vid": "M0wBPl3XMw4",
        "title": "askl12349 20260114"
      },
      {
        "source": "youtube",
        "vid": "KY1sVECNHPA",
        "title": "BJ 소은（askl12349） 🩷"
      }
    ],
    "dates": []
  },
  {
    "id": "soyoda111",
    "name": "张满玉",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/so/soyoda111/soyoda111.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "OeoMMEAS51g",
        "title": "bj soyoda111"
      }
    ],
    "dates": []
  },
  {
    "id": "hani0924",
    "name": "哈尼",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ha/hani0924/hani0924.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "jvr66TOwGZE",
        "title": "哈妮하니 hani0924 2024 08/06 衣服好緊繃啦!! 🤢🤢這是免費能看得嗎❓❓ @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "mBOXyFzcdiU",
        "title": "#hani0924 on #Twitch | )("
      },
      {
        "source": "youtube",
        "vid": "puPJdyPNyHk",
        "title": "#hani0924 on #Twitch | 哈妮-02搖"
      },
      {
        "source": "youtube",
        "vid": "chWtFcr3PMU",
        "title": "哈妮하니 hani0924 _ 2025/05/11 _ SHAUN (숀) - 터미널 Terminal"
      },
      {
        "source": "youtube",
        "vid": "6v6UuSlSm0k",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞 ❤️❤️ 跳舞2   @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "MCG1SBVdbVE",
        "title": "哈尼（hani0924）真空摩托摇"
      },
      {
        "source": "youtube",
        "vid": "RnpetBNQxZA",
        "title": "哈妮하니 hani0924 2024 05/18 520 ❤️❤️ OL助理幫妳舒緩疲勞   🥰🥰 @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "xTEYX_0RbcY",
        "title": "哈妮하니 hani0924 _ 2025/05/11 _ 大塚 愛 - さくらんぼ"
      },
      {
        "source": "youtube",
        "vid": "LhypQC3BDms",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞 ❤️❤️ 跳舞6    @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "fV9D7OHDBzA",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞5 ❤️❤️   @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "VNF2xsygINk",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞 ❤️❤️  @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "b8rA_hsTewk",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞 3❤️❤️   @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "VpCcppAuE40",
        "title": "哈妮하니 hani0924 2024 06/24 變漂亮 美美地回歸跳舞4 ❤️❤️   @哈妮하니"
      },
      {
        "source": "youtube",
        "vid": "DaDWtEEuY7s",
        "title": "绝美！世界文化遗产哈尼梯田——雕琢千年的大地艺术 | CCTV「中华民族」20210728"
      },
      {
        "source": "youtube",
        "vid": "1WE5xkD5lCc",
        "title": "能被联合国关注的哈尼族梯田究竟有多美？看过的人无不为它的美折服《中国微名片——世界遗产》 EP7 第一季（4K）【CCTV纪录】"
      },
      {
        "source": "youtube",
        "vid": "WTqdztZ3JZI",
        "title": "云南哈尼族深藏北京胡同中的云南哈尼族美食位于方家胡同艺术区这家云南哈尼族餐厅有很多别处吃不到的独特美味！美食探店美食vlg外国人在中国"
      },
      {
        "source": "youtube",
        "vid": "V_BEB_Q7UO0",
        "title": "元陽梯田︱哈尼古村落︱阿者科︱雲南自駕20天day5 ︱"
      },
      {
        "source": "youtube",
        "vid": "xoORdTm_-JQ",
        "title": "他们就是真正的大地艺术家！哈尼人用1300年雕刻了大地和时光 《中国微名片——世界遗产》（第一季）【CCTV纪录】"
      },
      {
        "source": "youtube",
        "vid": "qephzLxpzm4",
        "title": "吴谨言 和乡亲们一起跳哈尼族舞蹈"
      },
      {
        "source": "youtube",
        "vid": "heFTBw6XZNg",
        "title": "《中国风景名片》01 哈尼梯田 大地艺术的奇迹 人与自然的史诗——梯田【CCTV纪录】"
      },
      {
        "source": "youtube",
        "vid": "nL9chcaJ6m0",
        "title": "走进漫画里是什么体验？世界遗产元阳梯田，哈尼族1300年打造惊人世界奇迹！"
      },
      {
        "source": "youtube",
        "vid": "J4MV-GSlBQM",
        "title": "云南普洱人当了哈尼族女婿说家乡的变化！北京人与当地老哥聊家常"
      },
      {
        "source": "youtube",
        "vid": "9eqyoIS2ZMc",
        "title": "哈尼族舞蹈《屐响山谷》"
      },
      {
        "source": "youtube",
        "vid": "zqJPOmdGvPg",
        "title": "(字幕) 0802-03 哈尼雅遭暗殺美國堅稱不知情! 針對《北京宣言》? / 北京調停中東、惹到了誰? / \"永康新世界\"週五1300-1400 自製節目需您贊助!"
      },
      {
        "source": "youtube",
        "vid": "LIW2U7LnXlY",
        "title": "《妻子的浪漫旅行4》哈尼族传统迎宾“撞屁股”舞？妻子团开心得合不拢嘴 VIVA LA ROMANCE 4【芒果TV心动频道】"
      },
      {
        "source": "youtube",
        "vid": "PgiwhvCzTss",
        "title": "🌈雲南元陽哈尼七彩梯田最佳日出-多依樹梯田日出 #香港#旅行#旅遊#旅行團#中國#雲南#哈尼#元陽#元陽梯田#多依樹#多依樹梯田#日出#老虎嘴#齊齊玩#想旅遊#360#新華#永安#美食#美味#EGL"
      },
      {
        "source": "youtube",
        "vid": "nMWuDRdWPoo",
        "title": "🌈元陽哈尼七彩梯田（世界文化遺產）最佳日落地-壩達梯田🌄必遊景點-🐯老虎嘴 #香港#旅行#旅遊團#雲南#哈尼#梯田#元陽#元陽梯田#日落#壩達梯田#老虎嘴#美景#中國旅遊#齊齊玩#想旅遊#新華#360"
      },
      {
        "source": "youtube",
        "vid": "RdBCh3yOvHw",
        "title": "哈尼哈尼"
      },
      {
        "source": "youtube",
        "vid": "WwDQdJoPt10",
        "title": "哈尼族人爱唱歌吗？卖菜的小哥即兴表演一首民族歌曲！北京人爱听"
      },
      {
        "source": "youtube",
        "vid": "aF8w4QQfqWk",
        "title": "哈尼"
      },
      {
        "source": "youtube",
        "vid": "U5AoMjoBSSg",
        "title": "我的哈尼"
      },
      {
        "source": "youtube",
        "vid": "azdfCbDwL9E",
        "title": "哈尼族舞蹈  送年会."
      },
      {
        "source": "youtube",
        "vid": "8z1Tr-ew5QA",
        "title": "北鼻哈尼"
      },
      {
        "source": "youtube",
        "vid": "XwwPoj2GXUA",
        "title": "老街省哈尼族青年回归家乡  投身于旅游创业"
      },
      {
        "source": "youtube",
        "vid": "HhBaG9deeOk",
        "title": "[東城區] 哈尼個舊 (美食)"
      },
      {
        "source": "youtube",
        "vid": "btLajA2upwM",
        "title": "小粉红气炸：中国这脸被打的太疼了！哈马斯最高领袖进天堂｜巴黎奥运中国游泳队爆第三宗禁药丑闻，委屈吗？｜哈尼亚｜北京宣言｜巴黎奥运｜中国游泳｜汤慕涵"
      },
      {
        "source": "youtube",
        "vid": "D5rxneuzqdE",
        "title": "哈尼"
      },
      {
        "source": "youtube",
        "vid": "OkW39GTXNeY",
        "title": "20200119 Montreal 舞蹈-哈尼阿美"
      },
      {
        "source": "youtube",
        "vid": "BBZ8FIxbQr0",
        "title": "2020年10月，绿春哈尼族在重庆大学的表演2"
      },
      {
        "source": "youtube",
        "vid": "8rmxbM3wzrU",
        "title": "傣族哈尼族的房屋建筑有特色吗？戚导讲给北京人听这可是古人智慧"
      },
      {
        "source": "youtube",
        "vid": "KClSAyZVnYo",
        "title": "預告｜哈尼亞遇刺引燃中東危局｜哈馬斯領導人哈尼亞遇刺 中東危局一觸即發？｜哈尼亞離世如何影響巴以和談？｜巴勒斯坦距離和平遙遙無期？｜今日看世界 20240809"
      }
    ],
    "dates": []
  },
  {
    "id": "uheeeee",
    "name": "宥熙",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/uh/uheeeee/uheeeee.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "YilvS4UstPU",
        "title": "uheeeee--Dance cover by Korean BJ 260925"
      },
      {
        "source": "youtube",
        "vid": "sWlJIL5dD8I",
        "title": "Black Lace & Neon Dreams | 4K Dance | uheeeee"
      },
      {
        "source": "youtube",
        "vid": "RjRETqKz0Zc",
        "title": "KBJ Korean BJ #panda #uheeeee 2026.05.07"
      },
      {
        "source": "youtube",
        "vid": "Bc8GRl1yPM8",
        "title": "KBJ Korean BJ #panda #uheeeee 2026.05.03"
      },
      {
        "source": "youtube",
        "vid": "Wy05NpL3hvI",
        "title": "【色狗嗅韓妞】uheeeee｜短版上衣極限捲邊！水蛇腰與超低腰牛仔褲的致命誘惑 #pandalive  #uheeeee #sooplive #BJ #soop"
      },
      {
        "source": "youtube",
        "vid": "dWG05iZibUk",
        "title": "【色狗嗅韓妞】KBJ｜uheeeee 全純白平口抹胸布料極限緊繃！外套半脫香肩全露、極短裙熱舞險走光懸念解禁！ #SOOPTV #KBJ #sooplive #"
      },
      {
        "source": "youtube",
        "vid": "VVuoEubkE-0",
        "title": "KoeraBJ pandalive uheeeee  라온 드디어"
      },
      {
        "source": "youtube",
        "vid": "7vIq98cSnZA",
        "title": "熊猫tv 宥熙uheeeee 汗颜 直播切片"
      },
      {
        "source": "youtube",
        "vid": "oVEiaRaSF2c",
        "title": "熊猫tv 宥熙uheeeee 墨超舞蹈 直播切片"
      },
      {
        "source": "youtube",
        "vid": "J7tnT9HcS2s",
        "title": "Uheeeeeee"
      },
      {
        "source": "youtube",
        "vid": "RMZxB9sQKDI",
        "title": "【色狗嗅韓妞】KBJ｜uheeeee 灰色掛脖小背心大秀極致螞蟻腰！性感馬甲線誠意滿滿熱舞精華！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "91GYLmix3tk",
        "title": "【色狗嗅韓妞】KBJ｜uheeeee 米白色一字領鏤空裙！大玩單肩滑落懸念展現肉感重力壓迫！"
      }
    ],
    "dates": []
  },
  {
    "id": "wk3220",
    "name": "智贤",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/wk/wk3220/wk3220.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "6Kmokoy_UhA",
        "title": "KBJ AfreecaTV 지현잉 wk3220 sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Hpnt6N2Oygk",
        "title": "Korean BJ wk3220 지현잉 sexy dance 5"
      },
      {
        "source": "youtube",
        "vid": "14jwKpehknA",
        "title": "Korean BJ wk3220 지현잉 sexy dance 6"
      },
      {
        "source": "youtube",
        "vid": "LzF3iYeYxgY",
        "title": "BJ지현잉 智贤 wk3220 - 신나는 토끼 댄스 타임! (Exciting Bunny Dance Time!)"
      },
      {
        "source": "youtube",
        "vid": "HiR7R_qZJeE",
        "title": "지현잉 (wk3220) SOOP Stream 💥 \"Kokain\" Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "bDEjyKIIi6E",
        "title": "Korean Dance wk3220 Compilation "
      },
      {
        "source": "youtube",
        "vid": "ms4YAO3ve7s",
        "title": "Korean Dance wk3220 Kokain2021 Archive"
      },
      {
        "source": "youtube",
        "vid": "563-m-ZoU0g",
        "title": "beautiful KBJ wk3220 (지현잉) - dance highlights"
      },
      {
        "source": "youtube",
        "vid": "7TpSYkOggMU",
        "title": "BJ지현잉 智贤 wk3220 - Raider #afreecatv korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "tWgFRPnyKa0",
        "title": "KBJ wk3220 Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "TgZZwjU5rlk",
        "title": "Korean SOOP Highlights 💃 지현잉 (wk3220) Performs 'Kokain' Dance"
      },
      {
        "source": "youtube",
        "vid": "wfP-LKlRypc",
        "title": "AfreecaTV  Highlight Dance by 지현잉 (wk3220) | 야시시(Yasisi)"
      },
      {
        "source": "youtube",
        "vid": "FAzFg0-lbL0",
        "title": "Korean Dance Highlights 지현잉 (wk3220) - Kokain - さくらんぼ 🌸 Cover"
      },
      {
        "source": "youtube",
        "vid": "NmXf5EDE3ME",
        "title": "Kokain Cover - Dance stream Highlights 지현잉 (wk3220) -"
      },
      {
        "source": "youtube",
        "vid": "tcTRtAbcmjs",
        "title": "wk3220 2026-11-26 [판타지유_과장]용병데이 출근길 _ SOOP VODSOOP VOD  #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "aSsK9D_99SQ",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (16) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "jqq6_ZPGCao",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (8) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "c4Vwrw_rX4U",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (11)  #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "mfJlgYdyYyA",
        "title": "[4K ENHANCED] BJ지현잉 智贤 wk3220 #afreecatv korean bj dance #jihyuning #wk3220 #babbyang #gmlw0202"
      },
      {
        "source": "youtube",
        "vid": "YcMEWCQ4VeU",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (10) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "AxQGLmsJ6cQ",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (9) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "KmXof_vT1zM",
        "title": "wk3220 afreecatv 2026-12-07 14 SOOP VOD  #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "Oi7PTI7t-n8",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (7) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "i70qYgpZz-8",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (17) #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "1IsYcnIiC-k",
        "title": "wk3220 afreecatv SOOP VOD  #afreecatv #sooplive #wk3220 #dance"
      },
      {
        "source": "youtube",
        "vid": "JVoo5yDPCS4",
        "title": "AfreecaTV Stream 지현잉 (wk3220) - Do It ✨Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "IMsQVyDMajY",
        "title": "Korean SOOP Highlights 💃 지현잉 (wk3220) - \"야시시 (Yasisi)\" white dress🔥"
      },
      {
        "source": "youtube",
        "vid": "xR6_FGQQ_CE",
        "title": "wk3220 2026 04 20"
      },
      {
        "source": "youtube",
        "vid": "wEZii2Xa3BM",
        "title": "#afreecatv #巨乳 #高级福利 #舞蹈 #女主播 #智贤 #wk3220"
      },
      {
        "source": "youtube",
        "vid": "k2txopX5yNQ",
        "title": "wk3220 20251217"
      },
      {
        "source": "youtube",
        "vid": "AQaEHSPPVwI",
        "title": "wk3220 afreecatv SOOP VOD 1080p 2026-09-22 (12) #afreecatv #sooplive #wk3220 #da"
      },
      {
        "source": "youtube",
        "vid": "NXbE8YFDrcg",
        "title": "BJ 지현잉 wk3220   Yasisi야시시 4K ENHANCED"
      },
      {
        "source": "youtube",
        "vid": "wbK0gDWgIS0",
        "title": "wk3220 2026 04 25"
      },
      {
        "source": "youtube",
        "vid": "w7PuCtbEpCg",
        "title": "wk3220 20230319"
      },
      {
        "source": "youtube",
        "vid": "1ifPoS6Z7KE",
        "title": "afreecatv wk3220 2026-06-11 07-29-01 #shorts 0012"
      },
      {
        "source": "youtube",
        "vid": "QKWFltKB_l4",
        "title": "beautiful KBJ wk3220 (지현잉) - MILK(우유) reaction"
      },
      {
        "source": "youtube",
        "vid": "cPQERvzg93s",
        "title": "beautiful KBJ wk3220 - highlights"
      },
      {
        "source": "youtube",
        "vid": "pCK_9HY24Os",
        "title": "AfreecaTV Stream 지현잉 (wk3220) - Kokain"
      },
      {
        "source": "youtube",
        "vid": "2SU5ecLvlpw",
        "title": "#afreecatv #韩国女主播 #韩国BJ #智贤 #巨乳 #抖奶 又软又弹 #zexgem"
      },
      {
        "source": "youtube",
        "vid": "O-fkhDsyV-g",
        "title": "智贤 wk3220 20230907 02 0002"
      },
      {
        "source": "youtube",
        "vid": "_qWMG2_ixzM",
        "title": "KBJ 지현잉 SOOP wk3220"
      },
      {
        "source": "youtube",
        "vid": "OJx1RXHyNso",
        "title": "wk3220 20230402"
      },
      {
        "source": "youtube",
        "vid": "JKsvDHOPZso",
        "title": "AfreecaTV Highlights 지현잉 (wk3220) - さくらんぼ (Sakuranbo) 🌸"
      },
      {
        "source": "youtube",
        "vid": "3TkeXT6QKfo",
        "title": "wk3220 20250623"
      },
      {
        "source": "youtube",
        "vid": "ACBHj1logf4",
        "title": "wk3220 20250806"
      },
      {
        "source": "youtube",
        "vid": "mWXY8An86lw",
        "title": "KBJ 지현잉 SOOP wk3220 afreecatv"
      },
      {
        "source": "youtube",
        "vid": "bnucinXY5ZM",
        "title": "wk3220"
      },
      {
        "source": "youtube",
        "vid": "5fO4kRvnhzM",
        "title": "wk3220"
      },
      {
        "source": "youtube",
        "vid": "2DYFNPqSa60",
        "title": "[4K ENHANCED] Korean bj #afreecatv #kbj #babbyang #tsh04003 #wk3220"
      },
      {
        "source": "youtube",
        "vid": "szckwbN_F8E",
        "title": "KBJ | BJ 백나현 wk3220 | Ep.98"
      },
      {
        "source": "youtube",
        "vid": "iieKRcNI3z0",
        "title": "KBJ | BJ 백나현 wk3220 | Ep.99"
      },
      {
        "source": "youtube",
        "vid": "wNseh_-DeMU",
        "title": "✖️R1超巨乳✖️ #大奶牛 #智贤 #지현잉  #wk3220 m05302024"
      },
      {
        "source": "youtube",
        "vid": "pFMSdnaC5nI",
        "title": "afreecatv wk3220_2026-06-03 09-36-03"
      },
      {
        "source": "youtube",
        "vid": "WyQhvAEZU9I",
        "title": "wk3220 20230510"
      },
      {
        "source": "youtube",
        "vid": "fYHJ7pX-OoU",
        "title": "#afreecatv #巨乳 #高级福利 #舞蹈 #女主播 #智贤 #wk3220"
      },
      {
        "source": "youtube",
        "vid": "jfJ1QZ93k9Q",
        "title": "KBJ | BJ 백나현 wk3220 | Ep.100"
      },
      {
        "source": "youtube",
        "vid": "fmO1_O7xs4M",
        "title": "wk3220 afreecatv SOOP VOD 0007 2026-09-22 1080p"
      },
      {
        "source": "youtube",
        "vid": "ppXRwu_33zc",
        "title": "AfreecaTV Highlights 지현잉 (wk3220) - 토끼 🐰 Cover"
      },
      {
        "source": "youtube",
        "vid": "Fn6gUtH9_so",
        "title": "wk3220 20240630"
      },
      {
        "source": "youtube",
        "vid": "A76klVzWg-Y",
        "title": "【色狗嗅韓妞】KBJ｜心跳暴擊！wk3220 極致貼合曲線運動風剪裁熱舞，極限張力爆發！鏡頭鎖定最精華的高光瞬間！ #SOOPTV #KBJ #sooplive #BJ #soop"
      }
    ],
    "dates": []
  },
  {
    "id": "seoi1016",
    "name": "郑书伊",
    "platform": "SOOP",
    "archives": 0,
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/se/seoi1016/seoi1016.jpg",
    "clips": [
      {
        "source": "youtube",
        "vid": "DjFZ4_22hUQ",
        "title": "정서이_    Twitch  seoi1016 #dance #korean mini #bikini   2026 10 16"
      },
      {
        "source": "youtube",
        "vid": "xjDLrvIEk34",
        "title": "👙(정서이 Seoi1016) 白晝之美 #twitch #dance #korean #bikini #韓國"
      },
      {
        "source": "youtube",
        "vid": "BJjw6NDrLOQ",
        "title": "정서이 Seoi1016 👩‍⚕️這位護士可以治好所有的病 #護士 #danceclips #koreanbj #bikini #nurse 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "T_hd1YuLKX8",
        "title": "👙(정서이 Seoi1016) 黑夜之媚（扭臀福利） #twitch #dance #korean #bikini #韓國"
      },
      {
        "source": "youtube",
        "vid": "Wd7fXERuu5k",
        "title": "정서이_  seoi1016 bikini stream"
      },
      {
        "source": "youtube",
        "vid": "GqaHg67MeqQ",
        "title": "정서이_ seoi1016 sexy bear part 2"
      },
      {
        "source": "youtube",
        "vid": "91U8pF2JCJs",
        "title": "Jeong Seoi seoi1016 Late-night black strapless top with shorts #danceclips #koreanbj #hotdance 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "Sh5JmNv8gHQ",
        "title": "Jeong Seo-eul seoi1016 Sweet or not? (Lyrics #danceclips #koreanbj #hotdance 🇰🇷)"
      },
      {
        "source": "youtube",
        "vid": "s3yx3eN6B5I",
        "title": "Jung Seo-i seoi1016 Angel Dance #danceclips #koreanbj #hotdance 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "y3PZcDQaBAg",
        "title": "정서이 seoi1016  後面的想像空間很大 #danceclips #koreanbj #乳牛裝 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "0YLamsHeVIE",
        "title": "정서이_ seoi1016 dance"
      },
      {
        "source": "youtube",
        "vid": "CHSvu9Q5lLI",
        "title": "정서이 seoi1016 一個好扭😵‍💫 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "_QXGloZqQPg",
        "title": "twitch tv seoi1016 DANCE reaction - The Death of EDM"
      },
      {
        "source": "youtube",
        "vid": "uU9lY4S4GbA",
        "title": "twitch tv seoi1016 DANCE reaction - Superstar, 몸(Body)"
      },
      {
        "source": "youtube",
        "vid": "3TRM4TvZ1Ao",
        "title": "twitch tv seoi1016 DANCE reaction - Kokain 2021"
      },
      {
        "source": "youtube",
        "vid": "GlA3nVUePuY",
        "title": "정서이 seoi1016   EDM TIME #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "Hc5IWHz7yMc",
        "title": "정서이 seoi1016 一覽無遺 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "N44ganIr2rM",
        "title": "정서이 seoi1016  一步步上癮💭#danceclips #koreanbj #泳裝台 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "r-8juQOKMKI",
        "title": "정서이 seoi1016 ✨膠衣登場✨ #danceclips #koreanbj #膠衣 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "D-vSREfnk7w",
        "title": "정서이 seoi1016 視角🔺#danceclips #koreanbj #泳裝台 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "AS22PQcNCIo",
        "title": "정서이 seoi1016  還有餘震 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "D60PiYU0Nq0",
        "title": "정서이 seoi1016  臀控的若隱若現福利 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "vPkX0R2ATfE",
        "title": "정서이 seoi1016 天使之音  #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "eWorb2-snyI",
        "title": "정서이 seoi1016 薄紗屁溝透視 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "uzzEVAHIFgM",
        "title": "정서이 seoi1016 某段視角很像 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "xi1QFbG_Zp4",
        "title": "정서이 seoi1016 天使姐姐降臨👼 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "Q1IppjxQLJY",
        "title": "정서이 seoi1016  乳牛裝 #danceclips #koreanbj #乳牛裝 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "nftn16he14Q",
        "title": "정서이 seoi1016 大集合  #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "5B0ghIriRLk",
        "title": "정서이 seoi1016 😮三點式👙 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "1dnmO3HJ1x4",
        "title": "정서이 seoi1016 🔞看了就停不下來喔😮#danceclips #koreanbj #膠衣 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "BFQcU_JdUkg",
        "title": "정서이 seoi1016  太濕了 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "WeDXYjDGWnc",
        "title": "정서이 seoi1016 經久不衰的L S D#danceclips #koreanbj #泳裝台 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "bE3sweRpp1A",
        "title": "정서이 seoi1016 我想當那罐🥛#danceclips #koreanbj #膠衣 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "LQj_u3wInPI",
        "title": "Illusion - aespa | dance by seoi1016"
      },
      {
        "source": "youtube",
        "vid": "GoJh9By3U6U",
        "title": "정서이 seoi1016  1 2後，就開始   #danceclips #koreanbj #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "gWUb7PpS_3A",
        "title": "LOVE ATTACK - RESCENE | dance by seoi1016"
      },
      {
        "source": "youtube",
        "vid": "SQqeUevI73A",
        "title": "Signal - TWICE | dance by seoi1016"
      },
      {
        "source": "youtube",
        "vid": "QBE5C1ye32M",
        "title": "U You - Apink | dance by seoi1016"
      },
      {
        "source": "youtube",
        "vid": "yHpolCbrdUo",
        "title": "정서이 seoi1016 遙一下#danceclips #koreanbj #泳裝台 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "GLI1XtYmFwc",
        "title": "〔跳舞〕韓國美女主播K-POP dance, E.P41(ig:seoi1016)"
      },
      {
        "source": "youtube",
        "vid": "EBqbMQ1ilMI",
        "title": "정서이 seoi1016 生日完畢 #danceclips #koreanbj  #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "DJ5y7N8c6AA",
        "title": "seoi1016 Twerk"
      },
      {
        "source": "youtube",
        "vid": "h86yeX4ljYY",
        "title": "Twitch 정서이 seoi1016 Twerking 7"
      },
      {
        "source": "youtube",
        "vid": "j8G8iKtGypA",
        "title": "seoi1016 Stream"
      },
      {
        "source": "youtube",
        "vid": "IrpEgC62L2Y",
        "title": "seoi1016 Stream "
      },
      {
        "source": "youtube",
        "vid": "W14K9iMpydI",
        "title": "정서이    Twitch seoi1016  2026 10 06"
      },
      {
        "source": "youtube",
        "vid": "2P0lh9cBxF8",
        "title": "정서이_ seoi1016 Dacne   (2026/7/28) #2"
      },
      {
        "source": "youtube",
        "vid": "kNBkmGNqIec",
        "title": "BJ 정서이 seoi1016 여캠 highlight #zexgem"
      },
      {
        "source": "youtube",
        "vid": "wsC41wBP7EM",
        "title": "정서이  seoi1016 Dacne   (2026729)"
      },
      {
        "source": "youtube",
        "vid": "wJc3rcPAjVw",
        "title": "2025 12 28 23 39 45 seoi1016睡大覺"
      },
      {
        "source": "youtube",
        "vid": "m3XJzBXaycI",
        "title": "seoi1016 Stream"
      },
      {
        "source": "youtube",
        "vid": "6fp8jOF3yK4",
        "title": "정서이  seoi1016 Dacne   (2026/08/06)"
      },
      {
        "source": "youtube",
        "vid": "mfD5ZHD-1s0",
        "title": "seoi1016 Stream"
      },
      {
        "source": "youtube",
        "vid": "jUSNLGdytkg",
        "title": "seoi1016 Dancing on stream"
      },
      {
        "source": "youtube",
        "vid": "nyifGjegcrk",
        "title": "seoi1016 Stream"
      },
      {
        "source": "youtube",
        "vid": "1aTy3nxCMJQ",
        "title": "정서이  seoi1016 Dacne   (2026/7/31)"
      },
      {
        "source": "youtube",
        "vid": "aJCBF3FdGN8",
        "title": "정서이 _ seoi1016 Short Dancing Vod 1 T-shirt"
      },
      {
        "source": "youtube",
        "vid": "UufniOmGn_U",
        "title": "【seoi1016】011126 舞蹈合輯"
      },
      {
        "source": "youtube",
        "vid": "jyhxMb8eoss",
        "title": "Twitch 정서이 seoi1016 1"
      },
      {
        "source": "youtube",
        "vid": "8fxZ9hYbK4o",
        "title": "Twitch 정서이 seoi1016 Twerking 6"
      },
      {
        "source": "youtube",
        "vid": "gwdDGrAP5dM",
        "title": "Twitch 정서이 seoi1016 5"
      },
      {
        "source": "youtube",
        "vid": "jvqe0hhxzK8",
        "title": "Twitch 정서이 seoi1016 4"
      },
      {
        "source": "youtube",
        "vid": "1mJEO1LUJzw",
        "title": "Twitch 정서이 seoi1016 3"
      },
      {
        "source": "youtube",
        "vid": "JHx7Ddq6s50",
        "title": "Twitch 정서이 seoi1016 2"
      }
    ],
    "dates": []
  },
  {
    "id": "sksmsdop2",
    "name": "sksmsdop2",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/sk/sksmsdop2/sksmsdop2.jpg"
  },
  {
    "id": "yunseol00",
    "name": "yunseol00",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/yu/yunseol00/yunseol00.jpg"
  },
  {
    "id": "znvely00",
    "name": "한예주",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "NvVpHd9-_GQ",
        "title": "【2K60】znvely00   KBJ Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "pYAXWHxB5dY",
        "title": "panda znvely00  20260406"
      },
      {
        "source": "youtube",
        "vid": "nzSDqNmCjdc",
        "title": "BJ 한예주(znvely00)"
      },
      {
        "source": "youtube",
        "vid": "EP4B4qk0U3k",
        "title": "KBJ Korean BJ #panda #znvely00 2026.05.12"
      },
      {
        "source": "youtube",
        "vid": "1hVGm3XIqr0",
        "title": "韩国主播 znvely00 2026 03 28 4"
      },
      {
        "source": "youtube",
        "vid": "-ZYK_tsVHiI",
        "title": "【KBJ】 znvely00  한예주ෆ  20250418  BGM：Terminal Rangers (Original Mix)  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "T1MrUN2x_1I",
        "title": "panda znvely00 20260505  part1"
      },
      {
        "source": "youtube",
        "vid": "grYvSkyUNL0",
        "title": "panda znvely00  20260505 part3"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/zn/znvely00/znvely00.jpg"
  },
  {
    "id": "qwerv486v",
    "name": "qwerv486v",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/qw/qwerv486v/qwerv486v.jpg"
  },
  {
    "id": "shappyhappys",
    "name": "shappyhappys",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/sh/shappyhappys/shappyhappys.jpg"
  },
  {
    "id": "o111na",
    "name": "o111na",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "RoVUp0su9bs",
        "title": "Korean bj o111na dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "C_FI_i9suaI",
        "title": "o111na 8/28 #kbj #dance"
      },
      {
        "source": "youtube",
        "vid": "cY_bM8Oc2vo",
        "title": "KBJ Dance Selection o111na Mix #01 | Puppet"
      },
      {
        "source": "youtube",
        "vid": "nRI1Ciok5Fs",
        "title": "o111na NO.680 #dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "wVOx8PfvCAY",
        "title": "o111na NO.853 #dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "htKYRue5bto",
        "title": "o111na NO.767 #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "S-QEeKRHYAo",
        "title": "o111na NO.827#dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "1tydn5om7X8",
        "title": "8.1 o111na #dance"
      },
      {
        "source": "youtube",
        "vid": "KOfcfwEY7Ck",
        "title": "o111na 26.07.11 #dance #BJ"
      },
      {
        "source": "youtube",
        "vid": "YTQvloMr1A8",
        "title": "o111na NO.905 #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "govMPI0c-hA",
        "title": "o111na NO.867 #dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "xKQ0QjceRis",
        "title": "o111na NO.811#dance #舞蹈 #kbj"
      },
      {
        "source": "youtube",
        "vid": "MNPLkj4hBRk",
        "title": "o111na NO.787#dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "X2qKH6DBAEU",
        "title": "o111na NO.696 #dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "Sur_DN1Sp5o",
        "title": "o111na NO.655 #dance #kbj"
      },
      {
        "source": "youtube",
        "vid": "mtyvzGF5gVc",
        "title": "KBJ o111na NO.629 #dance #舞蹈"
      },
      {
        "source": "youtube",
        "vid": "AyihVtxSlcM",
        "title": "kbj o111na NO.617 #dance #舞蹈"
      },
      {
        "source": "odysee",
        "vid": "o111na/c629d18a822683d923a55e29f7bd17528f8c1314",
        "title": "o111na"
      },
      {
        "source": "odysee",
        "vid": "kbj25091177_o111na_20250608-–-sexbjcam/b5f8ca5dd80cffa32ccb402289bb1655087ba324",
        "title": "kbj25091177_o111na_20250608 – sexbjcam"
      },
      {
        "source": "odysee",
        "vid": "kbj26022830_o111na_20251218-–-sexbjcam/6a3195e52790a3cd1b53090b97c553888f7ab909",
        "title": "kbj26022830_o111na_20251218 – sexbjcam"
      },
      {
        "source": "odysee",
        "vid": "BJ-o111na---RalRal,-Raltobike-ONAsv8_1920x1080/bd8a96412190808d88dcb46081d206fd8dbca8d7",
        "title": "BJ o111na   RalRal, Raltobike ONAsv8_1920x1080"
      },
      {
        "source": "youtube",
        "vid": "YlX19NY2U4M",
        "title": "【色狗嗅韓妞】KBJ｜o111na 萌系兔耳帽搭配「超深V繞頸水著」！誠意滿滿雙峰驚人溢出感挑戰！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "1Xli-EfiNt4",
        "title": "【色狗嗅韓妞】KBJ｜o111na 深色系高張力舞蹈剪裁！布料極限挑戰！鏡頭張力全面拉滿差點失控！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "OTdpaxhv37M",
        "title": "o111na NO.592 #kbj #bj #主播"
      },
      {
        "source": "youtube",
        "vid": "FeCpL1XfRMw",
        "title": "【色狗嗅韓妞】KBJ｜o111na 罩衫大開炸出白色比基尼！極高衩丁字小褲肉感暴走，防禦力歸零差點失控走光！ #SOOPTV #KBJ #sooplive"
      },
      {
        "source": "youtube",
        "vid": "Sy7HkVtkbEw",
        "title": "【色狗嗅韓妞】KBJ｜o111na 極限修身舞台熱舞套裝！布料極限挑戰！鏡頭張力全面拉滿差點失控！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "uY9Htbxwyew",
        "title": "o111na NO.780"
      },
      {
        "source": "youtube",
        "vid": "T4Lq21JCAcs",
        "title": "【色狗嗅韓妞】KBJ｜o111na 紅色比基尼極限挑戰！窒息式「重力溢出」視角，這波誠意色狗看到命都沒了！"
      },
      {
        "source": "youtube",
        "vid": "TALUmTfkQ-c",
        "title": "【色狗嗅韓妞】KBJ｜o111na 香蕉頭飾下的極限誘惑！這份清純與飽滿的雙重震撼，誰頂得住？ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr #"
      },
      {
        "source": "youtube",
        "vid": "fgwkQaUawQk",
        "title": "【色狗嗅韓妞】KBJ｜o111na 碎花蕾絲上衣「極限深V」南半球失守！超短窄裙挑戰布料極限！ #SOOPTV #KBJ #sooplive #BJ #soop #soopkr"
      },
      {
        "source": "youtube",
        "vid": "emdsKs5bOMg",
        "title": "【色狗嗅韓妞】KBJ｜o111na 紅色情趣內衣熱舞精華！布料極限下的肉感暴走大挑戰！"
      },
      {
        "source": "youtube",
        "vid": "Cq2Z9mb3f6w",
        "title": "【色狗嗅韓妞】KBJ｜o111na 墨綠蕾絲內衣配白襯衫！口罩也擋不住的超兇壓迫感，襯衫滑落瞬間老司機全暴動！"
      },
      {
        "source": "youtube",
        "vid": "5cUOAhiIfX4",
        "title": "o111na 26.6.11"
      },
      {
        "source": "youtube",
        "vid": "8DdK_z3rduQ",
        "title": "o111na 26.6.09"
      },
      {
        "source": "youtube",
        "vid": "hUOrbBvW9gg",
        "title": "o111na 5.29  #KBJ"
      },
      {
        "source": "youtube",
        "vid": "DzkmGRwmn78",
        "title": "o111na 5.28"
      },
      {
        "source": "youtube",
        "vid": "75ofBIoM-j0",
        "title": "o111na 5.3"
      },
      {
        "source": "youtube",
        "vid": "rGiZLaDfmv8",
        "title": "o111na 4.24"
      },
      {
        "source": "youtube",
        "vid": "y0taxo7aHqw",
        "title": "o111na 3月20日"
      },
      {
        "source": "youtube",
        "vid": "q06FzQCwJPo",
        "title": "o111na NO.998"
      },
      {
        "source": "youtube",
        "vid": "5Ha2NUlF6Ro",
        "title": "o111na NO.949"
      },
      {
        "source": "youtube",
        "vid": "WJNhkmpz9I8",
        "title": "o111na NO.932"
      },
      {
        "source": "youtube",
        "vid": "uc-B913vg0w",
        "title": "o111na NO.922"
      },
      {
        "source": "youtube",
        "vid": "V3t5DZwxNCU",
        "title": "o111na"
      },
      {
        "source": "youtube",
        "vid": "0Y27OV6brdo",
        "title": "o111na NO.814"
      },
      {
        "source": "youtube",
        "vid": "D36PxUUXPzQ",
        "title": "o111na NO.567 #kbj #bj"
      },
      {
        "source": "youtube",
        "vid": "zdJphWMw6-g",
        "title": "o111na NO.548"
      },
      {
        "source": "youtube",
        "vid": "vlL38Z8fP-s",
        "title": "o111na NO.528"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/o1/o111na/o111na.jpg"
  },
  {
    "id": "in0410",
    "name": "in0410",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "tp1nfniteEE",
        "title": "kbj in0410 sexy model bikini dance"
      },
      {
        "source": "youtube",
        "vid": "C_QXxog8_7Q",
        "title": "kbj in0410 sexy model bikini dance"
      },
      {
        "source": "youtube",
        "vid": "yQCFI8YxwUo",
        "title": "in0410 bj dance"
      },
      {
        "source": "youtube",
        "vid": "9VIa4K_Wleg",
        "title": "KBJ #IN0410 알려줄게"
      },
      {
        "source": "youtube",
        "vid": "vqXMKCAL_5c",
        "title": "in0410 bj korea dance"
      },
      {
        "source": "youtube",
        "vid": "YKBJ0dwlh_s",
        "title": "KBJ #IN0410 2025.07.31 REWRITE THE STARS"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/in/in0410/in0410.jpg"
  },
  {
    "id": "jk77801",
    "name": "jk77801",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/jk/jk77801/jk77801.jpg"
  },
  {
    "id": "l24810",
    "name": "l24810",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/l2/l24810/l24810.jpg"
  },
  {
    "id": "lovelyy00",
    "name": "lovelyy00",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/lo/lovelyy00/lovelyy00.jpg"
  },
  {
    "id": "luv124860",
    "name": "luv124860",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/lu/luv124860/luv124860.jpg"
  },
  {
    "id": "100472",
    "name": "100472",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "9Kqe9LvRb6g",
        "title": "KBJ #100472 20261031 BEGGIN'"
      },
      {
        "source": "youtube",
        "vid": "rFcYQ9o-5wA",
        "title": "KBJ #100472 2026.10.26"
      },
      {
        "source": "youtube",
        "vid": "Cml7T-Rj8w4",
        "title": "KBJ #100472 20261031 유정석 - 질풍가도"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/10/100472/100472.jpg"
  },
  {
    "id": "1004972",
    "name": "1004972",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/10/1004972/1004972.jpg"
  },
  {
    "id": "4ocari",
    "name": "4ocari",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/4o/4ocari/4ocari.jpg"
  },
  {
    "id": "78945612",
    "name": "78945612",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "odysee",
        "vid": "789456123/84abc6966ebefe7540058ef98d8d4f05f847a4f6",
        "title": "789456123"
      },
      {
        "source": "odysee",
        "vid": "789456123/ec28d2c0652d8d8ca43415c628b80f717eda8b1f",
        "title": "789456123"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/78/78945612/78945612.jpg"
  },
  {
    "id": "ayo555",
    "name": "ayo555",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "5SCuGVixNkI",
        "title": "ayo555 2026 08 14 1"
      },
      {
        "source": "youtube",
        "vid": "dHAMqAmKDnM",
        "title": "ayo555 20250619"
      },
      {
        "source": "youtube",
        "vid": "JUcFcrFAC0k",
        "title": "ayo555 20250808"
      },
      {
        "source": "youtube",
        "vid": "lpBTastZ_jY",
        "title": "ayo555 20250618"
      },
      {
        "source": "youtube",
        "vid": "WRVnP1zqO40",
        "title": "ayo555 20250707"
      },
      {
        "source": "youtube",
        "vid": "S7KWj4u7hUU",
        "title": "ayo555 20250623"
      },
      {
        "source": "youtube",
        "vid": "fkKpdv_QDkg",
        "title": "ayo555 20250704"
      },
      {
        "source": "youtube",
        "vid": "UZDkl3iPqoE",
        "title": "ayo555 20250718"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ay/ayo555/ayo555.jpg"
  },
  {
    "id": "heenoo",
    "name": "heenoo",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "DTj7ANCPyFU",
        "title": "Korean pandalive ikan heenoo 2026-07-09 #pandaclass #pandalive #jinricp #koreanlive #fancam #heenoo"
      },
      {
        "source": "youtube",
        "vid": "DqJ6fafxTJM",
        "title": "[D-DAY Battle] JUDGE SHOW - Heenoo"
      },
      {
        "source": "youtube",
        "vid": "WshpCG-11eM",
        "title": "Heeseung is trying but ..... #sunoo #enhypen #heeseung #heesun #engenes #heenoo #sunghoon"
      },
      {
        "source": "youtube",
        "vid": "aenjnNeq7E8",
        "title": "Last Dance Vol.3 ｜ Judge Show Heenoo"
      },
      {
        "source": "youtube",
        "vid": "JDqZ-L8nr9U",
        "title": "JUDGE SHOW   Heenoo"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/he/heenoo/heenoo.jpg"
  },
  {
    "id": "starsh2802",
    "name": "starsh2802",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/st/starsh2802/starsh2802.jpg"
  },
  {
    "id": "yeni12486702",
    "name": "yeni12486702",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ye/yeni12486702/yeni12486702.jpg"
  },
  {
    "id": "era133",
    "name": "era133",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "1k3Eb2WD-40",
        "title": "KBJ #ERA133 20260910 #3"
      },
      {
        "source": "youtube",
        "vid": "OCD7fYcUGD8",
        "title": "KBJ #ERA133 20260910 ENHANCER"
      },
      {
        "source": "youtube",
        "vid": "QuQF3F7Q6c4",
        "title": "KBJ #ERA133 20260910 FACE CHECK"
      },
      {
        "source": "youtube",
        "vid": "wVV0N9a0GDw",
        "title": "KBJ #ERA133 20260910 풍뎅이(PUNGDENG-E)"
      },
      {
        "source": "youtube",
        "vid": "K4pnCyQgR-I",
        "title": "KBJ #ERA133 20260910 #7"
      },
      {
        "source": "youtube",
        "vid": "0Upnd_YlIbw",
        "title": "KBJ #ERA133 20260910 #1"
      },
      {
        "source": "youtube",
        "vid": "WeZgiFQCtZs",
        "title": "KBJ #ERA133 20260910 KAWAIKUTE GOMEN"
      },
      {
        "source": "youtube",
        "vid": "oRPnFezl6vU",
        "title": "KBJ #ERA133 20260910 MOTTO HAYAKU"
      },
      {
        "source": "youtube",
        "vid": "xwupNrwKAuY",
        "title": "KBJ #ERA133 20260910 SEEBAR LET'S GO"
      },
      {
        "source": "youtube",
        "vid": "6FN5SPASFXY",
        "title": "KBJ #ERA133 20260910 DOVE"
      },
      {
        "source": "youtube",
        "vid": "G19Nvw3G8gw",
        "title": "KBJ #ERA133 20260910 #8"
      },
      {
        "source": "youtube",
        "vid": "ff0lMpUVemU",
        "title": "KBJ #ERA133 20260910 #6"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/er/era133/era133.jpg"
  },
  {
    "id": "foreversso",
    "name": "foreversso",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/fo/foreversso/foreversso.jpg"
  },
  {
    "id": "kulogod",
    "name": "kulogod",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ku/kulogod/kulogod.jpg"
  },
  {
    "id": "moem9e9",
    "name": "moem9e9",
    "platform": "SOOP",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/mo/moem9e9/moem9e9.jpg"
  },
  {
    "id": "gmlwl0202",
    "name": "바비앙 Babian",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "dgnGyK340z0",
        "title": "4K60 BJ 바비앙 ♥gmlwl0202 Babbyang 바비앙 ♡ 섹시댄스Sexy Dance BJ 4K 60fps 19+ Danger"
      },
      {
        "source": "youtube",
        "vid": "wE2JmLIKJHE",
        "title": "BJ 바비앙 Babbyang 芭比昂 섹시댄스 Sexy Dance Cover [📅2022-06-20] [2K]"
      },
      {
        "source": "youtube",
        "vid": "5YjO4rZ5r08",
        "title": "Korean BJ Babbyang gmlwl0202 BJ Hot Dance | Sexy Korean Dance pt : 59"
      },
      {
        "source": "youtube",
        "vid": "w3GnyeeJ9Es",
        "title": "Korean BJ Babbyang gmlwl0202 BJ Hot Dance | Sexy Korean Dance pt : 56"
      },
      {
        "source": "youtube",
        "vid": "IBOhqsIuGz0",
        "title": "Korean BJ Babbyang gmlwl0202 BJ Hot Dance | Sexy Korean Dance pt : 39"
      },
      {
        "source": "youtube",
        "vid": "vrNdKgdDrbw",
        "title": "Korean BJ Babbyang gmlwl0202 BJ Hot Dance | Sexy Korean Dance pt : 48"
      },
      {
        "source": "youtube",
        "vid": "TOm3UF1utik",
        "title": "afreecatv bj바비앙-오토바이 shake boobs섹시댄스#摩托摇"
      },
      {
        "source": "youtube",
        "vid": "yGOEQcHpFXM",
        "title": "[번외]251214 바비앙 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "Y6RsiqTjzKg",
        "title": "바비앙♥ Korean BJ Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "QRVikU67tIY",
        "title": "SEXY GIRL DANCE BJ 바비앙♡"
      },
      {
        "source": "youtube",
        "vid": "mSUAN_9KOdY",
        "title": "바비앙♥ Korean BJ Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "_KzrC2ZU-JU",
        "title": "Korean BJ sexy dance | BJ바비앙-gmlwl0202"
      },
      {
        "source": "youtube",
        "vid": "LfMaAHcjgR8",
        "title": "Korean Streamer 바비앙 gmlwl0202 oil 💥 'Emergency 🚑' Dance"
      },
      {
        "source": "youtube",
        "vid": "Tfadjs1q0VA",
        "title": "Asian Dance 바비앙 (gmlwl0202) 💥 Kokain Cover"
      },
      {
        "source": "youtube",
        "vid": "PXxNvjb8S2I",
        "title": "bj 바비앙 gmlwl0202 오토바이 댄스"
      },
      {
        "source": "youtube",
        "vid": "IIEt4qcVDfY",
        "title": "Korean Dance gmlwl0202 4K Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "eH9jNFVYEvE",
        "title": "Korean Dance Compilation gmlwl0202 "
      },
      {
        "source": "youtube",
        "vid": "0JPc4cx_274",
        "title": "Korean Dance gmlwl0202 Soop Zerotworemix"
      },
      {
        "source": "youtube",
        "vid": "fAR56j7HLno",
        "title": "Korean Dance gmlwl0202 Zero Two Sooplive"
      },
      {
        "source": "youtube",
        "vid": "pK2bk-wRSr0",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 28"
      },
      {
        "source": "youtube",
        "vid": "PndFFK145RU",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 14"
      },
      {
        "source": "youtube",
        "vid": "uYbJ2vnFIV0",
        "title": "BJ 바비앙 gmlwl0202 Dance reaction"
      },
      {
        "source": "youtube",
        "vid": "XKl3krrer_g",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 19"
      },
      {
        "source": "youtube",
        "vid": "C3-cOKa0OTY",
        "title": "Korean Dance Motorshake gmlwl0202 "
      },
      {
        "source": "youtube",
        "vid": "GcGbvySHu_g",
        "title": "Korean Dance gmlwl0202 Compilation Soop Afreeca"
      },
      {
        "source": "youtube",
        "vid": "iYcT7B21S2Q",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 9"
      },
      {
        "source": "youtube",
        "vid": "4IbqbFYwwGE",
        "title": "Phut Hon dance by gmlwl0202"
      },
      {
        "source": "youtube",
        "vid": "h6_7icMiqeM",
        "title": "Korean Dance gmlwl0202 바비양 Zero Two 4K"
      },
      {
        "source": "youtube",
        "vid": "YaiGBT2pnHU",
        "title": "Korean Dance gmlwl0202 Burger"
      },
      {
        "source": "youtube",
        "vid": "cJErIl40p74",
        "title": "Korean Dance Boa Hancock gmlwl0202 KBJ "
      },
      {
        "source": "youtube",
        "vid": "D6cCPliyvQY",
        "title": "Korean Dance Compilation Babbyang gmlwl0202 "
      },
      {
        "source": "youtube",
        "vid": "M-JMA59K23M",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 7"
      },
      {
        "source": "youtube",
        "vid": "C61_flfqAMA",
        "title": "바비앙 댄스"
      },
      {
        "source": "youtube",
        "vid": "lw6KNtzvVM8",
        "title": "Korean Dance 4K 바비앙 gmlwl0202 SOOP"
      },
      {
        "source": "youtube",
        "vid": "Ec-IBo79Fb4",
        "title": "KBJs dance (바비앙)"
      },
      {
        "source": "youtube",
        "vid": "p3z0fWseVoI",
        "title": "BJ Babbyang {바비앙} ~ 摩托搖 Motorbike Shake dance 28"
      },
      {
        "source": "youtube",
        "vid": "ujl0ZY2Toik",
        "title": "Korean Dance Gmlwl0202 바비앙 SOOP Afreeca"
      },
      {
        "source": "youtube",
        "vid": "Mx43Pw_5xOU",
        "title": "Afreecatv Soop Babbyang gmlwl0202 Dance"
      },
      {
        "source": "youtube",
        "vid": "hzREc_vt0eU",
        "title": "Korean Dance gmlwl0202 SOOP Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "CXnsEVExPMs",
        "title": "Korean Dance Zero Two gmlwl0202 바비앙 SOOP"
      },
      {
        "source": "youtube",
        "vid": "vE7NiXzVnt8",
        "title": "KBJToday - Asian Dance 바비앙 gmlwl0202 💥"
      },
      {
        "source": "youtube",
        "vid": "Er9vYDGNnaA",
        "title": "Korean Dance Gmlwl0202 Soop"
      },
      {
        "source": "youtube",
        "vid": "XFNEQaB8fWg",
        "title": "Korean Dance 바비앙 gmlwl0202 SOOP Afreeca"
      },
      {
        "source": "youtube",
        "vid": "LQk9xRU063Q",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 31"
      },
      {
        "source": "youtube",
        "vid": "L9__ddNEuKQ",
        "title": "Korean BJ Babbyang gmlwl0202 ♥ Trending Dance | Live Stream KBJ pt : 29"
      },
      {
        "source": "youtube",
        "vid": "51ogIogSDU8",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "4NsUHRBUS24",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "lb9YPdC2QX4",
        "title": "BJ Babbyang-♥(babbyang)gmlwl0202 🔥 sooplive - AfreecaTV Korean BJ Fable"
      },
      {
        "source": "youtube",
        "vid": "mjiqFqo-caw",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "daAsSJxWyQg",
        "title": "[4K ENHANCED] bj바비앙-오토바이-babbyang (gmlw0202) kbj danch #babbyang #gmlw0202 #afreecatv "
      },
      {
        "source": "youtube",
        "vid": "Yc2VktHfF8A",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "O6BXZDJQjpU",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "-yxIYVHndT0",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "vXHd0QVg1xI",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "MAYK03AqJIw",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "_oPAIJh-O4M",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "MDpYB-xbR8s",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "kk9nw8bLvWg",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "Yqm_ghuXR78",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "uKgXzV5wPMY",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "wQWvag3gMrM",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "TUAQcHsYeJA",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "YP_4T-h7fpU",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "VT1qMZf18fw",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "jd3V1Nc6Gzs",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "uQ2orVHAgZY",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "-rpbvKBZQEg",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "ursfvJEXwDU",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "luP76ioQhso",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "5LekhXBPA5g",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "7rW232ZHrVw",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "F7SJajzdfu8",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "T6zPVHfAgAA",
        "title": "BJ Babyyang-♥ (gmlwl0202) - 'I'm Ill' 4K強化版"
      },
      {
        "source": "youtube",
        "vid": "PT82qiSxxhE",
        "title": "SOOP gmlwl0202 芭比昂 KBJ babbyang"
      },
      {
        "source": "youtube",
        "vid": "iT1XqzqPs6k",
        "title": "SOOP babbyang KBJ gmlwl0202"
      },
      {
        "source": "youtube",
        "vid": "ra5E-hiRgVs",
        "title": "BJ 바비앙-♥ (gmlwl0202) "
      },
      {
        "source": "youtube",
        "vid": "DnlH61AxsrU",
        "title": "SOOP 바비앙 KBJ gmlwl0202 babbyang"
      },
      {
        "source": "odysee",
        "vid": "Babian-♥_gmlwl0202/5918331a28f4bba2d2993e98cefa995e0458d969",
        "title": "Babian ♥_gmlwl0202"
      },
      {
        "source": "odysee",
        "vid": "Babian-♥_gmlwl0202_rider/e444efb267f03d0ab0b042633389ffcbaa85b008",
        "title": "Babian ♥_gmlwl0202_rider"
      },
      {
        "source": "youtube",
        "vid": "rp1Poo1qaYc",
        "title": "BJ 바비앙 (gmlwl0202) - Queen Bee (Extended Mix) (4K enhanced)"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gm/gmlwl0202/gmlwl0202.jpg"
  },
  {
    "id": "woohankyung",
    "name": "한갱",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "grs-Vj8xBkg",
        "title": "KBJ-woohankyung - 한갱 Dance"
      },
      {
        "source": "youtube",
        "vid": "UE4lXIPqU3E",
        "title": "KBJs dance (한갱)"
      },
      {
        "source": "youtube",
        "vid": "WpyWxZ8aQNw",
        "title": "KBJs dance (한갱)"
      },
      {
        "source": "youtube",
        "vid": "hpn7UfWcwt8",
        "title": "KBJs dance (한갱)"
      },
      {
        "source": "youtube",
        "vid": "s_lNgT1fnX4",
        "title": "BJ woohankyung -Full Bodied[4K ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "Bkp6hMIHvqY",
        "title": "KBJ 한갱 [woohankyung] 2026-11-27"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/wo/woohankyung/woohankyung.jpg"
  },
  {
    "id": "zoozoo1119",
    "name": "주홍",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "NoyzGfmNDzY",
        "title": "KBJToday -「주홍zoozoo1119」黑色诱惑¦ sexy dancing Korean girl - Korean BJ Dance - BJ Dance ¦ Afre"
      },
      {
        "source": "youtube",
        "vid": "AcvQugjCeTg",
        "title": "【zoozoo1119/混剪】Hold Up ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "03kttKFT2tA",
        "title": "【zoozoo1119/混剪】오빠 달려 붕붕 ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "7ZuvcubLsWs",
        "title": "【zoozoo1119/混剪】Hentai ~｜모또 하야쿠  もっと早く｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "5e2DbWe3Ftk",
        "title": "【zoozoo1119/混剪】Gambare Gambare Senpai~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "4UuMXFUc0nY",
        "title": "【zoozoo1119/混剪】E:ku2 ~｜모또 하야쿠  もっと早く｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "gN75o198p9Y",
        "title": "【zoozoo1119/混剪】Superstar (ANAKIN Bootleg)  ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "4zeppdU-dyU",
        "title": "【zoozoo1119/混剪】E:ku ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "T6rber8B6Ok",
        "title": "【zoozoo1119/混剪】Give Me L.S.D ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "1XXx4ahx_04",
        "title": "【zoozoo1119/混剪】Give Me L.S.D 2 ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "EFxoj_9rZV0",
        "title": "【zoozoo1119/混剪】Superstar (ANAKIN Bootleg)  ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "fLT48-qjz5g",
        "title": "【zoozoo1119/混剪】E:ku3 ~｜모또 하야쿠  もっと早く｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "qSNqpQvCBs8",
        "title": "【zoozoo1119/混剪】提莫来了 TEEMIX  ~｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "-ef5pPpZDew",
        "title": "【zoozoo1119/混剪】叮叮当当2~ ｜See Tihn｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "OM2qszngB2o",
        "title": "【zoozoo1119/混剪】叮叮当当~ ｜See Tihn｜韩国 kpop｜ FlexTV｜性感热舞 Korean BJ｜주홍 ｜ViewingCat"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/zo/zoozoo1119/zoozoo1119.jpg"
  },
  {
    "id": "loveu22",
    "name": "loveu22",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "gRx3GY5B4qw",
        "title": "KBJ Korean BJ #loveu22 2025.07.30  #girl #dance#dance #girl"
      },
      {
        "source": "youtube",
        "vid": "tKwfMZ0AR8o",
        "title": "Korean bj loveu22 03.05.2026"
      },
      {
        "source": "youtube",
        "vid": "8_sMwe3En18",
        "title": "panda loveu22 split00"
      },
      {
        "source": "youtube",
        "vid": "iW92oL1poHE",
        "title": "panda loveu22 20260128"
      },
      {
        "source": "youtube",
        "vid": "7pQaUeN9Iuk",
        "title": "loveu22"
      },
      {
        "source": "youtube",
        "vid": "AYPIo-U9V0g",
        "title": "panda loveu22"
      },
      {
        "source": "youtube",
        "vid": "u4gUNELWFus",
        "title": "panda loveu22 20260122"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/lo/loveu22/loveu22.jpg"
  },
  {
    "id": "unknown",
    "name": "未知主播",
    "platform": "合集",
    "archives": 0,
    "avatar": "",
    "clips": [
      {
        "source": "youtube",
        "vid": "c3UfEbayR3U",
        "title": "BJ Haru 하루 - Live Sexy 1 Dance AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "qCtirllAFVE",
        "title": "BJ쏘님 Korea Ssonim Afreecatv 尹素婉  [2025-1-18]"
      },
      {
        "source": "youtube",
        "vid": "V0BWyce9eRw",
        "title": "Korean girls dancing (meuyou1 - Twitch)(6)"
      },
      {
        "source": "youtube",
        "vid": "opowgGcGcXI",
        "title": "Korean girls dancing (asiandances - Twitch)"
      },
      {
        "source": "youtube",
        "vid": "YbU3Iv2t5zg",
        "title": "#JCREW JCREW 12/05/2025 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #HamJjing #danc..."
      },
      {
        "source": "youtube",
        "vid": "IQM58PUKe2M",
        "title": "#더에이치 THE H 2025/12/05 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #햄찡 #댄스 #커버댄스"
      },
      {
        "source": "youtube",
        "vid": "BJhGtyH-lP0",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [140]"
      },
      {
        "source": "youtube",
        "vid": "M4A6z_WpvCg",
        "title": "#SUNDUNGSANGSA 11/29/2025 Dance Scene #pandalive #korean #pandaclass #afreecatv #HamJjing #dance ..."
      },
      {
        "source": "youtube",
        "vid": "gVp9svgyZEM",
        "title": "#HIVE 12/02/2025 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #HamJjing #dance #cove..."
      },
      {
        "source": "youtube",
        "vid": "1SbA8P4wrgw",
        "title": "서울 나이트클럽 🌃 밤을 뜨겁게 달구는 최고의 클럽 댄스 음악"
      },
      {
        "source": "youtube",
        "vid": "Wk2iAz4DGyU",
        "title": "🔴 LIVE | SK Girls Live Stage | High‑Spirited Dance Stream 2026-12-10 00:07:08"
      },
      {
        "source": "youtube",
        "vid": "w4rBfcd7mNw",
        "title": "#THEH THE H 12/03/2025 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #Hamjjing #dance..."
      },
      {
        "source": "youtube",
        "vid": "mh1Yg1GVxAg",
        "title": "#더에이치 THE H 2025/12/01 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #햄찡 #댄스 #커버댄스"
      },
      {
        "source": "youtube",
        "vid": "N-lrHboi2ss",
        "title": "#더에이치 THE H 2025/12/02 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #햄찡 #댄스 #커버댄스"
      },
      {
        "source": "youtube",
        "vid": "g5Ouj1oHqaY",
        "title": "#pandalive The H 2025/11/22  Hot Dance Scene#korean #dance  #pandaclass  #jcrew #햄찡 #댄스 #커버댄스 #girl"
      },
      {
        "source": "youtube",
        "vid": "5-ofHZQq7PU",
        "title": "#pandalive The H 11/25/2025 Hot Dance Scene #korean #dance #pandaclass #jcrew #Hamzzing #dance #c..."
      },
      {
        "source": "youtube",
        "vid": "d0aLPgc9JUU",
        "title": "#pandalive The H 2025/11/24 Hot Dance Scene #korean #dance  #pandaclass  #jcrew  #햄찡 #댄스 #커버댄스 #girl"
      },
      {
        "source": "youtube",
        "vid": "HRvDP-dH4bY",
        "title": "#CROWN 11/27/2025 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #Hamjjing #dance #cov..."
      },
      {
        "source": "youtube",
        "vid": "BQHeh5aOODQ",
        "title": "#CROWN 12/06/2025 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #HamJjing #dance #cov..."
      },
      {
        "source": "youtube",
        "vid": "uRKQsbmAFDY",
        "title": "#9 Korean BJ Sexy dance with the insomnia dress - Aria BJ"
      },
      {
        "source": "youtube",
        "vid": "naEDBhzBxj4",
        "title": "【KoreanBJ】 PANDACRASS #pandalive #korean #dance #pandaclass #jcrew #mscrewpodcast #HamJjing #girl"
      },
      {
        "source": "youtube",
        "vid": "dRwsKlZraU8",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [75]"
      },
      {
        "source": "youtube",
        "vid": "W-HilOHMLVQ",
        "title": "1,000만 원 걸린 역대급 댄스 배틀 누가 우승할까⁉️ SOOP 우먼 파이터 특집 (With Hertz Yellow D 앙체리) I [KMS 숲우파]"
      },
      {
        "source": "youtube",
        "vid": "HWUMOMlK9Rs",
        "title": "#pandalive Panda School 11/22/2025 Hot Dance Scene #korean #dance #pandaclass #jcrew #Hamzzing #d..."
      },
      {
        "source": "youtube",
        "vid": "vbbAR44vnmo",
        "title": "Watch 4k  AfreecaTV Beautiful Korean Teen Dancing BJ - KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "08riqbaCpXc",
        "title": "팬더스쿨 PANDA SCHOOL 2025/12/06 Sexy Dance #pandalive #korean #pandaclass #afreecatv #햄찡 #댄스 #커버댄스"
      },
      {
        "source": "youtube",
        "vid": "R1yA8m9hdrM",
        "title": "afreeca TV BJ dance"
      },
      {
        "source": "youtube",
        "vid": "7P4hCr_dDAc",
        "title": "Moonwol 문월 Sexy Dance 🔥 Korean BJ Dance Cover 2026-11-26 Part 2"
      },
      {
        "source": "youtube",
        "vid": "578lgr5rbvY",
        "title": "#크라운 CROWN 2025/12/02 Hot Dance Scene #pandalive #korean #pandaclass #afreecatv #햄찡 #댄스 #커버댄스"
      },
      {
        "source": "youtube",
        "vid": "SzIbBrH3L3c",
        "title": "2 Phút Hơn Zerotwo 24 minutes ⏰ Dance Cover   Korean BJ햄찡 #afreecatv  ✨"
      },
      {
        "source": "youtube",
        "vid": "IBT4GQCJPuU",
        "title": "[15min Diet Dance] 파도ㅣYe YeYeㅣWhat Lovers DoㅣI'll Be Missing ㅣMemoriesㅣ지니댄스안무"
      },
      {
        "source": "youtube",
        "vid": "RWO4sa6rH3k",
        "title": "[2015 BJ대상]  BJ파샤&BJ이아연님&BJ이슬이&BJ권윤경 댄스+쪼꼬북+철구+엄지+왕언늬+이연빛+액션홍구+꽃님+창현 [아프리카TV]"
      },
      {
        "source": "youtube",
        "vid": "jSY7aps_fxc",
        "title": "[#WSWF]  월드 클래스 리더들이 모이니 역시 태가 달라😎 이거 공짜로 봐도 되나요?😖 리더 계급 댄스 비디오 Echo!⚡️ #월드오브스트릿우먼파이터"
      },
      {
        "source": "youtube",
        "vid": "R-xpvNc7LrA",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [142]"
      },
      {
        "source": "youtube",
        "vid": "HUd7jlDH2mo",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [78]"
      },
      {
        "source": "youtube",
        "vid": "bRbEhG4DD7U",
        "title": "실물이 더 예쁘다는 여캠.. 01년생이라고?"
      },
      {
        "source": "youtube",
        "vid": "iCbqeyAfiJQ",
        "title": "BERRY0314 빛베리 Dance - 70"
      },
      {
        "source": "youtube",
        "vid": "9zytRkYjvHs",
        "title": "BERRY0314 빛베리 Dance - 75"
      },
      {
        "source": "youtube",
        "vid": "n4Z1hS7z_3M",
        "title": "BERRY0314 빛베리 Dance - 71"
      },
      {
        "source": "youtube",
        "vid": "1ySuWnP2coM",
        "title": "BERRY0314 빛베리 Dance - 17"
      },
      {
        "source": "youtube",
        "vid": "Eyftfiogb8o",
        "title": "BERRY0314 빛베리 Dance - 59"
      },
      {
        "source": "youtube",
        "vid": "7LCtz8onXD0",
        "title": "BERRY0314 빛베리 Dance - 58"
      },
      {
        "source": "youtube",
        "vid": "YpgffY5bN5Y",
        "title": "BERRY0314 빛베리 Dance - 61"
      },
      {
        "source": "youtube",
        "vid": "UF80GQUw50c",
        "title": "여캠이 웹드라마 주연을 맡으면 생기는 일…"
      },
      {
        "source": "youtube",
        "vid": "mtgukoFpvOo",
        "title": "BERRY0314 빛베리 Dance - 72"
      },
      {
        "source": "youtube",
        "vid": "Lv-zGNByDGg",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [69]"
      },
      {
        "source": "youtube",
        "vid": "X-1H2SjlqWI",
        "title": "쿠라맛챠 Cheshire Cosplay 2026 03 11 Bo Peep Bo Peep, Ankha Dance, Lolikami Requiem"
      },
      {
        "source": "youtube",
        "vid": "e8yymNQMb3g",
        "title": "Judy Sexy Dance 쭈디 [4K 섹시 댄스] A super cute hairstyle that I rarely wear 평소에 잘 안 하는 아주 귀여운 헤어스타일"
      },
      {
        "source": "youtube",
        "vid": "SqHsgvmQd4U",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [113]"
      },
      {
        "source": "youtube",
        "vid": "RF9K7kPafS0",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [143]"
      },
      {
        "source": "youtube",
        "vid": "Vg0VlzhdV1w",
        "title": "10분 따라하기 댄스 4곡 | 땀폭발 | 찻잔 | 유일한 사람 | 너무합니다 | 소양강 처녀 "
      },
      {
        "source": "youtube",
        "vid": "LfbkPPz62Rs",
        "title": "RG) 와우단 대 모집!! 나랑 놀 사람??"
      },
      {
        "source": "youtube",
        "vid": "v2puvFmBIOM",
        "title": "Korean Livestream Highlight: Pink Gaming Chair #KoreanLivestream #StreamHighlight #KoreanStreamer"
      },
      {
        "source": "youtube",
        "vid": "1mkGLfrpDHg",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [141]"
      },
      {
        "source": "youtube",
        "vid": "CFjpzYzuyK4",
        "title": "50세 이상 남성에 대한 수요가 더욱 증가했습니다! #kbJTV #댄스챌린지 #KBJ #PANDACLASS"
      },
      {
        "source": "youtube",
        "vid": "WDyKTtWF1iE",
        "title": "이클립스 / 섹시여캠 인수 완료 풀패키지 스펙업 해볼게요(Feat.쩌리쪼리)"
      },
      {
        "source": "youtube",
        "vid": "NquMB-yBSVY",
        "title": "유튜버들한테 '무지성 댄스 증후군' 보여줬더니 반응이..."
      },
      {
        "source": "youtube",
        "vid": "CzIOO8LkirI",
        "title": "소름 돋는 단체 군무 ID클럽 송년파티 모던 포메이션 시범 2026년 12월 20일 나드리6층 #모던댄스 #댄스스포츠 #왈츠 #탱고 #모던포메이션 #파티 #사교댄스 #라틴댄스"
      },
      {
        "source": "youtube",
        "vid": "s9YtP961jUQ",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [44]"
      },
      {
        "source": "youtube",
        "vid": "Uko4N8GXuAM",
        "title": "순둥)빙고 맞추고 시퍼요"
      },
      {
        "source": "youtube",
        "vid": "5svGssWzEOk",
        "title": "아프리카TV(숲)에 스텔라이브 텐코 시부키 등장 논란 터졌다!"
      },
      {
        "source": "youtube",
        "vid": "CJyaiLnW0zI",
        "title": "클럽에서 어떤춤 춰야할지 모른다면..한가지로 다해결하는 '안성맞춤' 댄스"
      },
      {
        "source": "youtube",
        "vid": "gauHiknTzeQ",
        "title": "[OnlyDance]여름이었다. / 2026 Hot Summer Dance"
      },
      {
        "source": "youtube",
        "vid": "xid19ZUMvZo",
        "title": "Yuzzang BJ유짱♥   Heart Attack + Yes or Yes + Mamma Mia cover dance"
      },
      {
        "source": "youtube",
        "vid": "UdrZJlvebcM",
        "title": "[8K] 베스티(BESTie) - 연애의 조건 댄스 커버 | 수련수련, 꽁주, 마지텐시, 백이로 #치로미스나인"
      },
      {
        "source": "youtube",
        "vid": "G7Vmx2vhXDI",
        "title": "🎵 친구놈들 모두 미쳤다고 말려도 | 미친사랑 (Crazy Love) - Korean Trot Fusion Dance) - 뮤직 스케치"
      },
      {
        "source": "youtube",
        "vid": "W12l3Evm8s8",
        "title": "#틱톡 랜덤 플레이 댄스#ㅊㅊ"
      },
      {
        "source": "youtube",
        "vid": "_EiKqk23GE4",
        "title": "Yuzzang BJ유짱♥   12 01 2022"
      },
      {
        "source": "youtube",
        "vid": "utrjua_D_wg",
        "title": "BJ 섹시 댄스 패치 노출"
      },
      {
        "source": "youtube",
        "vid": "kuqJb0Tma0c",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [80]"
      },
      {
        "source": "youtube",
        "vid": "k6-RFV71KrQ",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [47]"
      },
      {
        "source": "youtube",
        "vid": "GLsJ1jUnaRI",
        "title": "아프리카 댄스 BJ"
      },
      {
        "source": "youtube",
        "vid": "Xu3SsRQ1gps",
        "title": " 조영삼댄스 오픈식에서 멋진 인생님  실전 지루박 "
      },
      {
        "source": "youtube",
        "vid": "4BLyhZc0NQk",
        "title": "다섯 살 때부터 나는 이지두댄스를 불렀어"
      },
      {
        "source": "youtube",
        "vid": "98gs3VqIpLw",
        "title": "당진 재민댄스 12주년 연말파티 김원태·최수인 시연영상"
      },
      {
        "source": "youtube",
        "vid": "7Zud_1RG5EY",
        "title": "Christmas Makes Me Crazy 크리스마스 메이크스 미 크레이지 SHLDK 매탄권선역 3번출구 010-6312-2956 "
      },
      {
        "source": "youtube",
        "vid": "3z7DpmCDgnw",
        "title": "셔플 뮤직비디오 🎬셔플댄스 지도자과정 [2급 9기] B Team 🎧Teen Top - TO YOU"
      },
      {
        "source": "youtube",
        "vid": "mASs8gGWwOI",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [26]"
      },
      {
        "source": "youtube",
        "vid": "OAyjtEw2o_s",
        "title": "[MV] ALICE(앨리스) _ DANCE ON"
      },
      {
        "source": "youtube",
        "vid": "KAcSBWI1VZY",
        "title": "장한별표 댄스 퍼포먼스! 장한별 ♬환희 MBN 261028 방송"
      },
      {
        "source": "youtube",
        "vid": "LeZaYxOuNNo",
        "title": "Yuzzang BJ유짱♥   Ai Otsuka Sakuranbo dance"
      },
      {
        "source": "youtube",
        "vid": "8NfQxVJKr3E",
        "title": "댄스 머신 빈아에게 빠질 사람❓ 바로 ‘나야 나’♪🙋‍♀️ TV CHOSUN 261211 방송 | [미스&미스터 불타는 금요일] 1회 | TV조선"
      },
      {
        "source": "youtube",
        "vid": "aUHnDCQY3SA",
        "title": "[KPOP IN PUBLIC] T-ARA N4 (티아라 N4) - Countryside Life (전원일기) | Dance Cover by BLACK LIPS"
      },
      {
        "source": "youtube",
        "vid": "yfYvbEP3RiA",
        "title": "장한별 버전 환희 댄스 부울경 은하수"
      },
      {
        "source": "youtube",
        "vid": "NdHxYQRxZHk",
        "title": "Yuzzang BJ유짱♥   Ai Otsuka Sakuranbod dance 5"
      },
      {
        "source": "youtube",
        "vid": "x3TmqH-wYzw",
        "title": "BJ엔터 폭로 6개월 후.. 대표 교도소 수감과 내부파일 1,000개 충격 결말"
      },
      {
        "source": "youtube",
        "vid": "9vuJNG76ehU",
        "title": "[2026년 연세대학교 공오친 X 실루엣 일일호프(바플라이 1호점)] NEON - A2O LITE | 연세대학교 여자댄스동아리 실루엣"
      },
      {
        "source": "youtube",
        "vid": "pA9MuOdNq28",
        "title": "berry0314 - Bo Peep Bo Peep - T-ara"
      },
      {
        "source": "youtube",
        "vid": "C3IAcGohVt4",
        "title": "2026.12.25 크리스마스 특집 SOOP 숲 프릭업스튜디오 아뮤소 112회 라이브 류부남,안예슬띠,조빅코,임가영.강수영,황지상,리율,유아냥E,마루,이즈,치비,이나"
      },
      {
        "source": "youtube",
        "vid": "oqKBuO3Np58",
        "title": "도심 네온 야경 거리 무대! 베스티 〈연애의 조건〉 해외 커버댄스 5편 (5개국 11팀 4K 60fps)"
      },
      {
        "source": "youtube",
        "vid": "G5ydgNJxfyw",
        "title": "#DHD /#드림하이댄스 /#천천히(라틴댄스) / #출처: GX100 피트니스 지도자협회 (안양지부 빽곰쌤 작품) / 음원 출처: Byeolbit(별빛)"
      },
      {
        "source": "youtube",
        "vid": "Uvy_o058T40",
        "title": "1MILLION X K/DA - MORE"
      },
      {
        "source": "youtube",
        "vid": "Tq55033AlBE",
        "title": "bj dance 苏恩 250528 Side To Side"
      },
      {
        "source": "youtube",
        "vid": "kJF5py7JqOA",
        "title": "December 18, 2026"
      },
      {
        "source": "youtube",
        "vid": "QDix1zZKJVY",
        "title": "261219 경북학생댄스경연대회 : JUDGE SHOW - 연애의 조건 (Love Options) + Yeah! + Hey Mama | 아이키 직캠 AIKI FOCUS"
      },
      {
        "source": "youtube",
        "vid": "YMf18n8X6Sk",
        "title": "아프리카tv 태연닮은 bj 섹시 댄스 korean sexy dance"
      },
      {
        "source": "youtube",
        "vid": "v630_9upZsk",
        "title": "BJ Goddess dance super sexy"
      },
      {
        "source": "youtube",
        "vid": "iRynAFGNX8c",
        "title": "bj WINTER dance"
      },
      {
        "source": "youtube",
        "vid": "LgeKQL51DhE",
        "title": "[4X4]  IVE 아이브 - BANG BANG 안무 댄스커버 DANCE COVER [KPOP IN PUBLIC] 홍대 레드로드"
      },
      {
        "source": "youtube",
        "vid": "wW7YnqWNDQ0",
        "title": "BJ 冬天   热舞，更多看平论"
      },
      {
        "source": "youtube",
        "vid": "d62bE53IMIE",
        "title": "KBJs dance (뉴심청이♡)"
      },
      {
        "source": "youtube",
        "vid": "F8EuXpwHY4Q",
        "title": "♡임아정   섹시 댄스Sexy Dance   Dolls     18+ Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "c3Yd5TltjKM",
        "title": "[릴레이댄스] TUIDE(튜이드) - SUN KISS (4K)"
      },
      {
        "source": "youtube",
        "vid": "lUi9g9slvnE",
        "title": "每一帧都在卡点！菜菜这支超燃韩系热舞看一遍就上头"
      },
      {
        "source": "youtube",
        "vid": "guY20_eI24E",
        "title": "[릴레이댄스] KiiiKiii(키키) - 404 (New Era) (4K)"
      },
      {
        "source": "youtube",
        "vid": "ClPUhgnglX4",
        "title": "💃You're My Soul LineDance/#중급반월ㆍ수ㆍ금11~12:20/#lmprover/#연신내스튜디오0107551 3186/Woeyeonlinedance"
      },
      {
        "source": "youtube",
        "vid": "CwxMl8f0nn8",
        "title": "BJ Haru (하루S2) - 2023 10 05 Lalalilala - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "3GZRCxc_B6A",
        "title": "투투 (TWO TWO) - 일과 이분의 일 (2027 AI Dance Remake) 💙 1994년 추억 소환!"
      },
      {
        "source": "youtube",
        "vid": "JeAMoKiMAdw",
        "title": "BJ겨울/冬天/winter主播热舞合集/BGM:심쿵해 (Heart Attack) (怦然心动) -AOA"
      },
      {
        "source": "youtube",
        "vid": "9SiNw5GzZDI",
        "title": "🔥여성 댄스팀의 섹시댄스로 기절하셨습니다.ㄷㄷ;;🔥 K-pop girl fainted with sexy dance😵 | LEGEND KPOP"
      },
      {
        "source": "youtube",
        "vid": "mpZmcNfyUMY",
        "title": "Yuzzang BJ유짱♥   AOA Heart Attack cover dance"
      },
      {
        "source": "youtube",
        "vid": "BkAvuOBCoJQ",
        "title": "BJ冬天热舞"
      },
      {
        "source": "youtube",
        "vid": "bYm9oiz1TxY",
        "title": "대구댄스학원 -I'm So Sexy鏡面版"
      },
      {
        "source": "youtube",
        "vid": "Wm2zL5bv_RQ",
        "title": "하루S2 Haru - Kokain 2021 initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "YF-cSIzeWPM",
        "title": "Yuzzang BJ유짱♥   Red Velvet Red Flavor cover dance"
      },
      {
        "source": "youtube",
        "vid": "izdezWSMYhw",
        "title": "[4K] - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【김시원해요】"
      },
      {
        "source": "youtube",
        "vid": "08fuLw-E3zw",
        "title": "아프리카tv bj 섹시 댄스 korean sexy dance"
      },
      {
        "source": "youtube",
        "vid": "57x9-7jBJ6M",
        "title": "[4K] 스트리머 메이 커버 댄스 세로 직캠 | 2026 SOOP 스트리머 대상, 261226"
      },
      {
        "source": "youtube",
        "vid": "hb6-juROP0c",
        "title": "BJ겨울BJ冬天191029热舞"
      },
      {
        "source": "youtube",
        "vid": "WQd22vWMIDQ",
        "title": "AfreecaTV 秀妍 熱舞｜아프리카TV 수연 섹시 댄스｜アフリカTV スヨン セクシーダンス"
      },
      {
        "source": "youtube",
        "vid": "QIJIfsNTLTA",
        "title": "여캠 댄스 모음 채널"
      },
      {
        "source": "youtube",
        "vid": "sCkbq3sfKOw",
        "title": "Korean SOOP Streamer 효카 (purelove2) Slays the \"E:ku\" Dance! 💃"
      },
      {
        "source": "youtube",
        "vid": "455flHhOQMM",
        "title": "BJ라온제나   섹시댄스Sexy Dance   이쿠욧"
      },
      {
        "source": "youtube",
        "vid": "dw3SlcaplHs",
        "title": "♥BJ冬天 (winter) 2017 09 18 Darling"
      },
      {
        "source": "youtube",
        "vid": "bWSKPBlrsEs",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [63]"
      },
      {
        "source": "youtube",
        "vid": "VWVHQX0a6lc",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [35]"
      },
      {
        "source": "youtube",
        "vid": "fNaYkktStho",
        "title": "[8K] 에스파(aespa) - KISS N TELL 댄스 커버 | 수련수련, 슈마, 꽁주, 뀨냥냥, 마지텐시, 백이로 #치로미스나인"
      },
      {
        "source": "youtube",
        "vid": "jAk-3aVg0Pg",
        "title": "BJ겨울BJ冬天最新热舞191024加速的跳舞加速的抖动你妈妈是谁"
      },
      {
        "source": "youtube",
        "vid": "NHclBeLkZhA",
        "title": "bj WINTER"
      },
      {
        "source": "youtube",
        "vid": "efpGP9P8dNI",
        "title": "Yuzzang BJ유짱♥   Hyuna Bubble Pop cover dance"
      },
      {
        "source": "youtube",
        "vid": "UPWjqglHgtw",
        "title": "Yuzzang BJ유짱♥   솜사탕 댄스"
      },
      {
        "source": "youtube",
        "vid": "oVHQEn0vatQ",
        "title": "BJ유짱♥   섹시댄스Sexy Dance   코카인   아프리카TV VOD"
      },
      {
        "source": "youtube",
        "vid": "scnwt64AUf0",
        "title": "Yuzzang BJ유짱♥   Initio, JERIDE Kokain 2021 dance 7"
      },
      {
        "source": "youtube",
        "vid": "MXE5b1UvY4M",
        "title": "Yuzzang BJ유짱♥   Initio, JERIDE Kokain 2021 dance 8"
      },
      {
        "source": "youtube",
        "vid": "lAdla7wlcIE",
        "title": "고양이 그 자체? 비유어캣 챌린지 도전해봤습니다!\""
      },
      {
        "source": "youtube",
        "vid": "0eEWbPMtIds",
        "title": "💎 2018 01 08 BJ冬天- BJ Winter"
      },
      {
        "source": "youtube",
        "vid": "l_K-NAbMbzQ",
        "title": "유이의 환상적인 소품 섹시 댄스 @화신 130910"
      },
      {
        "source": "youtube",
        "vid": "Cin001qbnro",
        "title": "서하빈 sooplive 모시모시+핑퐁+모또모또"
      },
      {
        "source": "youtube",
        "vid": "vGAkkpxYvVA",
        "title": "BJ 섹시댄스 아프리카 TV    Sexy Korean Girl Dance Show ★"
      },
      {
        "source": "youtube",
        "vid": "iuEmGxlcM0s",
        "title": "Yuzzang BJ유짱♥   솜사탕 댄스 2"
      },
      {
        "source": "youtube",
        "vid": "qIaeMVF0jWs",
        "title": "2026.12.25 크리스마스 특집 SOOP 숲 프릭업스튜디오 아뮤소 112회 라이브 류부남,안예슬띠,조빅코,임가영.강수영,황지상,리율,유아냥E,마루,이즈,치비,이나"
      },
      {
        "source": "youtube",
        "vid": "gApJgLdp9C8",
        "title": "BJ K-Pop Dance 🔥 Korean Performance Cover 04/29/26"
      },
      {
        "source": "youtube",
        "vid": "9qfzeO_WdVQ",
        "title": "BJ K Pop Dance 🔥  Korean Performance Cover 260328"
      },
      {
        "source": "youtube",
        "vid": "RdnGFAsMlpQ",
        "title": "[쇼타임] 은하의 섹시댄스 TIME! (MAMAMOO & GFRIEND) l EP.1"
      },
      {
        "source": "youtube",
        "vid": "4N8G7eOzMsI",
        "title": "Hit The Stage [단독선공개]모모VS김청하, #섹시댄스대결 (오늘밤 11시) 160810 EP.3"
      },
      {
        "source": "youtube",
        "vid": "3AIhcQRmin0",
        "title": "BJ겨울BJ冬天最新热舞191024加速的跳舞加速的抖动"
      },
      {
        "source": "youtube",
        "vid": "95Pw72jjGww",
        "title": "국내 의자댄스 일인자"
      },
      {
        "source": "youtube",
        "vid": "ov0TQjmR87U",
        "title": "BJ 섹시 댄스 먹방 여캠 노출 아프리카 afreecaTV KPOP sexy dance korean webcam cute girl"
      },
      {
        "source": "youtube",
        "vid": "toDSKSN34Uk",
        "title": "BJ 섹시 댄스 먹방 여캠 노출 아프리카 afreecaTV KPOP sexy dance korean webcam cute girl"
      },
      {
        "source": "youtube",
        "vid": "nXm85bzPhJU",
        "title": "Yuzzang BJ유짱♥   Wonder Girls Tell Me cover dance"
      },
      {
        "source": "youtube",
        "vid": "EqJ1kYbj0Ms",
        "title": "berry0314 - Igloo - KISS OF LIFE"
      },
      {
        "source": "youtube",
        "vid": "x7e1Xyyeu38",
        "title": "CrazyCat(폰)’Hyper dance’ Official audio"
      },
      {
        "source": "youtube",
        "vid": "F47Yr8-wTgU",
        "title": "Tilda (틸다) - Korean Dance #video #girl #viralvideo #fypviral #fyp"
      },
      {
        "source": "youtube",
        "vid": "sIqmbucEvug",
        "title": "Yuzzang BJ유짱♥   Ai Otsuka Sakuranbod dance 6"
      },
      {
        "source": "youtube",
        "vid": "uIs49NYLY_Q",
        "title": "BJ 섹시 댄스 패치 노출"
      },
      {
        "source": "youtube",
        "vid": "xfacCk96g6w",
        "title": "2026.12.25 크리스마스 특집 SOOP 숲 프릭업스튜디오 아뮤소 112회 라이브 류부남,안예슬띠,조빅코,임가영.강수영,황지상,리율,유아냥E,마루,이즈,치비,이나"
      },
      {
        "source": "youtube",
        "vid": "aOChpGLSGqY",
        "title": "김소희, 숨 막히는 ‘섹시 댄스 작렬’ @K팝스타&프렌즈 20170625"
      },
      {
        "source": "youtube",
        "vid": "ssjq1hhvqUg",
        "title": "스트리머 크롭·미니 댄스 레전드만 모았습니다｜유은·나무늘봉순·혜루찡 직캠"
      },
      {
        "source": "youtube",
        "vid": "cJJGqwvXDj0",
        "title": "스트리머 크롭·오프숄더 댄스 레전드만 모았습니다｜유은·나무늘봉순·앙체리 직캠"
      },
      {
        "source": "youtube",
        "vid": "sk1uQWRX73Y",
        "title": "바차타 몸짱근육남 & 미녀누나 감각적 바차타댄스💛 준마이 & 로하 💚 바야 클럽 파티 #라틴댄스 #바차타 #살사 #파티 #댄스 #dance"
      },
      {
        "source": "youtube",
        "vid": "z04DIG7Sh2g",
        "title": "Yang Yu-jeong (양유정), Korean Dance  #video #girl #viralvideo #fypviral"
      },
      {
        "source": "youtube",
        "vid": "n5ZwkHrvb1Q",
        "title": "단발 크리스마스 레드 화이트 코디 & 밝은 미소 댄스 리뷰"
      },
      {
        "source": "youtube",
        "vid": "6CjagYoDaDE",
        "title": "2026.12.25 크리스마스 특집 SOOP 숲 프릭업스튜디오 아무소 112회 라이브 류부남,안예슬띠,조빅코,임가영.강수영,황지상,리율,유아냥E,마루,이즈,치비,이나"
      },
      {
        "source": "youtube",
        "vid": "KmBzTo5Qr6Y",
        "title": "KBJ Dance | BJ댄스 | Korean BJ Dance #jjine0127"
      },
      {
        "source": "youtube",
        "vid": "WXVZCheFH8o",
        "title": "실패하면 지옥의 연장 방송... 15연승 도전하는 댄스 BJ들의 치열한 혈투! #dance"
      },
      {
        "source": "youtube",
        "vid": "K5k2Hp-GdI0",
        "title": "BJ옐랑   섹시댄스Sexy Dance   코카인   아프리카TV VOD #002"
      },
      {
        "source": "youtube",
        "vid": "Ws51gI253qs",
        "title": "BJ유짱♥   섹시댄스Sexy Dance   코카인   아프리카TV VOD #003"
      },
      {
        "source": "youtube",
        "vid": "6e1DvJdpFb8",
        "title": "설링♥   섹시댄스Sexy Dance   18+ Korean BJ Dance VOD #008"
      },
      {
        "source": "youtube",
        "vid": "Om6bMExCVB0",
        "title": "Korean BJ Dance Cover 🔥 Fancam 260525"
      },
      {
        "source": "youtube",
        "vid": "nWtMnfFS9ek",
        "title": "Kbj-sexy Dance 69 #korean #dance #fyp #viral #dancevideo "
      },
      {
        "source": "youtube",
        "vid": "Z2YdjyJvt1c",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1033"
      },
      {
        "source": "youtube",
        "vid": "0IMnpOg1Qw4",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1072"
      },
      {
        "source": "youtube",
        "vid": "o0Vxrbxi0uQ",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1056"
      },
      {
        "source": "youtube",
        "vid": "tHrjWiAdu80",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part37"
      },
      {
        "source": "youtube",
        "vid": "_5mjrlfu2Ds",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1286"
      },
      {
        "source": "youtube",
        "vid": "iuliRMrzOi4",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part31"
      },
      {
        "source": "youtube",
        "vid": "EWx7pDi3uRQ",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part228"
      },
      {
        "source": "youtube",
        "vid": "JVmAK1jEkpw",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part607"
      },
      {
        "source": "youtube",
        "vid": "Tj1ljafQ-us",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part402"
      },
      {
        "source": "youtube",
        "vid": "zTDBnmAxHSQ",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part992"
      },
      {
        "source": "youtube",
        "vid": "InWiqHyK3rU",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1192"
      },
      {
        "source": "youtube",
        "vid": "NnGMXCTbLwk",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part86"
      },
      {
        "source": "youtube",
        "vid": "HWUtvcctn-k",
        "title": "The-Dance-Everyone-Is-Watching-KBJ-Korean-PandaLive-pandaclass-pandalive-jinri-part54"
      },
      {
        "source": "youtube",
        "vid": "dxJj0aElCYs",
        "title": "The-Dance-Everyone-Is-Watching-KBJ-Korean-PandaLive-pandaclass-pandalive-jinri-part8"
      },
      {
        "source": "youtube",
        "vid": "17VLx9pOje0",
        "title": "The-Dance-Everyone-Is-Watching-KBJ-Korean-PandaLive-pandaclass-pandalive-jinri-part10"
      },
      {
        "source": "youtube",
        "vid": "hjVSEgr3PV0",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part206"
      },
      {
        "source": "youtube",
        "vid": "FJeoe1r6LDw",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1087"
      },
      {
        "source": "youtube",
        "vid": "YiPjGryLEQA",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part611"
      },
      {
        "source": "youtube",
        "vid": "xdV6zKkc9Ns",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "IjwQF7erE1Q",
        "title": "시예♥   섹시댄스Sexy Dance   아프리카TV VOD   18+ Korean BJ Dance #003"
      },
      {
        "source": "youtube",
        "vid": "2TtOW5lAbQg",
        "title": "KD26 K-POP KOREA BJ  SEXY DANCE 섹시댄스 인스타 네오 - 따뜻한날에 입기 좋은 새 옷을 샀다o(｀ω´ )o#네오#BJ댄스#BJ네오"
      },
      {
        "source": "youtube",
        "vid": "rnc-kTUd3WM",
        "title": "Just learnt this dance ❤️"
      },
      {
        "source": "youtube",
        "vid": "HHAlEAEhMCU",
        "title": "KD26 K POP KOREA BJ SEXY DANCE 섹시댄스 인스타 - S2 따라 해~ 💕💕#RUDE #하츠투하츠 #hearts2hearts #따라해챌린지 #challenge"
      },
      {
        "source": "youtube",
        "vid": "JIqWAJ9wQJ4",
        "title": "PandaClass Pandalive Live Dance Highlights [4K] | Vol. 05"
      },
      {
        "source": "youtube",
        "vid": "a1HVGrq4T6w",
        "title": "BJ유짱♥   섹시댄스Sexy Dance   코카인   아프리카TV VOD #004"
      },
      {"source": "youtube", "vid": "2qV0tZY3zDU", "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV [131]"},
      {"source": "soop", "vid": "215525091", "title": "SOOP VOD 2026-12-16"},
      {"source": "soop", "vid": "215916723", "title": "SOOP VOD 2026-12-21"},
      {"source": "soop", "vid": "215028085", "title": "SOOP VOD 2026-12-11"},
      {"source": "soop", "vid": "214810847", "title": "SOOP VOD 2026-12-08"},
      {"source": "soop", "vid": "215858321", "title": "강수영 SOOP 2026-12-21"},
      {"source": "soop", "vid": "216331715", "title": "양유정 SOOP 2026-12-26"},
      {"source": "soop", "vid": "216108597", "title": "SOOP VOD 2026-12-23"},
      {"source": "soop", "vid": "215857149", "title": "강수영 SOOP 2026-12-20"},
      {"source": "soop", "vid": "215947345", "title": "강수영 SOOP 2026-12-22"},
      {"source": "soop", "vid": "215686975", "title": "강수영 SOOP 2026-12-18"},
      {
        "source": "youtube",
        "vid": "_H9RfntHMsQ",
        "title": "하루S2 - 섹시댄스 (Sexy dance) - Afreecatv | Hot Korean Girl BJ Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "voDLlAwXPUs",
        "title": "밍츄ఇ 250523 비키니 댄스 bikini dance free view (밍츄ఇ sumin2005)"
      },
      {
        "source": "youtube",
        "vid": "Mkt8WgfGoWY",
        "title": "Korean Hot Sexy BJ Dance 💙 섹시댄스 Bj #13 ❤️  레전드 의상 - Touch my body"
      },
      {
        "source": "youtube",
        "vid": "PcqOwqkB4rU",
        "title": "😮😮😮BJ Dance(Bikini) | 비키니 댄스 | god_lita(갓리타) | Neo, Jeiff-Hold Up"
      },
      {
        "source": "youtube",
        "vid": "Vcat7d_9-ts",
        "title": "😃😱BJ Dance(Bikini) | 비키니 댄스 | god_lita(갓리타) | All Designer (Low Tempo Edit)"
      },
      {
        "source": "youtube",
        "vid": "ZmyBUqmVQYQ",
        "title": "KD26 K-POP KOREA BJ SEXY DANCE 🎶 은비 | 청량한 풀빌라 비키니 댄스 💙 Summer Pool Villa Dance 4K #BJ은비#Dance#Summer"
      },
      {
        "source": "youtube",
        "vid": "vexV3OetGB8",
        "title": "KBJ Dance Vibes Sexy Red & Black Lingerie Bold Outfit 🔥🔥🔥"
      },
      {
        "source": "youtube",
        "vid": "rgbTsKBJsyg",
        "title": "KBJ Sexy Red Lingerie Look 🔥 Black Cardigan Outfit Dance Vibes"
      },
      {
        "source": "youtube",
        "vid": "0uPb2ToFjOg",
        "title": "KD26 K-POP KOREA BJ  SEXY DANCE 섹시댄스 인스타 K Pop -  🔥Korean Performance Cover 260328#챌린지#댄스챌린지#댄스#커버댄스"
      },
      {
        "source": "youtube",
        "vid": "aSAGuj24GrU",
        "title": "4K Korean BJ dance / Cute Girl / 韩国女主播 / 热舞 / Hot Dance / Sexy dance"
      },
      {
        "source": "youtube",
        "vid": "qN41Vzd151A",
        "title": "4K Best Korean BJ Dance / Hot Dance / 韩国女主播热舞 / 主播跳舞 /Sexy dance"
      },
      {
        "source": "youtube",
        "vid": "eetynoppN8c",
        "title": "설링♥   섹시댄스Sexy Dance   18+ Korean BJ Dance #008"
      },
      {
        "source": "youtube",
        "vid": "PoUpEUnFTWQ",
        "title": "Do you like Chinese beauty anchors such as sexy hot dance?虎牙美女主播陈莫沫性感热舞 直接引来超管蹲守"
      },
      {
        "source": "youtube",
        "vid": "GAZmyMh1T_c",
        "title": "KD 2026 🎥 K-POP IDOL DANCE 시크릿 전효성 SEXY, CONFIDENT, HYOSUNG 💃 매혹적인 댄스 퍼포먼스 4K Fancam#전효성#시크릿#섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "3VaHOL_0_pM",
        "title": "KD26 K-POP KOREA BJ SEXY DANCE 섹시댄스 인스타 🎶 하윤 - GG EZ | ATEEZ 댄스 커버 #Shorts#하윤#Hayun#GGEZ#ATEEZ#에이티즈"
      },
      {
        "source": "youtube",
        "vid": "cYBnmizJ9zU",
        "title": "KD26 K-POP KOREA BJ  SEXY DANCE 섹시댄스 인스타 Yrina - 야 다들 이거 해보래서 해봤는데 💙🤍 ㅋㅋ 어때 합격 😝✨#im_yrina#커버댄스"
      },
      {
        "source": "youtube",
        "vid": "Sb362K4AGC0",
        "title": "kbj soop afreeca sexy underboob 豹纹 比基尼 bikini sig dance"
      },
      {
        "source": "youtube",
        "vid": "4TSHFogXJp8",
        "title": "하루S2   섹시댄스Sexy Dance   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "FuE1cJWLNik",
        "title": "BJ피츄 - 섹시댄스(Sexy Dance -NONONO) - AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "-tqAkCAnnzU",
        "title": "렐리로즈  섹시댄스 민주아 AfreecaTV BJ Korean (gkwjd4822) Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "n7nzkJ11Tnc",
        "title": "AfreecaTV BJ쏘님 Korea Ssonim 尹素婉 热舞 hot sexy dance 224"
      },
      {
        "source": "youtube",
        "vid": "SEKd3z0O4GM",
        "title": "바비앙 ♡   섹시댄스Sexy Dance   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "sAEiJbjKx_E",
        "title": "섹시댄스Sexy Dance   ♥아리샤   AfreecaTV VOD 9 #000"
      },
      {
        "source": "youtube",
        "vid": "4jUhx1-MKhQ",
        "title": "지현잉♡   섹시댄스Sexy Dance   위글위글   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "50ggTz9zdDs",
        "title": "지현잉♡   섹시댄스Sexy Dance  | AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "XyxeMbspKk8",
        "title": "하루S2   섹시댄스Sexy Dance  사뿐사뿐   AfreecaTV VOD | 19+ Korean BJ"
      },
      {
        "source": "youtube",
        "vid": "h2zwTXLnxMc",
        "title": "BJ피츄 - 섹시 웨이브 댄스(Sexy Dance) - AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "p9N02JL2XY4",
        "title": "안녕난라떼야   섹시댄스Sexy Dance   No 9   AfreecaTV VOD 3 #002"
      },
      {
        "source": "youtube",
        "vid": "FUax7BFrnyo",
        "title": "지현잉♡ 섹시댄스Sexy Dance 롤린 AfreecaTV VOD | 18+ Korean Sexy Girls BJ"
      },
      {
        "source": "youtube",
        "vid": "0FvjioQ8quw",
        "title": "지현잉♡ 섹시댄스Sexy Dance 롤린 AfreecaTV VOD | 18+ Korean Sexy Girls BJ"
      },
      {
        "source": "youtube",
        "vid": "56zlYSQNfHk",
        "title": "안녕난라떼야   섹시댄스Sexy Dance   아로아로   AfreecaTV VOD #000"
      },
      {
        "source": "youtube",
        "vid": "FjnwuzUuD2g",
        "title": "도시♡   섹시댄스Sexy Dance  짧은치마 AfreecaTV VOD | 18+ Korean Sexy BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "exqElP5EKeg",
        "title": "BJ피츄   섹시댄스Sexy Dance  제로투댄스  AfreecaTV VOD | 18+ Korean Sexy Girl BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "8w_p8hXri24",
        "title": "설해♥   섹시 댄스Sexy Dance   끈적끈적   AfreecaTV VOD | 18+ BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "puVXT021m6A",
        "title": "G지삐♥   섹시댄스Sexy Dance 버블팝 AfreecaTV VOD | 18+ Korean Sexy Girls BJ"
      },
      {
        "source": "youtube",
        "vid": "sE-lo4Fyg54",
        "title": "지현잉♡ 섹시댄스Sexy Dance AfreecaTV视频"
      },
      {
        "source": "youtube",
        "vid": "sGjjb6u1zwM",
        "title": "haru 性感舞蹈  하루S2   섹시댄스Sexy Dance   야시시 | AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "h0kEIJ_tGwU",
        "title": "kbj ss021210 很黑也很美 model bikini sexy dance vlog 混剪"
      },
      {
        "source": "youtube",
        "vid": "RSF65d6_7xk",
        "title": "KBJ Dance- Black Cut-Out Dress Dance | Hot Lingerie Style Vibes 🔥"
      },
      {
        "source": "youtube",
        "vid": "IxDFIGhjMrk",
        "title": "수련SR♥   섹시댄스Sexy Dance   롤린   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "8NsU1ClwvkQ",
        "title": "설링♥   섹시 트월킹 댄스Sexy Twerking Dance   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "CcPIPi4zs08",
        "title": "지현잉♡   섹시댄스Sexy Dance   롤린   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "01gnTzjelYg",
        "title": "지현잉♡   섹시댄스Sexy Dance   No 9   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "20bDxrmXGFM",
        "title": "지현잉♡   섹시댄스Sexy Dance   야시시   아프리카TV VOD"
      },
      {
        "source": "youtube",
        "vid": "UBSnzI_I7S4",
        "title": "지현잉♡   섹시댄스Sexy Dance   롤린   AfreecaTV VOD"
      },
      {
        "source": "youtube",
        "vid": "kAxCQxvVv7U",
        "title": "지현잉♡   섹시댄스Sexy Dance   제로투댄스   아프리카TV VOD"
      },
      {
        "source": "youtube",
        "vid": "bpj6OszPFOk",
        "title": "Judy Sexy Dance 쭈디 [4K 섹시 댄스] Tomorrow is Roulette Day, it’s a dinner date! 클립더케이 내일 룰렛데이 "
      },
      {
        "source": "youtube",
        "vid": "dToWkQZtvJM",
        "title": "Sexy korean BJ Role play in lingerie.  Seduction of nurse uniforms"
      },
      {
        "source": "youtube",
        "vid": "GGyeFnyq8vM",
        "title": "🤩🤩🤩BJ Dance(Pools, Hot Tubs, and Beaches) | 비키니 댄스 | god_lita(갓리타) | 857 (DJ打碟版)"
      },
      {
        "source": "youtube",
        "vid": "gRfvZI8gyjs",
        "title": "[BJ비니] 댄스 영상/ 섹시댄스 퍼레이드!(몸매+I'm so sexy+유레카)"
      },
      {
        "source": "youtube",
        "vid": "tMJHTeFMKJ8",
        "title": "Sexy korea girl dancing - 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "qiqebrfDLLQ",
        "title": "kbj sexy twerk dance (booty bounce + terminal)"
      },
      {
        "source": "youtube",
        "vid": "eOqaFSSlyKs",
        "title": "yoon_froggy | Super hot dance | 섹시한 한국 댄스"
      },
      {
        "source": "youtube",
        "vid": "cN0BrBIQT7w",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #193"
      },
      {
        "source": "youtube",
        "vid": "N_47r67lCDc",
        "title": "韩国女主播热舞 直播 舞蹈 Korean BJ Sexy Dance SOOP Afreecatv"
      },
      {
        "source": "odysee",
        "vid": "Sexy-Dance---Korean-BJ-Hot-Girl-Dancing--163/24178001962d1248ae326214c1296abad85591fa",
        "title": "Sexy Dance   Korean BJ Hot Girl Dancing  163"
      },
      {
        "source": "odysee",
        "vid": "kbj-sexy-dance-bouncing--极品-真空-抖奶-性感-热舞-nara1105-20200710-motor/0a43518501f9a3db33de45213fd48456d3ea8f9a",
        "title": "kbj sexy dance bouncing  极品 真空 抖奶 性感 热舞 nara1105 20200710 motor"
      },
      {
        "source": "youtube",
        "vid": "syqvJpPmALU",
        "title": "Korean Bj Dance ll afreecaTv sexy dance woooooow Hot(3)"
      },
      {
        "source": "youtube",
        "vid": "O7tV0MO9nx4",
        "title": "BJ Fall {BJ가을이} ~ Hyuna Blacklist + Very Hot sexy dance"
      },
      {
        "source": "youtube",
        "vid": "ZEC4PATp5W4",
        "title": "Korean Bj Dance ll afreecaTv sexy dance woooooow Hot(1)"
      },
      {
        "source": "youtube",
        "vid": "gGN5npcZojM",
        "title": "BJ Lina {리나} ~ Hyuna LIP&HIP + JYP I'm So Sexy dance"
      },
      {
        "source": "youtube",
        "vid": "uu-p7REIjD4",
        "title": "BJ Rora {Bj한로라} ~ HYUNA Lip&HIP Sexy cover dance"
      },
      {
        "source": "youtube",
        "vid": "KaCglpJXOKw",
        "title": "Korean busty sexy girl dances so seductively 2 hours of live dance selections 直播热舞精选2小时"
      },
      {
        "source": "youtube",
        "vid": "LvZ6RmM5y8s",
        "title": "Korean Bj Dance ll afreecaTv sexy dance woooooow Hot(2)"
      },
      {
        "source": "youtube",
        "vid": "GFkaz6T7q3A",
        "title": "韩国美女主播性感热舞 纯享版 全是热舞 Korean busty sexy girl dances so seductively"
      },
      {
        "source": "youtube",
        "vid": "RKA_5oOMNI0",
        "title": "BJ Rang {BJ랑} ~ Party Train + GDFR + Shots sexy dance"
      },
      {
        "source": "youtube",
        "vid": "yZrlItyVdUg",
        "title": "china huay Sexy Beauty Hot Dance 虎牙美女主播 陈莫沫"
      },
      {
        "source": "youtube",
        "vid": "mi8-rH7vIEM",
        "title": "BJ Ayeon {이아연님} ~ Turbotronic Hot Body sexy dance"
      },
      {
        "source": "youtube",
        "vid": "q8nos2aTk3w",
        "title": "여캠댄스 sexy dance!  춤 연습 했다."
      },
      {
        "source": "youtube",
        "vid": "qBpYpuzRVOo",
        "title": "SEXY KOREAN GIRL DANCE BJ AFREECA TV HOT🔞🔞🔞#47"
      },
      {
        "source": "youtube",
        "vid": "wO1N7y9oHTM",
        "title": "韩国女主播热舞 直播 舞蹈 Korean BJ Sexy Dance SOOP Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "kGkRdJgYPbw",
        "title": "韩国女主播热舞 直播 舞蹈 Korean BJ Sexy Dance SOOP Afreecatv simbi0914"
      },
      {
        "source": "youtube",
        "vid": "n8Kl9OJsCPg",
        "title": "韩国女主播热舞 直播 舞蹈 Korean BJ Sexy Dance SOOP Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "0MHuvRSGtnc",
        "title": "BJ Sexy Dance 🔥 Korean Hot Cover 09/05/26"
      },
      {
        "source": "youtube",
        "vid": "hQbmF7q7alk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #191"
      },
      {
        "source": "youtube",
        "vid": "KovlrfZpYeY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #175"
      },
      {
        "source": "youtube",
        "vid": "xnUAnHn8SWE",
        "title": "DJ Soda Sexy dance - Hot afreecaTV  2015"
      },
      {
        "source": "youtube",
        "vid": "TuD0j6L3fRU",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "Qkaezl2TeAk",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "t8ZvmsGk2hQ",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "Z3EpydbYr6k",
        "title": "DJ Soda Sexy dance Hot afreeca 2015 3"
      },
      {
        "source": "youtube",
        "vid": "sDKph7ngsCU",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "e6gxCEyNAv4",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "ruR9I7dQQmY",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "AMdZqv9yWuk",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞2"
      },
      {
        "source": "youtube",
        "vid": "1hJfxR8zRLQ",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "pab3L3P-h0U",
        "title": "afreecaTV - BJ햄찡（Hamjjing） 性感露背热舞（Rollin）  200916            Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "DiOQl36K34Q",
        "title": "Korean BJ Sexy Dance  Hot Pink AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "tNoOnxLur5w",
        "title": "korea bj hot sexy dance #구독 #좋아요 #bj #korea #kpop #dance #viral #funny #fyp #쇼츠 #알림설정 #댓글"
      },
      {
        "source": "youtube",
        "vid": "cGq1dRy7jvA",
        "title": "韩国主播 热舞 骚舞 muse62 Korean BJ Sexy Dance Pandatv"
      },
      {
        "source": "youtube",
        "vid": "K_CFteLZKvc",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 2609018"
      },
      {
        "source": "youtube",
        "vid": "g8Nfmw18G8I",
        "title": "Hot Korean bj girls sexy K pop dance"
      },
      {
        "source": "youtube",
        "vid": "PFuUfK5dLoQ",
        "title": "Sexy dance hot streamer from Korea part 1"
      },
      {
        "source": "youtube",
        "vid": "snIT9l6nqpg",
        "title": "Sexy Korean Dance   Girl Sexy Stream   Hot Streamer"
      },
      {
        "source": "youtube",
        "vid": "YymKakjtLVU",
        "title": "Best Sexy Hot Dance Show BJ Korean Girl Live Video Bouncing Babe"
      },
      {
        "source": "youtube",
        "vid": "9dKzqIpq4fM",
        "title": "Hot and sexy BJ Park Garin dance cover  Mommae"
      },
      {
        "source": "youtube",
        "vid": "WDeIMgqq_OU",
        "title": "Hot and sexy BJ Ssonim dance cover  COME HERE"
      },
      {
        "source": "youtube",
        "vid": "hGFVcG26VSg",
        "title": "Jeehyeoun - Hot Pink (Sexy KBJ Dance)"
      },
      {
        "source": "youtube",
        "vid": "Ti3WeMnn22A",
        "title": "混剪 | BJ 徐宅宅 斗鱼 sexy dance remix |  扑克摇 I'm So Hot7V (Remix) | Preview Version"
      },
      {
        "source": "youtube",
        "vid": "0uwpH9z1wqY",
        "title": "KBJ Dance  Black Sheer Top & Lingerie Vibes 🔥"
      },
      {
        "source": "youtube",
        "vid": "ECMS72UFDRI",
        "title": "KBJ Dance Vibes– Sexy Police Girl (Hot Moves 🔥)"
      },
      {
        "source": "youtube",
        "vid": "-m1YrSPr6m8",
        "title": "KBJ Dance Vibes 🔥 White Lingerie Outfit"
      },
      {
        "source": "youtube",
        "vid": "QC7G7w9EB4Q",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "uJJ7d3NY-1E",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "FSISp5nyW9o",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "RvBED6S7cpY",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "3AU6NLl2GfY",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "JSt07m4Q-VM",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "5vqqdW8WoM4",
        "title": "Korean girl Sexy dance - Hot afreecatv 2015"
      },
      {
        "source": "youtube",
        "vid": "GrzJSGgZ0OA",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "uDeYjfhQhqY",
        "title": "DJ Soda Sexy dance - Hot afreecaTV  2015"
      },
      {
        "source": "youtube",
        "vid": "5k1cJSPflSU",
        "title": "DJ Soda Sexy dance - Hot afreecaTV  2015"
      },
      {
        "source": "youtube",
        "vid": "0escMRPJjPU",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "RTAvfPFdtsc",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "5cbC1B33Cok",
        "title": "DJ Leng Yein Sexy dance At Prodigy KL - Hot DJ sexy 2015"
      },
      {
        "source": "youtube",
        "vid": "tmlh92DM0Ug",
        "title": "DJ Leng Yein Sexy dance - Hot DJ sexy 2015"
      },
      {
        "source": "youtube",
        "vid": "7GTHCYOQ7Ok",
        "title": "DJ Soda Sexy dance - Hot AfreecaTV 2015"
      },
      {
        "source": "youtube",
        "vid": "LkJW_e2U04w",
        "title": "DJ Soda Sexy dance - Hot afreeca  2015"
      },
      {
        "source": "youtube",
        "vid": "DpoIYE69tlU",
        "title": "DJ Soda sexy dance - Hot Dj sexy  2015"
      },
      {
        "source": "youtube",
        "vid": "wZZNFAVjzqI",
        "title": "Hot girl belly dance sexy 2015"
      },
      {
        "source": "youtube",
        "vid": "4sDqeTngYsA",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 261114"
      },
      {
        "source": "youtube",
        "vid": "B8Un1Dhw4Zo",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 261103"
      },
      {
        "source": "youtube",
        "vid": "cTvT1WPxfqU",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 261031"
      },
      {
        "source": "youtube",
        "vid": "TlPUh_JLdBA",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260918"
      },
      {
        "source": "youtube",
        "vid": "eZfIOVSp-JY",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260913"
      },
      {
        "source": "youtube",
        "vid": "-TpphPSS5nA",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 2609013"
      },
      {
        "source": "youtube",
        "vid": "kyDlBMwSvDI",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260829"
      },
      {
        "source": "youtube",
        "vid": "44ukMSF2rNE",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260821"
      },
      {
        "source": "youtube",
        "vid": "XDcbbFOZk9s",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260807"
      },
      {
        "source": "youtube",
        "vid": "YnI1wGWN1q4",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260717"
      },
      {
        "source": "youtube",
        "vid": "QG8Cy9rpcOM",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260608"
      },
      {
        "source": "youtube",
        "vid": "W21kmGEaTko",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260604"
      },
      {
        "source": "youtube",
        "vid": "ycreZGWAujI",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260525"
      },
      {
        "source": "youtube",
        "vid": "w3LZeMEUnxE",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260523"
      },
      {
        "source": "youtube",
        "vid": "uXl5dPh3p3w",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260519"
      },
      {
        "source": "youtube",
        "vid": "u3qPEmq3www",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260515"
      },
      {
        "source": "youtube",
        "vid": "ouXEMr_59qQ",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260509"
      },
      {
        "source": "youtube",
        "vid": "KXgkbEPtru4",
        "title": "BJ Sexy Dance 🔥  Korean Hot Cover 260502"
      },
      {
        "source": "youtube",
        "vid": "79ybJt9eHaU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #185"
      },
      {
        "source": "youtube",
        "vid": "zZyxDJkUfbY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #192"
      },
      {
        "source": "youtube",
        "vid": "bRKfLrwMhVI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #155"
      },
      {
        "source": "youtube",
        "vid": "MfAIxjnLxh4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #158"
      },
      {
        "source": "youtube",
        "vid": "yqZCgn_yGNo",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #71"
      },
      {
        "source": "youtube",
        "vid": "ee72exTvO7Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #95"
      },
      {
        "source": "youtube",
        "vid": "otY5QqmKAPM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #136"
      },
      {
        "source": "youtube",
        "vid": "b14NU2p5P8M",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #78"
      },
      {
        "source": "youtube",
        "vid": "N5dPIudZEsA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #29"
      },
      {
        "source": "youtube",
        "vid": "uKQHfllH1tg",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #143"
      },
      {
        "source": "youtube",
        "vid": "te4NA4-UnH0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #132"
      },
      {
        "source": "youtube",
        "vid": "-arawEZU9VQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #135"
      },
      {
        "source": "youtube",
        "vid": "DX5xBZlayuM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #154"
      },
      {
        "source": "youtube",
        "vid": "nRbmFNrxx2A",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #9"
      },
      {
        "source": "youtube",
        "vid": "azGE69briZg",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #30"
      },
      {
        "source": "youtube",
        "vid": "FKqYkyhUQ5o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #46"
      },
      {
        "source": "youtube",
        "vid": "cN_Kq3l9hno",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #166"
      },
      {
        "source": "youtube",
        "vid": "1u-hsmuN0GM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #37"
      },
      {
        "source": "youtube",
        "vid": "lX6zuv6UTaA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #128"
      },
      {
        "source": "youtube",
        "vid": "H7Uc6Q4MXKE",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #15"
      },
      {
        "source": "youtube",
        "vid": "JY4pxUc_vHs",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #96"
      },
      {
        "source": "youtube",
        "vid": "fvi8q0Pxtpo",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #7 (dance dance dance)"
      },
      {
        "source": "youtube",
        "vid": "-7__6692ssM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #62"
      },
      {
        "source": "youtube",
        "vid": "xedYK1QIe9M",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #137"
      },
      {
        "source": "youtube",
        "vid": "1QFdDTAg9bk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #52"
      },
      {
        "source": "youtube",
        "vid": "f6H9wJpde8Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #134"
      },
      {
        "source": "youtube",
        "vid": "k-_-Mo-B8LI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #131"
      },
      {
        "source": "youtube",
        "vid": "RTLOQkut8kw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #22  (Arisha | 아리샤 )"
      },
      {
        "source": "youtube",
        "vid": "q1reXGQR7q8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #162"
      },
      {
        "source": "youtube",
        "vid": "BgfEERrUgdg",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #90"
      },
      {
        "source": "youtube",
        "vid": "0crnV2INWZc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing (Valentine's Day Special)"
      },
      {
        "source": "youtube",
        "vid": "I1TEoF_NVWA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #129"
      },
      {
        "source": "youtube",
        "vid": "quH57xmwX0o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #120"
      },
      {
        "source": "youtube",
        "vid": "9w4GUQKwjzc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #13"
      },
      {
        "source": "youtube",
        "vid": "JS6dvsA3o38",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #124"
      },
      {
        "source": "youtube",
        "vid": "XdeW4t7-rf4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #41"
      },
      {
        "source": "youtube",
        "vid": "2DJnvCcun_Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #188"
      },
      {
        "source": "youtube",
        "vid": "WmD_JwLpQcc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #157"
      },
      {
        "source": "youtube",
        "vid": "PHRqJzHSVe8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #85"
      },
      {
        "source": "youtube",
        "vid": "4jpKzXoeUJ4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #92"
      },
      {
        "source": "youtube",
        "vid": "PdOlXG6E9ok",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #139"
      },
      {
        "source": "youtube",
        "vid": "3UISJWuhx9s",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #25"
      },
      {
        "source": "youtube",
        "vid": "mTnLg-rvGk4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #82"
      },
      {
        "source": "youtube",
        "vid": "YkZuOPLgq7Q",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #3"
      },
      {
        "source": "youtube",
        "vid": "swTSwX-9r1g",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #89"
      },
      {
        "source": "youtube",
        "vid": "nlz78_F0GeQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #54"
      },
      {
        "source": "youtube",
        "vid": "jP4mqU_TodQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #49"
      },
      {
        "source": "youtube",
        "vid": "98xYyx6L5Tw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #117"
      },
      {
        "source": "youtube",
        "vid": "VR_hqaBTH0o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #171"
      },
      {
        "source": "youtube",
        "vid": "8gvaJQg0IKU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #65"
      },
      {
        "source": "youtube",
        "vid": "ad9tg5MyL5A",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #141"
      },
      {
        "source": "youtube",
        "vid": "u52qw9B1Kec",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #151"
      },
      {
        "source": "youtube",
        "vid": "8Ko_K3pa5zM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #24"
      },
      {
        "source": "youtube",
        "vid": "Nd_4a8oHSQw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #198"
      },
      {
        "source": "youtube",
        "vid": "wmK6DFwQ5gs",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #99"
      },
      {
        "source": "youtube",
        "vid": "f_uia3g_Gfk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #75"
      },
      {
        "source": "youtube",
        "vid": "4ch5TU2lT-4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #161"
      },
      {
        "source": "youtube",
        "vid": "-Yrahsz8B00",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing | Dance Monkey(remix) #45"
      },
      {
        "source": "youtube",
        "vid": "q-6pP9N5JZc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #126"
      },
      {
        "source": "youtube",
        "vid": "3RQ1MwzatI8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #170"
      },
      {
        "source": "youtube",
        "vid": "gx_7APntKEo",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #114"
      },
      {
        "source": "youtube",
        "vid": "eP2H3WpPQIY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #169"
      },
      {
        "source": "youtube",
        "vid": "dZWK6_yziZw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #178"
      },
      {
        "source": "youtube",
        "vid": "OBvrmdsB4-I",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #112"
      },
      {
        "source": "youtube",
        "vid": "k1uRujJEZoM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #159"
      },
      {
        "source": "youtube",
        "vid": "Hz7WKHXOKVc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #133"
      },
      {
        "source": "youtube",
        "vid": "S8y9ii_teI4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #61"
      },
      {
        "source": "youtube",
        "vid": "tPeOxNRjBZ8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #146"
      },
      {
        "source": "youtube",
        "vid": "ZvmqLcuAOF8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing | Twerk Dance #83"
      },
      {
        "source": "youtube",
        "vid": "bcfT1e-GAow",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #91"
      },
      {
        "source": "youtube",
        "vid": "1lT9NcWm87A",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #168"
      },
      {
        "source": "youtube",
        "vid": "uWZV-vUb5HY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #57"
      },
      {
        "source": "youtube",
        "vid": "lhw4d4pbow0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #101"
      },
      {
        "source": "youtube",
        "vid": "UmsQxltCKwk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #84"
      },
      {
        "source": "youtube",
        "vid": "3iuW1nfVgb4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #149"
      },
      {
        "source": "youtube",
        "vid": "KsK0ron2Kog",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #160"
      },
      {
        "source": "youtube",
        "vid": "nhn73SSBtY4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #148"
      },
      {
        "source": "youtube",
        "vid": "NQMeO2YLDG4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #66"
      },
      {
        "source": "youtube",
        "vid": "7bX_E68AhWw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #190"
      },
      {
        "source": "youtube",
        "vid": "9vdFr4OWTB0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #102"
      },
      {
        "source": "youtube",
        "vid": "Rv8zT17mIBA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #167"
      },
      {
        "source": "youtube",
        "vid": "AzzsWz0qBb4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #74"
      },
      {
        "source": "youtube",
        "vid": "wKwLXA1KVLM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #36"
      },
      {
        "source": "youtube",
        "vid": "3hLeUuGvkXo",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #123"
      },
      {
        "source": "youtube",
        "vid": "9RUN1cTfkVU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #8"
      },
      {
        "source": "youtube",
        "vid": "wlKoIOJET9M",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #113"
      },
      {
        "source": "youtube",
        "vid": "1iBq3LJzfuU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #93"
      },
      {
        "source": "youtube",
        "vid": "VzAf2AHr72Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #174"
      },
      {
        "source": "youtube",
        "vid": "ZV4DfOut5q4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #43"
      },
      {
        "source": "youtube",
        "vid": "4T4WCVVg1Cc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #176"
      },
      {
        "source": "youtube",
        "vid": "Fsb_zK6mPqc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #183"
      },
      {
        "source": "youtube",
        "vid": "nGBFcJ5p2C8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #108"
      },
      {
        "source": "youtube",
        "vid": "gT0jzrBYK60",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #48  (Arisha | 아리샤 )"
      },
      {
        "source": "youtube",
        "vid": "_DYz43OjXso",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #10"
      },
      {
        "source": "youtube",
        "vid": "Xq-TM8gvC8M",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #196"
      },
      {
        "source": "youtube",
        "vid": "0p7X4CYnmvk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #94"
      },
      {
        "source": "youtube",
        "vid": "MrsMDh290dY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #164"
      },
      {
        "source": "youtube",
        "vid": "S3S9cdoZp3Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #18"
      },
      {
        "source": "youtube",
        "vid": "nM2JwEfUZx0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #121"
      },
      {
        "source": "youtube",
        "vid": "x13kUHJ3UCA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #144"
      },
      {
        "source": "youtube",
        "vid": "2lX3Rd-go3g",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #63"
      },
      {
        "source": "youtube",
        "vid": "T2OanQBIMRk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #197"
      },
      {
        "source": "youtube",
        "vid": "uxnXGrLezvI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing | Twerk Dance #79"
      },
      {
        "source": "youtube",
        "vid": "M9NYwCUolS0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #97"
      },
      {
        "source": "youtube",
        "vid": "kLF1wH8YUOE",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #125"
      },
      {
        "source": "youtube",
        "vid": "EAHN8ctIy74",
        "title": "D.Va Sexy Dance - Korean BJ Hot Girl Dancing #88"
      },
      {
        "source": "youtube",
        "vid": "OdSEG4OKazY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #107"
      },
      {
        "source": "youtube",
        "vid": "YP-3VyGWunU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #122"
      },
      {
        "source": "youtube",
        "vid": "aXncoSkVNUQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #186"
      },
      {
        "source": "youtube",
        "vid": "l1Sc08dDhB0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #116"
      },
      {
        "source": "youtube",
        "vid": "xZK01s6HQp4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #32"
      },
      {
        "source": "youtube",
        "vid": "u6i77Ct1_fs",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #100"
      },
      {
        "source": "youtube",
        "vid": "Oks78my4x54",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #142"
      },
      {
        "source": "youtube",
        "vid": "WgIi0zz_Ehs",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #55"
      },
      {
        "source": "youtube",
        "vid": "lvR_6O2jdvM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #130"
      },
      {
        "source": "youtube",
        "vid": "yLWBnTWcrew",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #76"
      },
      {
        "source": "youtube",
        "vid": "xn7ST3iTND8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #64"
      },
      {
        "source": "youtube",
        "vid": "fZWstc_8B3U",
        "title": "ドピフルhttps://vt.tiktok.com/ZSgeoLVkU/#SOOP #섹시댄스 #섹시 #댄스 #댄스커버 #핫댄스 #매력적인사람"
      },
      {
        "source": "youtube",
        "vid": "nyHWsIDqjEU",
        "title": "[BJ 서아] Korean Hot Girl Sexy Dance 01"
      },
      {
        "source": "youtube",
        "vid": "I-G-hNkyxaI",
        "title": "🔥 Popular Korean BJ | Sexy Dance Performance & Hot Moments |  DEC 2026 오한나"
      },
      {
        "source": "youtube",
        "vid": "adPpaWh_ug8",
        "title": "🔥 Popular Korean BJ | Sexy Dance Performance & Hot Moments |  DEC 2026 오한나"
      },
      {
        "source": "youtube",
        "vid": "xWNbKaL1N_o",
        "title": "【SEXY DANCE】Korean BJ Girl Hot Sexy Dance #2"
      },
      {
        "source": "youtube",
        "vid": "rLSrSPvb8tE",
        "title": "[BJ 서아] Korean Hot Girl Sexy Dance 05"
      },
      {
        "source": "youtube",
        "vid": "0CNQhLpCHj0",
        "title": "kbj korean bj hot sexy girls kpop dance"
      },
      {
        "source": "youtube",
        "vid": "ylaovlcFm6M",
        "title": "🔥 Popular Korean BJ | Sexy Dance Performance & Hot Moments |  DEC 2026 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "wIx1O69hNmI",
        "title": "【sooflower/混剪】摩托摇 오토바이 RAIDER~｜sooflower｜韩国BJ｜Twitch｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "0ZLOCrN4oQU",
        "title": "【Minana呀/混剪】滋滋滋~｜动感光波｜米娜｜斗鱼｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "oV4OuGAof7o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #187"
      },
      {
        "source": "youtube",
        "vid": "ZLaRJ8Ekq3U",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #184"
      },
      {
        "source": "youtube",
        "vid": "fetL67-W9yc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #182"
      },
      {
        "source": "youtube",
        "vid": "T33sMLbVWTA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #180"
      },
      {
        "source": "youtube",
        "vid": "AR2CU38D0hI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #179"
      },
      {
        "source": "youtube",
        "vid": "g_g1WAdMWMI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #177"
      },
      {
        "source": "youtube",
        "vid": "tWlvjY8RdMU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #173"
      },
      {
        "source": "youtube",
        "vid": "q2Rm7pdtmPw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #172"
      },
      {
        "source": "youtube",
        "vid": "J_n2pFFmsN0",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #165"
      },
      {
        "source": "youtube",
        "vid": "o2WyC-fbwVw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #163"
      },
      {
        "source": "youtube",
        "vid": "teXizr7Y1tQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #156"
      },
      {
        "source": "youtube",
        "vid": "uNPKlybOe1w",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #153"
      },
      {
        "source": "youtube",
        "vid": "Fxjzdg2M9PY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #152"
      },
      {
        "source": "youtube",
        "vid": "CTatx2p0Gk4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #147"
      },
      {
        "source": "youtube",
        "vid": "w19IVW9raGg",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #145"
      },
      {
        "source": "youtube",
        "vid": "RfYQLGZBq9Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #140"
      },
      {
        "source": "youtube",
        "vid": "fBnhlrWMwxI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #138"
      },
      {
        "source": "youtube",
        "vid": "qmjE--g6iY8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #127"
      },
      {
        "source": "youtube",
        "vid": "xHKLTIMcETI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #119"
      },
      {
        "source": "youtube",
        "vid": "mN50w1ESi9o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #118"
      },
      {
        "source": "youtube",
        "vid": "AswxhrnscWs",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #115"
      },
      {
        "source": "youtube",
        "vid": "n49cogK-XE8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #111"
      },
      {
        "source": "youtube",
        "vid": "HdVpwEo7dmc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #110"
      },
      {
        "source": "youtube",
        "vid": "A9u8okimhzY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #109"
      },
      {
        "source": "youtube",
        "vid": "H1AcbjVRDrA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #106"
      },
      {
        "source": "youtube",
        "vid": "Z0tf3_TszJQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #105"
      },
      {
        "source": "youtube",
        "vid": "4J2aBDpSVx8",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #104"
      },
      {
        "source": "youtube",
        "vid": "xqLCZhhYy5o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #103"
      },
      {
        "source": "youtube",
        "vid": "d9UARbDyCtA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #98"
      },
      {
        "source": "youtube",
        "vid": "6fX-qxQLjXc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #87"
      },
      {
        "source": "youtube",
        "vid": "amgYsoNrpQY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #86"
      },
      {
        "source": "youtube",
        "vid": "Pb0BLOOxHjk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #81"
      },
      {
        "source": "youtube",
        "vid": "sxNyNTnLDHU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #80"
      },
      {
        "source": "youtube",
        "vid": "DxXMeQXjMXQ",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #77"
      },
      {
        "source": "youtube",
        "vid": "7e-Rzv7Ru80",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #73"
      },
      {
        "source": "youtube",
        "vid": "lLlZCQzds1o",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #72"
      },
      {
        "source": "youtube",
        "vid": "IcywU6dsmcY",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing | Twerk Dance #70"
      },
      {
        "source": "youtube",
        "vid": "AD2GTzigo30",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #69  (Arisha | 아리샤 )"
      },
      {
        "source": "youtube",
        "vid": "Py_Dx2r6erk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #68"
      },
      {
        "source": "youtube",
        "vid": "-Rm8cXMhSqI",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #67"
      },
      {
        "source": "youtube",
        "vid": "gJ48fNo5Vow",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #60"
      },
      {
        "source": "youtube",
        "vid": "VZkawAsRW0w",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #59"
      },
      {
        "source": "youtube",
        "vid": "MYcTueBU3nw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #51"
      },
      {
        "source": "youtube",
        "vid": "G5RwKxPwyFw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #39"
      },
      {
        "source": "youtube",
        "vid": "ulkk2JnHTmE",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #35"
      },
      {
        "source": "youtube",
        "vid": "ZE1P_Dc6shU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #34"
      },
      {
        "source": "youtube",
        "vid": "W_GDZxLQBL4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #33"
      },
      {
        "source": "youtube",
        "vid": "Z9e6QY-yMpw",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #31"
      },
      {
        "source": "youtube",
        "vid": "s5QREhtq6L4",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #28"
      },
      {
        "source": "youtube",
        "vid": "L8Y0xV9pRXk",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #27"
      },
      {
        "source": "youtube",
        "vid": "SC4gX7ulADo",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #26"
      },
      {
        "source": "youtube",
        "vid": "W4qqCSERY-Y",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #23"
      },
      {
        "source": "youtube",
        "vid": "Qlb3jIIYDfA",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #21"
      },
      {
        "source": "youtube",
        "vid": "YHLqRKNEs7g",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #19"
      },
      {
        "source": "youtube",
        "vid": "cKe5x1AbFmc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #17"
      },
      {
        "source": "youtube",
        "vid": "QattEJux87Q",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #16"
      },
      {
        "source": "youtube",
        "vid": "pLqzWWkVipU",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #14"
      },
      {
        "source": "youtube",
        "vid": "C7VT3gMiUzc",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #12"
      },
      {
        "source": "youtube",
        "vid": "knwiTecWRgM",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #11"
      },
      {
        "source": "youtube",
        "vid": "K1GKkWRyx6o",
        "title": "韩国巨乳美女主播性感sexy热舞。"
      },
      {
        "source": "odysee",
        "vid": "-KBJ-Sexy-Dance---BJ♥아리샤--바비문(Bobby-Moon)---'Ma-Baby'--홍진영-경운기춤-음악-/ff8e927c4d8799f47aca22899a0ab4b822d56d23",
        "title": " KBJ Sexy Dance   BJ♥아리샤  바비문(Bobby Moon)   'Ma Baby'  홍진영 경운기춤 음악 "
      },
      {
        "source": "youtube",
        "vid": "JDWmRHqXBcs",
        "title": "Afreecatv BJ림림 dance bikini #2"
      },
      {
        "source": "youtube",
        "vid": "04pyMmRWzso",
        "title": "Afreecatv BJ림림 dance bikini"
      },
      {
        "source": "youtube",
        "vid": "QnDem5HjEqI",
        "title": "KBJ韩国美女直播性感热舞片段2026.9.5-10 KBJ 한국 미녀 BJ의 선정적 핫댄스 방송 하이라이트 KBJの刺激的なホットダンスの放送ハイライト＃kbj#korean bj＃性感热舞"
      },
      {
        "source": "youtube",
        "vid": "9qoVss7QRBQ",
        "title": "Korean bj dance韩国女主播 黒珍 抖胸 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "Frlpin4ADl8",
        "title": "#抖胸 Bj Dance Compilation 2"
      },
      {
        "source": "youtube",
        "vid": "NhUCUdVLrKE",
        "title": "#抖胸 Bj Dance Compilation 1"
      },
      {
        "source": "youtube",
        "vid": "JziIDjF2A0I",
        "title": "BJ Haru (하루S2) - 2023 09 27 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "ndopUUiVvO4",
        "title": "BJ Haru (하루S2) - 2023 07 07 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "56FXeXlhSik",
        "title": "BJ Haru (하루S2) - 2023 08 29 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "QhXQ6OPDSLs",
        "title": "BJ Haru (하루S2) - 2023 10 02 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "rYOLsjPShMk",
        "title": "👄 KOREAN BJ DANCE 👄 สาวเกาหลี 💃섹시댄스 2021 | EP. 82"
      },
      {
        "source": "youtube",
        "vid": "WxhPR-8FKMA",
        "title": "4K Afreecatv Dance / Korean BJ dance / 韩国女主播热舞 / Hot Dance"
      },
      {
        "source": "youtube",
        "vid": "y0LIrpxqz-A",
        "title": "Korean streamer SO HOT sexy dancing"
      },
      {
        "source": "youtube",
        "vid": "ky8juOY7Eso",
        "title": "SEXY DANCING With Alinity SUPER HOT - Twitch Streamer"
      },
      {
        "source": "youtube",
        "vid": "sh2qaY6rvFk",
        "title": "BJ Haru (하루S2) - 2023 10 05 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "0NB1F_irK9c",
        "title": "BJ Haru (하루S2) - 2023 08 28 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "T4u74D-xmH0",
        "title": "BJ Haru (하루S2) - 2023 08 06 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "MG45siXiySw",
        "title": "BJ Haru (하루S2) - 2023 07 14 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "WjulIe71Ho0",
        "title": "BJ Haru (하루S2) - 2023 07 11 Lips & Hips - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "BOgyI-tqf7o",
        "title": "BJ Haru (하루S2) - 2023 07 11 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "6zTm7fRfn98",
        "title": "BJ Haru (하루S2) - 2023 07 06 Lips & Hips - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "zFnrTp08omE",
        "title": "BJ Haru (하루S2) - 2023 06 28 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "WaYrXQ3jgeI",
        "title": "BJ Haru (하루S2) - 2023 06 18 Lips & Hips - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "s1vOJOHeEwI",
        "title": "BJ Haru (하루S2) - 2023 06 13 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "ubK5COy5UGs",
        "title": "BJ Haru (하루S2) - 2023 06 05 HOTHAE - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "UUXtXETkubE",
        "title": "KBJ Midnight Black Bikini Dance 🔥 Elegant Chains & Seductive Moves"
      },
      {
        "source": "youtube",
        "vid": "5X_X8Z8IW7A",
        "title": "KBJ Dance Vibes 💃 Red Bikini and Denim Cut-offs Look"
      },
      {
        "source": "youtube",
        "vid": "xg1lBdu6fJk",
        "title": "DJ Soda in Thailand - Hot DJ sexy 2015"
      },
      {
        "source": "youtube",
        "vid": "EBs852QGBmM",
        "title": "DJ Soda in Thailand - Hot DJ sexy 2015"
      },
      {
        "source": "youtube",
        "vid": "pQyjjo67Jpw",
        "title": "Dj Trang Moon Sexy tại bar Phương Đông - HOT 2015"
      },
      {
        "source": "youtube",
        "vid": "fb4je7lixwg",
        "title": "DJ Tit Nóng Bỏng Sexy 2015 - HOT"
      },
      {
        "source": "youtube",
        "vid": "ODIdMOEJaQE",
        "title": "DJ Tina 2015  - HOT DJ SEXY"
      },
      {
        "source": "youtube",
        "vid": "OtAD_lowPf8",
        "title": "DJ Soda in Viet Nam - Hot DJ sexy"
      },
      {
        "source": "youtube",
        "vid": "3_Qb4DKLO68",
        "title": "지니 - KPOP 댄스 챌린지 모음🤍 청비키니_ver (러브어택, BAD, 체포하겠어, Dolphin, NoNoNo, 사쿠란보, NEON, 연애의조건, Hype "
      },
      {
        "source": "youtube",
        "vid": "Ya9A_iPRNnw",
        "title": "Chuserin 츄세린   Leellamarz & TOIL B B B  sexy dance"
      },
      {
        "source": "youtube",
        "vid": "ZMJRFnfu3mw",
        "title": "BJ Nana {BJ나나♡} ~ Brandon Beal + Twerk ItLike Miley + MINO BODY sexy dance"
      },
      {
        "source": "youtube",
        "vid": "9DdfbfG-dPs",
        "title": "Chuserin 츄세린   Leellamarz & TOIL B B B  sexy dance 2"
      },
      {
        "source": "youtube",
        "vid": "S9SVyh2kq2M",
        "title": "YoonHarang 윤하랑   Leellamarz & TOIL B B B  sexy dance 2"
      },
      {
        "source": "youtube",
        "vid": "NQe3pFM4xcI",
        "title": "BJ Ham JJing BJ햄찡   Leellamarz & TOIL B B B sexy dance"
      },
      {
        "source": "youtube",
        "vid": "f3oJhjpsVoE",
        "title": "20 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "OgcqGQrhYGw",
        "title": "Korean BJ Arisha Shorts Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "PAKR9deSwHw",
        "title": "Korean BJ 하루tv Sexy Yoga Pants Dance"
      },
      {
        "source": "youtube",
        "vid": "A7LD3MN1Dhg",
        "title": "Live sexy korean BJ dance part 3"
      },
      {
        "source": "youtube",
        "vid": "VoPTpxTteFM",
        "title": "KBJ 온온 [wotndi12] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "pWPNbbGQ3lc",
        "title": "afreecatv bj sexy dance ---- 2"
      },
      {
        "source": "youtube",
        "vid": "ji_s0gCxEPc",
        "title": "온온 / wotndi12 ~ Sooplive ~ korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "wkz56gyOspM",
        "title": "KBJ 개빡친유하 [naxttyy1358 ] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "ujkAQ63WFdY",
        "title": "Korean BJ Sexy Dance 아콩AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "sNR3c_sSp2M",
        "title": "Korean Bj Dance ll afreecaTv sexy dence(4)"
      },
      {
        "source": "youtube",
        "vid": "ihC4t-j8Aoo",
        "title": "❣️Afreecatv Korean BJ아름e♡  SEXY DANCE"
      },
      {
        "source": "youtube",
        "vid": "xo9KlVVNl48",
        "title": "混剪 | BJ 花井 화정 030b1004 Hwajeong Hwajung afreecatv sexy dance |   Mike Candys Go "
      },
      {
        "source": "odysee",
        "vid": "korean-BJ-Levin-레빈---Sexy-dance-bjlevinsv8_1920x1080/bfa4c9dd0cb7fcaf941986af45e20f0c1b38b93b",
        "title": "korean BJ Levin 레빈   Sexy dance bjlevinsv8_1920x1080"
      },
      {
        "source": "odysee",
        "vid": "SexyKoreanDancerInMaidDress/caf328daef8ae1e78a6c5fa80d4c83b5fe352884",
        "title": "SexyKoreanDancerInMaidDress"
      },
      {
        "source": "odysee",
        "vid": "미드-레전드-아프리카-여캠-BJ-겨울-섹시-댄스-모음/de0d2cab4bea23b4497d0c6b8259e11fd15fe30d",
        "title": "미드 레전드 아프리카 여캠 BJ 겨울 섹시 댄스 모음"
      },
      {
        "source": "odysee",
        "vid": "Sleeveless-Korean-BJ-Live-Sexy-Dance-Glamorous-Temptation/920dfd2a6eb521792881260222c440cbdd3ce709",
        "title": "Sleeveless Korean BJ Live Sexy Dance Glamorous Temptation"
      },
      {
        "source": "odysee",
        "vid": "AfreecaTV-Korean-BJ-Sexy-Dance-girl/7e74029612994401603ae440092186974d691e8a",
        "title": "AfreecaTV Korean BJ Sexy Dance girl"
      },
      {
        "source": "odysee",
        "vid": "Dance-Sexy-Korea-BJ/6f2b024dca035095b2dcb5c1502bcace6e2df91d",
        "title": "Dance Sexy Korea BJ"
      },
      {
        "source": "odysee",
        "vid": "Korean-Sexy-Dance-BJ-Park-so-eun/5aa730b1e65ef281a80389401b7065dfd7179d3a",
        "title": "Korean Sexy Dance BJ Park so eun"
      },
      {
        "source": "youtube",
        "vid": "hdeBzyBr_eY",
        "title": "레전드 섹시 아이돌 안무 커버 👠 달샤벳(Dalshabet) - 내 다리를 봐 (Look At My Legs) Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "1Wv2fq0ruak",
        "title": "섹시한 남자 라인댄스/High Beginner/비제이라인댄스"
      },
      {
        "source": "youtube",
        "vid": "Xn4zbiO00Lw",
        "title": "BJ 핫빈 _hotbin_  llllu3ullll  sia_siberia🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "pr5okQcNlP0",
        "title": "BJ 아콩 wngmltk Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "yV8sMUqjmqM",
        "title": "여자BJ섹시댄스모음"
      },
      {
        "source": "youtube",
        "vid": "os3lD6oyhP4",
        "title": "Korean BJ Dance- Sexy Korean GirlDancingAfreecaTV (ep. 3)"
      },
      {
        "source": "youtube",
        "vid": "L0q5EsTUyaY",
        "title": "BJ 서윤 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "4QQMzvOG-cc",
        "title": "Korean BJ Dance- Sexy Korean GirlDancingAfreecaTV (ep. 2)"
      },
      {
        "source": "youtube",
        "vid": "omyHOEExdlA",
        "title": "Korean BJ 수진 Sexy Cop Dance"
      },
      {
        "source": "youtube",
        "vid": "xG-jZxXplHg",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sexy girl(5)"
      },
      {
        "source": "youtube",
        "vid": "nTinbLJqnfY",
        "title": "Korean BJ Dance- Sexy Korean GirlDancingAfreecaTV ( ep . 1)"
      },
      {
        "source": "youtube",
        "vid": "tWXvPt8vjUo",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sexy girl(4)"
      },
      {
        "source": "youtube",
        "vid": "7stQg2vuRwU",
        "title": "BJ Ahyun {BJ아현} ~ EDM mix sexy dance Compilation 3"
      },
      {
        "source": "youtube",
        "vid": "SuETfx514I4",
        "title": "Sexy Korean Dance You Can’t Skip 😳"
      },
      {
        "source": "youtube",
        "vid": "QJt_vQerBIY",
        "title": "[BJ비니] 댄스하이라이트/스텔라-마리오네트 (섹시주의)"
      },
      {
        "source": "youtube",
        "vid": "g2qyLEG-R_Y",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sexy girl(2)"
      },
      {
        "source": "youtube",
        "vid": "r-nhmjPwXV4",
        "title": "Chuserin 츄세린   EDM mix sexy dance Compilation 2"
      },
      {
        "source": "youtube",
        "vid": "385LFgi5OI8",
        "title": "Korean BJ Garin Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "ir3mxBSgUUw",
        "title": "Korean busty sexy girl dances so seductively 纯享版 这谁看了不迷糊。"
      },
      {
        "source": "youtube",
        "vid": "FC5iqLZZt9E",
        "title": "[BJ비니] 댄스하이라이트/현아 - 버블팝 (나름섹시)"
      },
      {
        "source": "youtube",
        "vid": "7K9Bpy9M_X8",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sexy girl(1)"
      },
      {
        "source": "youtube",
        "vid": "6nDKISaSIMk",
        "title": "Chae Sia 채시아   Can I + Catch Me When I Fall + Lying Together sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Idx323fSwK4",
        "title": "19 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "_ppEjOYbkGU",
        "title": "Korean busty sexy girl dances so seductively 抖奶舞 晕奶的请回避"
      },
      {
        "source": "youtube",
        "vid": "X6iI0ef4pF0",
        "title": "[BJ비니] 댄스하이라이트!  / 박진영 - 어머님이누구니 (섹시주의!!!)"
      },
      {
        "source": "youtube",
        "vid": "9KwtiyEwhZ4",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sexy girl(3)"
      },
      {
        "source": "youtube",
        "vid": "O-QXZFwlZw8",
        "title": "Chuserin 츄세린   EDM mix sexy dance Compilation"
      },
      {
        "source": "youtube",
        "vid": "iUBO-es8heQ",
        "title": "18 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "WI1Q3o3avZM",
        "title": "Korean BJ 수진 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "qCHZRpA8z7A",
        "title": "BJ Lee Jia {BJ이지아♡} ~ Saxophone Magic sexy dance 7"
      },
      {
        "source": "youtube",
        "vid": "Tq4ZYKjDMy0",
        "title": "Korean busty sexy girl dances so seductively"
      },
      {
        "source": "youtube",
        "vid": "c7lzOFaVqbU",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance(1)"
      },
      {
        "source": "youtube",
        "vid": "lsLc1o0bBxg",
        "title": "BJ Haeeun {BJ해은} ~ Hyuna Freaky sexy dance 3"
      },
      {
        "source": "youtube",
        "vid": "3a-ZhDLFIe4",
        "title": "17 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "zdJg8IhBayk",
        "title": "BJ Berry0314 빛베리 Sexy Cat Dance"
      },
      {
        "source": "youtube",
        "vid": "7dCtLrMSgtc",
        "title": "BJ Lee Jia {BJ이지아♡} ~ Saxophone Magic sexy dance 6"
      },
      {
        "source": "youtube",
        "vid": "DidQJ0_uG30",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance(3)"
      },
      {
        "source": "youtube",
        "vid": "Ibnj20P2fuc",
        "title": "Chuserin 츄세린   Charlie Puth Attention sexy dance"
      },
      {
        "source": "youtube",
        "vid": "zyO1GITdpV0",
        "title": "16 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "3nmxX7SJE1o",
        "title": "BJ Levin {BJ레빈 } ~ TJR Come Back Down sexy dance 6"
      },
      {
        "source": "youtube",
        "vid": "7uFzh1KzZdM",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance(2)"
      },
      {
        "source": "youtube",
        "vid": "QZOnobtMXOs",
        "title": "Hot With It Linedance /Tutorial/ High Beginner#비제이라인댄스 "
      },
      {
        "source": "youtube",
        "vid": "-yNn_Oo4TbA",
        "title": "Hot With It Linedance /DEMO/ High Beginner #비제이라인댄스 "
      },
      {
        "source": "youtube",
        "vid": "lnyBD4l_GLQ",
        "title": "女主播抖胸舞"
      },
      {
        "source": "youtube",
        "vid": "QXLmGQ51AFI",
        "title": "[BJ비니] 모모랜드(MOMOLAND) - I'm So Hot(암쏘핫)"
      },
      {
        "source": "youtube",
        "vid": "9y3kYAVwOT4",
        "title": "BJ - DanceFusion淼淼 || Booty Bounce"
      },
      {
        "source": "youtube",
        "vid": "ZVKNlScD12s",
        "title": "Chinese BJ🔥性感骚舞🔥主播舞蹈🔥Sexy Dance🔞🔞🔞"
      },
      {
        "source": "youtube",
        "vid": "ZAJHH0gsDC8",
        "title": "kbj soop afreeca sexy ahegao 阿嘿颜 高潮脸 dance"
      },
      {
        "source": "youtube",
        "vid": "IzibVbP1LnM",
        "title": "BJ Soa Afreeca tv dance | Cewek Sexy"
      },
      {
        "source": "youtube",
        "vid": "MWqzdZ3KDWc",
        "title": "아프리카tv bj민아 최신 soooo- sexy dance"
      },
      {
        "source": "youtube",
        "vid": "Jw_DpC1RUms",
        "title": "Korean BJ Dance Sexy  bust #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "OflEv845Wrc",
        "title": "Afreeca TV korean BJ Dance sexy 3"
      },
      {
        "source": "youtube",
        "vid": "O9ywRds1yY0",
        "title": "1080p Afreeca TV BJ소진 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "Ugt6Q3f3bx8",
        "title": "[4K] - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【갓세희sehee】"
      },
      {
        "source": "youtube",
        "vid": "7uPNPAnno9Y",
        "title": "KoreanBJ | Stream Dance | Korean Dancers | Bj Afreeca Tv Dance sexy"
      },
      {
        "source": "youtube",
        "vid": "Pa7zR13hkaI",
        "title": "[4K] - Sexy Dance - Korean BJ Dance - BJ Dance | HAI PHUT HON | Afreeca TV - 【bj민찌♡】"
      },
      {
        "source": "youtube",
        "vid": "VYrwMTCn-W0",
        "title": "[4K] - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【렐리로즈】"
      },
      {
        "source": "youtube",
        "vid": "gMCHso-zPm8",
        "title": "Korean BJ Dance - Sexy Dance - KBJ - BJ Dance | Afreeca TV 【♥비너스♥】"
      },
      {
        "source": "youtube",
        "vid": "9a_rzBgN9YM",
        "title": "Korean bj sexy dance - BJ파닥  - Afreeca TV  2021 02 02"
      },
      {
        "source": "youtube",
        "vid": "OjjD-LHc0_8",
        "title": "Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【소예♥】"
      },
      {
        "source": "youtube",
        "vid": "7Uz_7yhYGDc",
        "title": "sexy dance Korean Bj Dance ll afreecaTv so sexy(3)"
      },
      {
        "source": "youtube",
        "vid": "fn8SAGWQt0s",
        "title": "Afreeca TV korean BJ Dance sexy 1"
      },
      {
        "source": "youtube",
        "vid": "jwPLGcXXDFg",
        "title": "Korean BJ Dance - Sexy Dance - KBJ - BJ Dance | Afreeca TV 【소예♥】"
      },
      {
        "source": "youtube",
        "vid": "TrrC9g3hCi8",
        "title": "[4K] - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【아름e♡】"
      },
      {
        "source": "youtube",
        "vid": "bk1QxmdDk5s",
        "title": "KBJToday - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance ¦ Afreeca TV 【in0074】"
      },
      {
        "source": "youtube",
        "vid": "dRysXq6s6ls",
        "title": "Afreeca TV korean BJ Dance sexy 2"
      },
      {
        "source": "youtube",
        "vid": "Gy7grCyXBSU",
        "title": "Korean BJ Dance - Sexy Dance - KBJ - BJ Dance | Afreeca TV 【♥레빈♥】"
      },
      {
        "source": "youtube",
        "vid": "-W8lieyjVoQ",
        "title": "KBJToday -「주홍zoozoo1119」¦ sexy dancing Korean girl - Korean BJ Dance - BJ Dance ¦ Afreeca "
      },
      {
        "source": "youtube",
        "vid": "lTrRIC9SuP8",
        "title": "BJ Haru (하루S2) - 2023 07 02 Banana Dance - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "V4L3JabI2tA",
        "title": "Afreeca TV korean BJ Dance sexy 4"
      },
      {
        "source": "youtube",
        "vid": "WMM0FrpMGjw",
        "title": "[4K] - Sexy Dance - KBJ - Korean BJ Dance - BJ Dance | Afreeca TV 【하루S2】"
      },
      {
        "source": "youtube",
        "vid": "s7l4iBDAoOU",
        "title": "Afreecatv VOD 7 Korean BJ Seoa 서아 @bjdyrksu - Sexy Dance 2021"
      },
      {
        "source": "youtube",
        "vid": "8fqPsaM_sSE",
        "title": "KBJToday - Sexy Dance - Chinese Girl BJ Dance - BJ Dance ¦ Douyu"
      },
      {
        "source": "youtube",
        "vid": "iuoorn9xCkw",
        "title": "12 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "3KlCJ7Fu83I",
        "title": "Korean Bj Dance ll afreecaTv sexy dance(2)"
      },
      {
        "source": "youtube",
        "vid": "noo1HZkcFIU",
        "title": "[4K60] BJ Sexy Korean Girl Dance"
      },
      {
        "source": "youtube",
        "vid": "Ka-idixbIv4",
        "title": "kbj soop afreeca sexy kokain dance"
      },
      {
        "source": "youtube",
        "vid": "8Jq-swGssmw",
        "title": "kbj 숲 soop afreecatv afreeca 雪莉 sexy sig 抖奶 dance"
      },
      {
        "source": "youtube",
        "vid": "pUsTUf4Oe38",
        "title": "kbj flextv soop afreecatv sexy dance"
      },
      {
        "source": "youtube",
        "vid": "f5-zACAsD7E",
        "title": "kbj sexy dance #soop"
      },
      {
        "source": "youtube",
        "vid": "AHY55tHtc-A",
        "title": "sooplive💖 BJ 눈또  Hot Dance  매혹 の 熱い댄스   SOOP   9x"
      },
      {
        "source": "youtube",
        "vid": "LPlmhikm36Y",
        "title": "상쾌하이 / Jung Hye Bin ~ Sooplive ~ korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "3xLVYEKNahQ",
        "title": "[soop] Korean bj sexy dance simple dimple 😍"
      },
      {
        "source": "youtube",
        "vid": "YiNyU_BGC_w",
        "title": "china bj dance, live gril sexy dance, 斗鱼福利,虎牙福利,CC直播福利，"
      },
      {
        "source": "youtube",
        "vid": "dhwmCv1r95s",
        "title": "Korean BJ Dance sexy Girl - beautiful girl dance music"
      },
      {
        "source": "youtube",
        "vid": "gBOHsRBJzHE",
        "title": "Live sexy korean BJ dance part 3"
      },
      {
        "source": "youtube",
        "vid": "RVa-3eWQq3Y",
        "title": "Sexy korean BJ dance perfect nice body"
      },
      {
        "source": "youtube",
        "vid": "pf4hvIIaXc4",
        "title": "Korean BJ - Sexy Dance in Short Skirt and Tiny Top"
      },
      {
        "source": "youtube",
        "vid": "NPBudHHDE6g",
        "title": "Korean BJ Dance Sexy back #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "RCkOEgdmr9E",
        "title": "Sexy Korean BJ Dance Video"
      },
      {
        "source": "youtube",
        "vid": "IyoktH2lH_Q",
        "title": "Korean BJ - Sexy Short Dress and Thigh Highs Sensual Dance"
      },
      {
        "source": "youtube",
        "vid": "xKFtDbsl9d8",
        "title": "Korean Girl Dancing AfreecaTV 57 #dance #sexydance#bjdyrksu"
      },
      {
        "source": "youtube",
        "vid": "s97lM4LZRlQ",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 16 (18+)"
      },
      {
        "source": "youtube",
        "vid": "NQrllBrI9Ok",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 3"
      },
      {
        "source": "youtube",
        "vid": "tBXAwRfZsuo",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 7"
      },
      {
        "source": "youtube",
        "vid": "vATjiEhAafg",
        "title": "[AfreecaTV VR] 레이싱모델 퍼포먼스팀 '탑걸(TopGirl)' - 위아래 [4K] [Sexy Dance] #360°"
      },
      {
        "source": "youtube",
        "vid": "Fc4oGFilk2Q",
        "title": "Korean Girl Dancing AfreecaTV 47 #dance #sexydance#bjdyrksu"
      },
      {
        "source": "youtube",
        "vid": "q9pXP9Txw8E",
        "title": "Korean girl Bj Dance ll afreecaTv sexy dance woooooow(5)"
      },
      {
        "source": "youtube",
        "vid": "6_pbrelFIlI",
        "title": "아헤가오 AfreecaTV BJ Korean ♥채채♥ (dreamch77) Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "ON5UN0a-ZVQ",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 10"
      },
      {
        "source": "youtube",
        "vid": "Li6GvJ1PJRY",
        "title": "stay dance Korean Bj Dance ll afreecaTv sexy dance(2)"
      },
      {
        "source": "youtube",
        "vid": "gHqEV_wQZ78",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 6"
      },
      {
        "source": "youtube",
        "vid": "BqbG-SE5it0",
        "title": "Shasha 🎶Sexy   Dance🎶   AfreecaTV Video"
      },
      {
        "source": "youtube",
        "vid": "T2ox8spd_jg",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 5"
      },
      {
        "source": "youtube",
        "vid": "qM4Navtdn9o",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 15 (18+)"
      },
      {
        "source": "youtube",
        "vid": "TL15NhIcLPs",
        "title": "Korean girl Bj Dance ll afreecaTv sexy dance woooooow(4)"
      },
      {
        "source": "youtube",
        "vid": "_yLnI5R8Oyw",
        "title": "the new Korean Bj Dance ll afreecaTv sexy dance(3)"
      },
      {
        "source": "youtube",
        "vid": "Br_x6jJSdLI",
        "title": "sexy dance Korean Bj Dance ll afreecaTv sooo sexy(2)"
      },
      {
        "source": "youtube",
        "vid": "UzMaPQ5esbo",
        "title": "김시원    小情趣快兜不住啦      Sexy Dance    |AfreecaTV|"
      },
      {
        "source": "youtube",
        "vid": "9stj8GEmxcw",
        "title": "AfreecaTV - Korean Sexy Dance 01"
      },
      {
        "source": "youtube",
        "vid": "Us2-ZiGGtEM",
        "title": "afreecaTv Korean Bj Dance ll sexy dance girl asia(3)"
      },
      {
        "source": "youtube",
        "vid": "6uffTF2-qn4",
        "title": "Korean Girl Dancing AfreecaTV 17 #dance #sexydance#beasarang"
      },
      {
        "source": "youtube",
        "vid": "kr0KjFfdFGI",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance new update(3)"
      },
      {
        "source": "youtube",
        "vid": "m2xoT_M4aqs",
        "title": "stay dance Korean Bj Dance ll afreecaTv sexy dance(3)"
      },
      {
        "source": "youtube",
        "vid": "7hnjQOjA_uE",
        "title": "kbj | Korean BJ Dance purelove | AfreecaTV | sexy bj dance 韩国女主播 purelove"
      },
      {
        "source": "youtube",
        "vid": "LM__0QGwLqs",
        "title": "sexy dance Korean Bj Dance ll afreecaTv(4)"
      },
      {
        "source": "youtube",
        "vid": "R2E0JW2ERzU",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance new update(2)"
      },
      {
        "source": "youtube",
        "vid": "xfvRItYS3E4",
        "title": "#sara44244 #AFREECATV #sexy dance"
      },
      {
        "source": "youtube",
        "vid": "tSQLszN0qtE",
        "title": "지니 - 유행 챌린지 모음🤍 청비키니_ver (아기상어, 제로투, 앙카존, 냥 이치니산, 우와와, 홀리몰리)"
      },
      {
        "source": "youtube",
        "vid": "zNysHbmXQcc",
        "title": "Big Boobs Hot 💦 Girl Dance | Hot BJ Live Stream Full Compilation Clips"
      },
      {
        "source": "youtube",
        "vid": "3KtIvbS4ouI",
        "title": "BJ Haru (하루S2) - 2023 10 05 Daisuki - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "HVRNANgKWTc",
        "title": "Korean Hot BJ Dance Cover 🔥 Full Cam 260724"
      },
      {
        "source": "youtube",
        "vid": "AjuBoPCIfMw",
        "title": "BJ Haru (하루S2) - 2023 09 06 Ahegao - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "rKD84bjUBik",
        "title": "berry0314 - SexyBack - Justin Timberlake"
      },
      {
        "source": "youtube",
        "vid": "hb8XKiCb1Sc",
        "title": "berry0314 - SexyBack - Justin Timberlake"
      },
      {
        "source": "youtube",
        "vid": "3MmT_JbkBBk",
        "title": "berry0314 - Sexy Back (Ricci Remix)"
      },
      {
        "source": "youtube",
        "vid": "Mb90hc8usGM",
        "title": "berry0314 - SexyBack - Justin Timberlake"
      },
      {
        "source": "youtube",
        "vid": "FJS6_LFfy94",
        "title": "berry0314 - Sexy Back (Ricci Remix)"
      },
      {
        "source": "youtube",
        "vid": "D8kEKeBEbzo",
        "title": "berry0314 - Sexy Back (Ricci Remix)"
      },
      {
        "source": "youtube",
        "vid": "c7j7iMuWyjU",
        "title": "Sexy Korean Girl Dancing AfreecaTV ( ep . 4)"
      },
      {
        "source": "youtube",
        "vid": "vPUEDFQ13HY",
        "title": "이게 섹시한 걸까, 아니면 이상한 걸까? 하지만 왜 이렇게 넘어가기가 어려울까?\" #kbj #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "Z-LXr-CR03g",
        "title": "Korean BJ 여르밍 Sexy Yoga Pants"
      },
      {
        "source": "youtube",
        "vid": "ODCRJHrX4ps",
        "title": "KOREAN HOT BJ DANCE"
      },
      {
        "source": "youtube",
        "vid": "LcDRu3i-uNw",
        "title": "SOOP Korean BJ dance 韩国女主播热舞 更多优质内容在电报@funeyes123"
      },
      {
        "source": "youtube",
        "vid": "uTaTrf7m26U",
        "title": "SOOP Korean BJ dance 韩国女主播热舞 更多优质内容在电报@funeyes123"
      },
      {
        "source": "youtube",
        "vid": "l_F27_EBg1w",
        "title": "韩国女主播 真空透视凸点跳舞 | Korean BJ 19+ Hot Dance"
      },
      {
        "source": "youtube",
        "vid": "yUuBrcr2OkE",
        "title": "SOOP Korean BJ dance 韩国女主播热舞 更多优质内容在电报@funeyes123"
      },
      {
        "source": "youtube",
        "vid": "K_UGJbsLqyM",
        "title": "韩国女主播热舞 KBJ dance KoreanBJ 抖奶热舞"
      },
      {
        "source": "youtube",
        "vid": "1Sx9RGmUyKo",
        "title": "韩国女主播  直播热舞 尤娜 KBJ DANCE SOOPTV AFREECA"
      },
      {
        "source": "youtube",
        "vid": "1pcO0ybgfjU",
        "title": "Korean BJ Dance Sooplive Afreecatv 韩国女主播 热舞 直播"
      },
      {
        "source": "youtube",
        "vid": "2umOk7Jdwh0",
        "title": "KBJ DANCE 韩国女主播  直播热舞 AfreecaTV SOOPTV KBJSVIP"
      },
      {
        "source": "youtube",
        "vid": "W5jon5xGd2g",
        "title": "staru2u KBJDANCE 韩国女主播 尹素婉 直播热舞 SOOPTV AFREECA"
      },
      {
        "source": "youtube",
        "vid": "4By1gVQUkAY",
        "title": "wjl9908 KBJDANCE 韩国女主播  直播热舞 SOOPTV AFREECATV"
      },
      {
        "source": "youtube",
        "vid": "iCgzB2kwgM0",
        "title": "Watch AfreecaTV Korean BJ Hot Dance !! With Sumin 4K KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "z4GxjYLQKUw",
        "title": "韩国女主播 抖奶露底骚舞 | AfreecaTV 19+ Korean BJ Hot  Dance"
      },
      {
        "source": "youtube",
        "vid": "QAS_jCyfXMw",
        "title": "韩国女主播 蕾丝内衣疯狂抖奶 | AfreecaTV Korean BJ 19+ Hot Dance"
      },
      {
        "source": "odysee",
        "vid": "super-hot-korean-bj-girl-dance-2/1b6dc8b1185da181cb43b71157c74bc3b9027fc4",
        "title": "super hot korean bj girl dance 2"
      },
      {
        "source": "odysee",
        "vid": "super-hot-korean-bj-girl-dance/fcbf3c8477d4680f57b1c1bc976b5081874be105",
        "title": "super hot korean bj girl dance"
      },
      {
        "source": "odysee",
        "vid": "lets-dance-chotu-motu-song-review-kisi/774e4076cf7805b8a46415b9fbaf201c7eafa5d3",
        "title": "lets dance chotu motu song review kisi"
      },
      {
        "source": "youtube",
        "vid": "F979Q5VDBtc",
        "title": "Hot beautiful girl dance live show-bj셀리 셀리 크리스마스온다~5"
      },
      {
        "source": "youtube",
        "vid": "hFlOkEt0V6Y",
        "title": "Hot beautiful girl dance live show - bj세아 방송~러블리"
      },
      {
        "source": "youtube",
        "vid": "3wd8ZqYnfqI",
        "title": "서하빈♡ Booty Bounce SOOP KBJ Live Highlight"
      },
      {
        "source": "youtube",
        "vid": "G6pTyRc-WFE",
        "title": "berry0314 - Booty Bounce (Extended Mix) - Tujamo, Taio Cruz"
      },
      {
        "source": "youtube",
        "vid": "pxN9Sf7q3NY",
        "title": "berry0314 - Booty Bounce (Extended Mix) - Tujamo, Taio Cruz"
      },
      {
        "source": "youtube",
        "vid": "84ZsdIAhjr4",
        "title": "berry0314 - Booty Bounce (Extended Mix) - Tujamo, Taio Cruz"
      },
      {
        "source": "youtube",
        "vid": "wku1T8bNqiI",
        "title": "berry0314 - Booty Bounce (Extended Mix) - Tujamo, Taio Cruz"
      },
      {
        "source": "youtube",
        "vid": "If24DAwCfXo",
        "title": "berry0314 - Booty Bounce (Radio Edit) - Tujamo, Taio Cruz"
      },
      {
        "source": "youtube",
        "vid": "FcMWsWkKR9s",
        "title": "berry0314 - Tujamo & Taio Cruz Booty Bounce (Mixed)"
      },
      {
        "source": "youtube",
        "vid": "FfLqnER-ekk",
        "title": "[BJ비니 ] 마마무(MAMAMOO) - HIP(힙)"
      },
      {
        "source": "youtube",
        "vid": "ccSWHqxX5sE",
        "title": "[BJ비니] HyunA (현아) - Lip ＆ Hip (립앤힙) 교차편집"
      },
      {
        "source": "youtube",
        "vid": "OJ26yIXTWhA",
        "title": "[BJ비니] 바나나걸(Banana Girl) - 엉덩이 (Hip Song)"
      },
      {
        "source": "youtube",
        "vid": "6zNI1CchTTY",
        "title": "小水同学 性感热舞大摆锤"
      },
      {
        "source": "youtube",
        "vid": "v2FRAItMx6A",
        "title": "美女主播陈沫沫 激情热舞 大摆锤"
      },
      {
        "source": "youtube",
        "vid": "5AndiHblqaQ",
        "title": "#Korean bj  韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "-zKz1QIDk5M",
        "title": "【第七期】韩国女主播热舞BJ这个我是真喜欢"
      },
      {
        "source": "youtube",
        "vid": "Et4jRl0HhG4",
        "title": "韩国美女主播热舞 太诱惑了高清版"
      },
      {
        "source": "youtube",
        "vid": "f9bYJp95vZk",
        "title": "盘点韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "RWJOVrkGgmQ",
        "title": "韩国美女主播性感热舞 极致的魅力诱惑"
      },
      {
        "source": "youtube",
        "vid": "xu176iomIWg",
        "title": "韩国女主播热舞分享——这颜值和身材不输很多女明星了"
      },
      {
        "source": "youtube",
        "vid": "OfxP0pVp59Q",
        "title": "韩国女主播热舞分享——女仆制服诱惑，这主播颜值可以"
      },
      {
        "source": "youtube",
        "vid": "Xl2EadiBd_4",
        "title": "韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "XsKNgQqf8LY",
        "title": "韩国女主播性感热舞高清版"
      },
      {
        "source": "youtube",
        "vid": "xzL5muaUZIs",
        "title": "【暴躁的金莲】一分一秒皆风情 0:25微摆 2:08进入状态了 | 斗鱼女主播热舞 | 织梦金莲/痣铃"
      },
      {
        "source": "youtube",
        "vid": "ONgta1mFH28",
        "title": "韩国美女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "FE6ycDIheGU",
        "title": "〖肾核菌〗BJ肉感韩国女主播热舞视频李秀彬"
      },
      {
        "source": "youtube",
        "vid": "yNJ3WUfXg7c",
        "title": "韩国女主播热舞分享——这算跳舞吗，摆明了就是展示身材勾引老色批而已"
      },
      {
        "source": "youtube",
        "vid": "qldEXj_pR18",
        "title": "韩国女主播朴丽婷19禁热舞2"
      },
      {
        "source": "youtube",
        "vid": "fbDvBzQYv2E",
        "title": "#고라니율 #韩国女主播 #热舞 #录屏"
      },
      {
        "source": "youtube",
        "vid": "wh-xTwtUhkI",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "YhhI7mMfCnw",
        "title": "〖肾核菌〗BJ肉感韩国女主播热舞视频李秀彬"
      },
      {
        "source": "youtube",
        "vid": "fUPtZMWO2RY",
        "title": "[福利]韩国美女主播热舞 真養眼！"
      },
      {
        "source": "youtube",
        "vid": "7alFxVhkE8o",
        "title": "美女写真,美女视频,【韩国女主播】 尹素婉热舞"
      },
      {
        "source": "youtube",
        "vid": "u1vApfdzoek",
        "title": "韩国bj女主播馨椿热舞录像258部317G欢迎咨询薇信ZTTD668"
      },
      {
        "source": "youtube",
        "vid": "lZhYSPz1nms",
        "title": "韩国美女主播热舞 dj舞曲 超劲爆 搞笑视频 性感美女 搞笑视频 恶搞"
      },
      {
        "source": "youtube",
        "vid": "_QnMce5dvU8",
        "title": "韩国女主播热舞分享——笑起来好甜，就是屁股有点小啊"
      },
      {
        "source": "youtube",
        "vid": "oppA8MnUp0U",
        "title": "韩国女主播性感热舞"
      },
      {
        "source": "youtube",
        "vid": "baA1kZ9Y6n8",
        "title": "【韩国美女主播】性感激情热舞_标清.flv"
      },
      {
        "source": "youtube",
        "vid": "Y0TJNk4-_Os",
        "title": "afreecaTV - BJ나나（NaNa）学生服性感热舞（MOMMAE）  200922                                Sex"
      },
      {
        "source": "youtube",
        "vid": "Zqrpy2xPw58",
        "title": "berry0314 - Hot - BADKIZ"
      },
      {
        "source": "youtube",
        "vid": "9gJJqOVwRCo",
        "title": "berry0314 - HyunA - Lip & Hip"
      },
      {
        "source": "youtube",
        "vid": "yFUA6XZNg60",
        "title": "하루S2 Haru - Crash Adams - Hotel Party"
      },
      {
        "source": "youtube",
        "vid": "fa_UIkCMETQ",
        "title": "berry0314 - HyunA Lip & Hip"
      },
      {
        "source": "youtube",
        "vid": "t57AjDrW-z8",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "n0S_2HbUTQU",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "hgevgKnwg6s",
        "title": "韩国女主播热舞 黒珍 VID 20240518 183821 160"
      },
      {
        "source": "youtube",
        "vid": "bt9h_VLj_sc",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "m_Ct5DbBL_4",
        "title": "韩国女主播热舞韩露VID 20240518 183720 981"
      },
      {
        "source": "youtube",
        "vid": "TiRbDXizbpE",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "PuRwXepYhJs",
        "title": "韩国女主播热舞VID 20240516 195933 305"
      },
      {
        "source": "youtube",
        "vid": "85zBWj3ShQk",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "sjzB5uZ_Mcg",
        "title": "韩国女主播热舞冬天VID 20240516 200012 575"
      },
      {
        "source": "youtube",
        "vid": "D-tozP7fWos",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "LxhboCHL5uI",
        "title": "韩国女主播热舞 智媛VID 20240516 195939 899"
      },
      {
        "source": "youtube",
        "vid": "hIg5nm66bhk",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "8iRNLPSz1Ac",
        "title": "韩国女主播热舞VID 20240516 195955 233"
      },
      {
        "source": "youtube",
        "vid": "foc-QKqnEgQ",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "vpx3fR7O_hA",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "nyqmhyZr3VE",
        "title": "抖音热舞"
      },
      {
        "source": "youtube",
        "vid": "K1Xk-vc9GzM",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "kC16kRD8HQ8",
        "title": "[BJ비니] Turbotronic - Hot Body (Original Mix)"
      },
      {
        "source": "youtube",
        "vid": "KsDeOYB51xQ",
        "title": "Hot K-Girl #KBJ #여캠 #스트리머"
      },
      {
        "source": "youtube",
        "vid": "6Wc6ud8iC8U",
        "title": "Korean BJ Dance Cover [BJ제이] 아이오아이 - 잠시만 (갑자기) 커버 댄스 리액션 💖"
      },
      {
        "source": "youtube",
        "vid": "ax8eKH_KooM",
        "title": "🐛벌레 맛집에 잘 못 와버렸다!! 🐛댄스 여캠ㅣ Dance girl BJㅣ#신지#핑크리아#합방#굼벵이#"
      },
      {
        "source": "youtube",
        "vid": "zRjKHFUD0iI",
        "title": "bj타미미  댄스 april  예쁜게 죄  (dance korean bj)"
      },
      {
        "source": "youtube",
        "vid": "imjclJVcdBM",
        "title": "BJ타미미 AOA 빙글뱅글 댄스 (tamimi dance cover)"
      },
      {
        "source": "youtube",
        "vid": "LJhdvmeizxM",
        "title": "BJ타미미 댄스영상 - 브레이브걸스 롤린 (Bravegirls Rollin` Dance Cover)"
      },
      {
        "source": "youtube",
        "vid": "Tz7hKtoDWo4",
        "title": "BJ타미미 사쿠란보 댄스 (Tamimi Sakuranbo dance)"
      },
      {
        "source": "youtube",
        "vid": "rUlngS8Ycps",
        "title": "Ba, Nana (Bachata Nana) Linedance/High Beginner/Tutorial/비제이라인댄스"
      },
      {
        "source": "youtube",
        "vid": "wSXyp1XAl3U",
        "title": "영상 방향 그대로! 바로 보며 따라하세요 ▶Ba, Nana (Bachata Nana) Linedance/High Beginner/Demo/비제이라인댄스"
      },
      {
        "source": "youtube",
        "vid": "bA19u8PNZw4",
        "title": "BJ Dance Stage 🔥 FanCam 261114"
      },
      {
        "source": "youtube",
        "vid": "mKTMBbuel8I",
        "title": "Korean BJ Dance Energy 🔥  Stage Fancam 260319"
      },
      {
        "source": "youtube",
        "vid": "4a4aZuI2pAs",
        "title": "Korean BJ Dance Cover 🔥  Fancam 260326"
      },
      {
        "source": "youtube",
        "vid": "oSaxHqKJOmc",
        "title": "Korean BJ Dance Cover 🔥  Full Cam 260412"
      },
      {
        "source": "youtube",
        "vid": "_cyhCLqIRu8",
        "title": "Korean BJ Dance Stage 🔥 Cam 260613"
      },
      {
        "source": "youtube",
        "vid": "9Qt9EdK5Mak",
        "title": "Korean BJ Dance Cover 🔥  Fancam 260404"
      },
      {
        "source": "youtube",
        "vid": "v-Xgop5Sh64",
        "title": "Korean BJ Dance Energy 🔥  Stage Fancam 260325"
      },
      {
        "source": "youtube",
        "vid": "MzKOAiq_JnA",
        "title": "BJ김빵귤 VOD Bed Twerk Dance Cut"
      },
      {
        "source": "youtube",
        "vid": "nCb0EzYNIi8",
        "title": "Korean BJ Dance Cover 🔥 Fancam 260710"
      },
      {
        "source": "youtube",
        "vid": "myperpQ1mYY",
        "title": "    이 춤의 치명적인 매력…❤️‍🔥 경리 - 어젯밤 #Shorts"
      },
      {
        "source": "youtube",
        "vid": "--CmzQukMWU",
        "title": "🔥 홀드업(Hold UP) 챌린지! 멈출 수 없는 댄스 리액션 💃✨"
      },
      {
        "source": "youtube",
        "vid": "OP-jDSSI3j0",
        "title": "SOOP Streamer ♥바니♥ (nayanaa) - Full Moon 💥 Korean Dance"
      },
      {
        "source": "youtube",
        "vid": "zMqJ3-hyaAQ",
        "title": "레전드 솔로곡 효민 '나이스바디(NICE BODY)' 안무 완벽 재현! 🔥 (HYOMIN Dance Cover)"
      },
      {
        "source": "youtube",
        "vid": "6GtvnGJsOiI",
        "title": "안무 커버해보았습니다🔥 Dance Cover 러블리즈 지금우리"
      },
      {
        "source": "youtube",
        "vid": "gOUy8n4m1-U",
        "title": "🔥 난리 난 BJ제이 솜사탕 리액션..!! 춤 선 골반 대박이라 무조건 끝까지 보게 됨 (Full ver.)"
      },
      {
        "source": "youtube",
        "vid": "9sQIcvYKqAQ",
        "title": "AfreecaTv Dance Medley 💥 Korean 짱떡 (rlagpwns06)"
      },
      {
        "source": "youtube",
        "vid": "ZPFhpnsFaPQ",
        "title": "🔥 범접 불가 골반 춤선.. 씨스타 '러빙유' 추다 리액션 레전드 찍은 BJ제이 직캠 (Full ver.)"
      },
      {
        "source": "youtube",
        "vid": "EgIMi00gH8M",
        "title": "Twitch Dance highlights 💥 梓澪與村長 (s201111) ⇉ TT - 묵찌빠 💥"
      },
      {
        "source": "youtube",
        "vid": "fcQuYduvy1Q",
        "title": "“이거 알면 인정…🔥 나루토 춤 챌린지 (중독성 미쳤다)”"
      },
      {
        "source": "youtube",
        "vid": "Haakodo8YXY",
        "title": "Korean Streamer Dance Moments | Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "0xkapay27gg",
        "title": "New korean bj dance video. #bjnari #koreanbjdance #bjdance #koreanbj #zexgem"
      },
      {
        "source": "youtube",
        "vid": "8MwewAnnO7w",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "CI3XAlJ7-w4",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "J0i08nZRKWU",
        "title": "Korean bj Zero two dance +19( she expos*d)"
      },
      {
        "source": "youtube",
        "vid": "TUgaW1z6spM",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "TEms5NCuOPk",
        "title": "Streamer korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "WrmlHzxXf5E",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "Bi6FaKgJ4sA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "MY-1RJAFZS8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "u2C4QYaL_W8",
        "title": "Korean BJ dance"
      },
      {
        "source": "youtube",
        "vid": "E_hN8EIIdwM",
        "title": "Korean bj dpdjzjsejdnj11 dance kbj #korean #japan #kpop #dance #asian #shortvideo"
      },
      {
        "source": "youtube",
        "vid": "m7SehLwiras",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "8HTBdKSWPEQ",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "jkZo_Tk-RtI",
        "title": "Korean BJ dance reaction(16)"
      },
      {
        "source": "youtube",
        "vid": "IvsCbTOc-qY",
        "title": "KBJ Korean BJ dance #magenta62"
      },
      {
        "source": "youtube",
        "vid": "-SzbX8OiqhY",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "le_pQPIQuxw",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "U-DTcgyA0-c",
        "title": "Korean BJ dance reaction(7)"
      },
      {
        "source": "youtube",
        "vid": "JnuelAJ9nMs",
        "title": "18+ Korean BJ Dance #02"
      },
      {
        "source": "youtube",
        "vid": "ycHxe-KZw-M",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "6AxUcUZ5cz8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "q-9h3Gd85b0",
        "title": "Black One-Shoulder & Mini Shorts | Korean BJ Dance Fancam"
      },
      {
        "source": "youtube",
        "vid": "e2h1KBRoZ2s",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "2j9Fg2pId9c",
        "title": "Kbj Korean bj dpdjzjsejdnj11 dance #japan #korean #dance #asia #shortvideo #kpop"
      },
      {
        "source": "youtube",
        "vid": "JRm1UAbw5Eg",
        "title": "BJ Stunning Korean Dance Performance Fancam 10/31/26"
      },
      {
        "source": "youtube",
        "vid": "JnoCZ3Tzuu8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "CHjXkA65G-A",
        "title": "韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover dance/韩国女主播/Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "-Sx1Z2aUoFs",
        "title": "New Korean bj dance video. #bjdance #koreanbjdance #koreanbj #koreandance"
      },
      {
        "source": "youtube",
        "vid": "djbvnYnU7tQ",
        "title": "여캠댄스"
      },
      {
        "source": "youtube",
        "vid": "JX751IsxXWA",
        "title": "[BJ#jubin777] 여캠댄스 | 여캠 댄스 하이라이트"
      },
      {
        "source": "youtube",
        "vid": "Ln2l4gXoUqY",
        "title": "달샤벳!!-내 다리를 봐 / 여캠 댄스커버 리액션/ 팬더티비 /bj제이"
      },
      {
        "source": "youtube",
        "vid": "zWESq8Nrp2Q",
        "title": "베스티 - 연애의조건 (dance by BJ유티나)"
      },
      {
        "source": "youtube",
        "vid": "VCCityC88K0",
        "title": "[BJ보나♥] 여캠 댄스 큐피트 I Feel Good 골드라이브 걸그룹 여캠"
      },
      {
        "source": "youtube",
        "vid": "eg0I-41BIbM",
        "title": "[SM Company] Dopamine (1,580,200) ⚡️⚡️⚡️ #FemaleStreamerDance #FemaleStreamer #FemaleStreamerReac..."
      },
      {
        "source": "youtube",
        "vid": "X4CBzSSDD1o",
        "title": "[AfreevaTV Live] SOOP Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "kyE4eKG9HZ0",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [89]"
      },
      {
        "source": "youtube",
        "vid": "kh9mg-yQfUU",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [90]"
      },
      {
        "source": "youtube",
        "vid": "bR7t8Gh7Qvk",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [138]"
      },
      {
        "source": "youtube",
        "vid": "cA0iT7qVJ9U",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [45]"
      },
      {
        "source": "youtube",
        "vid": "dbbdC7xk1PM",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [73]"
      },
      {
        "source": "youtube",
        "vid": "WQ4fdZMSEcw",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [86]"
      },
      {
        "source": "youtube",
        "vid": "IhOq8TFSivg",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [137]"
      },
      {
        "source": "youtube",
        "vid": "vcSEL2YAUwk",
        "title": "Korean KBJ Dance SOOP AfreecaTV PandaTV Pandalive Twitch [133]"
      },
      {
        "source": "youtube",
        "vid": "RSuT0nYEEyE",
        "title": "Korean Panda Live kbj #72 #fancam #koreanlive #dance #*H #pandalive #kpop #panda #korea #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "6yKpwlCfKBw",
        "title": "Korean Panda Live kbj #72 #fancam #koreanlive #dance #*H #pandalive #kpop #panda #korea #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "35nsXeum_ng",
        "title": "Korean Streamer Dance"
      },
      {
        "source": "youtube",
        "vid": "d4gkbuAcuLU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "1ANhB6uHp2U",
        "title": "Korean BJ Dance Cover HD Full Cam 260326"
      },
      {
        "source": "youtube",
        "vid": "Lq4UdGaJfVQ",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "cVEz25pOu2k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "4IOYDx5bvBM",
        "title": "Korean BJ dance"
      },
      {
        "source": "youtube",
        "vid": "4mHw-Q98vaU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "oxROGSWrNHs",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "szFSl2MDps8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "AA8usNST7LE",
        "title": "Kbj Korean bj zoozoo1119 dance #kpop #asia #asian #korean #japan #dance #shortvi"
      },
      {
        "source": "youtube",
        "vid": "VodzqUnEwdk",
        "title": "Korean BJ Dance 💃 Best Of The Best"
      },
      {
        "source": "youtube",
        "vid": "7AELbSXRWgE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "EuS901vwo-A",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "yA1PyUHXljk",
        "title": "White Shirt to Black Mini Dress | Korean BJ Dance Fancam"
      },
      {
        "source": "youtube",
        "vid": "kyxIkIMyyR0",
        "title": "BJ - DanceFusion淼淼 || Losing It"
      },
      {
        "source": "youtube",
        "vid": "iYzVsWbf17Y",
        "title": "60 BJ Haru 하루S2   AHEGAO 아헤가오 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "pv1qpSaqqUs",
        "title": "2 Phút Hơn (Zerotwo) 24 minutes ⏰ Dance Cover - Korean BJ햄찡 Afreecatv ✨"
      },
      {
        "source": "youtube",
        "vid": "VHDQ3LmEa40",
        "title": "Korean BJ AfreecaTV dance G cup"
      },
      {
        "source": "youtube",
        "vid": "AxjEcg78OqQ",
        "title": "BJ - DanceFusion淼淼 || 奶昔"
      },
      {
        "source": "youtube",
        "vid": "1N-xtdxjggg",
        "title": "Afreeca TV  BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "vG5aQJyuH2A",
        "title": "Afreecatv Korean BJ dance G cup"
      },
      {
        "source": "youtube",
        "vid": "xf_W40UlJo4",
        "title": "Afreeca  Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "05bxtoo4tcc",
        "title": "❣️Afreecatv Korean BJ 레빈♥  Zero Two Dance"
      },
      {
        "source": "youtube",
        "vid": "Js_s06acb_g",
        "title": "Korean BJ ♥바니♥ (nayanaa) 🐰 || Boss B*tch — Level Up 🍑 Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "xA2GshAegaY",
        "title": "Korean BJ AfreecaTV dance G cup"
      },
      {
        "source": "youtube",
        "vid": "DOXd2iTtEAU",
        "title": "Beauty Korean Bj Dance #afreecatv #beautygirl #dance #prettygirl #zerotwo #kbj #"
      },
      {
        "source": "youtube",
        "vid": "Z8GxZHYHNWM",
        "title": "new Korean style dance BJ dance || afreecaTv(3)"
      },
      {
        "source": "youtube",
        "vid": "C9KY6AQP7RM",
        "title": "Korean BJ AfreecaTV dance G cup"
      },
      {
        "source": "youtube",
        "vid": "0oDym4squLY",
        "title": "Korean bj muse62 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "RzK6zOw5auQ",
        "title": "BJ DANCE | 6 |  PANDACLASS"
      },
      {
        "source": "youtube",
        "vid": "8JnS0IOrqPk",
        "title": "Korean BJ pandaclass 2025 #pandalive #korean #dance #pandaclass #jcrew"
      },
      {
        "source": "youtube",
        "vid": "YIW7w2LCJFQ",
        "title": "korean bj dance kbj jinri cp #kpop #korean #japan #dance #asia #koreagirl #asian"
      },
      {
        "source": "youtube",
        "vid": "bNynaTcKwdE",
        "title": "BJ DANCE | 15 |  PANDACLASS"
      },
      {
        "source": "youtube",
        "vid": "v8hFUFwNY9U",
        "title": "【KBJ】Korean Bj Dance, Asian Tv Show,  【KoreanBJ】 Dance Panda Class #kpop"
      },
      {
        "source": "youtube",
        "vid": "AuqnrbgHhd0",
        "title": "【KBJ】Korean Bj Dana Dance 【KoreanBJ】 KBJ Dance #kpop #korean #asian #dance"
      },
      {
        "source": "youtube",
        "vid": "5jSSY-KTXY0",
        "title": "韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover da"
      },
      {
        "source": "youtube",
        "vid": "wtdPfjYfNFg",
        "title": "Korean bj dance kbj jinri cp #kpop #korean #asia #dance #japan #asiantv #koreagi"
      },
      {
        "source": "odysee",
        "vid": "AfreecaTV-Korean-BJ-랑-(兰)---Dance-To-The-Rhythm-JERIDE/7f7ec9133a3cd890b4dd757c32393f8fa99c0c3a",
        "title": "AfreecaTV Korean BJ 랑 (兰)   Dance To The Rhythm JERIDE"
      },
      {
        "source": "odysee",
        "vid": "BJ-고라니율-(golaniyule0)-Dance-To-The-Rhythm-JERIDE/7028b8aab6436c292c42b49c4a089287d4d2cc88",
        "title": "BJ 고라니율 (golaniyule0) Dance To The Rhythm JERIDE"
      },
      {
        "source": "odysee",
        "vid": "sooflower-bj-korean-dance-showing-on/22a2c97f6446abb6ae1a20d2a6bf0f5d79ad7cef",
        "title": "sooflower bj korean dance showing on"
      },
      {
        "source": "odysee",
        "vid": "Korean-bj-dance-고은별-mmimg78/0d02be0e5e302ac36607a9e654640afbca0f6fa1",
        "title": "Korean bj dance 고은별 mmimg78"
      },
      {
        "source": "odysee",
        "vid": "Korean-bj-dance-지삐-jeehyeoun/b8f61b7e2716605eeb562fb2cc07c9849efe1b16",
        "title": "Korean bj dance 지삐 jeehyeoun"
      },
      {
        "source": "odysee",
        "vid": "Korean-Bj-Golaniyule0-고라니율---본격!챌린지대작전!!--김해리---Whistle-Dance-(prod.Zzindda)-sv7_2gss_1920x1080/3a8b36e170bd6d716ab399b100d101dd4eafa3ea",
        "title": "Korean Bj Golaniyule0 고라니율   본격!챌린지대작전!!  김해리   Whistle Dance (prod.Zzindda) sv7_2gss_1920x1080"
      },
      {
        "source": "odysee",
        "vid": "Dance-cover-by-Korean-BJ-민서하/29e051735617b7ecbb088496a177fc5faac9d986",
        "title": "Dance cover by Korean BJ 민서하"
      },
      {
        "source": "odysee",
        "vid": "Afreecatv-Korean-bj--dancer-in-football-player-cosplay-sv13_1920x1080/e990253cbbf5769443314b75b521672487f1fcbb",
        "title": "Afreecatv Korean bj  dancer in football player cosplay sv13_1920x1080"
      },
      {
        "source": "odysee",
        "vid": "Party-Train--Dance-cover-by-Korean-BJ-아름e/53069b90e6ea2f473076dedbde67b792a8cf4f5d",
        "title": "Party Train  Dance cover by Korean BJ 아름e"
      },
      {
        "source": "odysee",
        "vid": "kb-extrait-cilisionist-(dance/e05cb19015345f8312cb8ce3b80e64c45f0bced3",
        "title": "kb extrait cilisionist (dance"
      },
      {
        "source": "odysee",
        "vid": "eysa-dance-kbi-nhi-dykha-hoga-kinnauri/341308633e1e38b7d5cc11e6561407d8289b8705",
        "title": "eysa dance kbi nhi dykha hoga kinnauri"
      },
      {
        "source": "odysee",
        "vid": "100ru.kb-dega-comedy-funny-fun-dance/60e2d95b56cf9ba8fab7cbc2c039abf514e94bbc",
        "title": "100ru.kb dega comedy funny fun dance"
      },
      {
        "source": "odysee",
        "vid": "seetimaar-dance-in-kbr-park/bc8ff0b00d7e0b8fddde75bc83b30c269e550934",
        "title": "seetimaar dance in kbr park"
      },
      {
        "source": "odysee",
        "vid": "5-AfreecaTV,-BJ-Haru-하루S2---DPR-IAN---Don't-Go-Insane,-Belt-dance-Tie-dance,-insane,벨트-sv6_1280x720-sv10/42bd33449bd702e65d53ba9c9f3da9625988487c",
        "title": "5 AfreecaTV, BJ Haru 하루S2   DPR IAN   Don't Go Insane, Belt dance Tie dance, insane,벨트 sv6_1280x720 sv10"
      },
      {
        "source": "odysee",
        "vid": "Afreecatv-gksk4998，Dance-2021-01-17/ee514feb7c87b211138ece82ef5320125ecf6b24",
        "title": "Afreecatv gksk4998，Dance 2021 01 17"
      },
      {
        "source": "odysee",
        "vid": "HyeMing_Dance_20210119/0cbf00ac01940e0f04e5f6faec2742fbfbf43e7d",
        "title": "HyeMing_Dance_20210119"
      },
      {
        "source": "odysee",
        "vid": "loll12_Dance_20210216/3965f25762372337f8bb9d1fc997629670fddc6b",
        "title": "loll12_Dance_20210216"
      },
      {
        "source": "odysee",
        "vid": "YSAConfDance/c25308a4087047cf0795aeb2dc8adc030cc0703c",
        "title": "YSAConfDance"
      },
      {
        "source": "odysee",
        "vid": "Teemo-Dance/b1d16920309902638bb1a8ac3fceea0aa95cf5da",
        "title": "Teemo Dance"
      },
      {
        "source": "youtube",
        "vid": "wR2HahFfJ4k",
        "title": "Korean bj bmg4262 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "fxZ_5DWbezw",
        "title": "The-Dance-Everyone-Is-Watching-KBJ-Korean-PandaLive-pandaclass-pandalive-jinri-part27"
      },
      {
        "source": "youtube",
        "vid": "TWkhP_YDT9g",
        "title": "BJ타미미 롤린 댄스"
      },
      {
        "source": "youtube",
        "vid": "zt-25yKS_jc",
        "title": "Pink Layer and Neon Curtains Frame a Livestream #DanceHighlight #LivestreamDance #StreamerClip"
      },
      {
        "source": "youtube",
        "vid": "TFCqt-ZrCvg",
        "title": "아프리카TV 꽃무릇 코카인 댄스"
      },
      {
        "source": "youtube",
        "vid": "llD-z4tHlbU",
        "title": "LIVE-Muse-Season-3-10th-Sipping-Day-jcrew-pandalive-dancewithus-part1148"
      },
      {
        "source": "youtube",
        "vid": "7Rcblu2oE28",
        "title": "Korean bj dana9282 dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "U7zq6TA33KI",
        "title": "Afreecatv Korean bunny dance G cup"
      },
      {
        "source": "youtube",
        "vid": "nYZlLItpyZ8",
        "title": "Barney  feat. BJ - Dino Dance"
      },
      {
        "source": "youtube",
        "vid": "ypVE_xxgBsI",
        "title": "WinterD, kyul, rlrlvkvk, korean bj dance #kpop #asia #korean #japan #dance #kbj #korea "
      },
      {
        "source": "youtube",
        "vid": "5wBmpPvkJOw",
        "title": "초평동 중급반 26'4분기 성장일기/비제이라인댄스/슈퍼모델 라인댄스"
      },
      {
        "source": "youtube",
        "vid": "yRkxU2wPWRQ",
        "title": "BJ 한국 무용 Korean Dance Compilation No 88"
      },
      {
        "source": "youtube",
        "vid": "xRg01sROBXw",
        "title": "작품을 몰라도 괜찮아요! 스텝을 몰라도 괜찮아요!함께라서 더 신나는 우리!\" /💃파티시작합니다!!/비제이라인댄스/퀸코리아 연말파티"
      },
      {
        "source": "youtube",
        "vid": "VjBOzdOhHZY",
        "title": "Pixel Heart Lights Frame This Smooth Dance Moment | Korean #KoreanDance #DanceHighlight #Livestream"
      },
      {
        "source": "youtube",
        "vid": "EV_i3uR0Zkw",
        "title": "Why the \"Dynamite\" Choreography Is Actually Genius (Dance Breakdown)"
      },
      {
        "source": "youtube",
        "vid": "lfN5Kf76aPI",
        "title": "BJ 한국 무용 Korean Dance Compilation No 90"
      },
      {
        "source": "youtube",
        "vid": "dB8MG4hC2es",
        "title": "연말파티 전 워밍업부터 제대로!배우고, 웃고, 즐기는 생생한 워크샵 현장!/퀸코리아 연말파티&워크샵/Asbar workshop/Funky Style/비제이라인댄스"
      },
      {
        "source": "youtube",
        "vid": "i3DQ_3LKAC4",
        "title": "Lavender-Lit Studio Dance Moment | Korean Livestream Highlight #KoreanLivestream #DanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "ZxO6rGFFcXc",
        "title": "BJ 한국 무용 Korean Dance Compilation No 87"
      },
      {
        "source": "youtube",
        "vid": "E8EBiekzg9k",
        "title": "26'4분기 성장일기/연말파티/종강/비제이라인댄스"
      },
      {
        "source": "youtube",
        "vid": "1v7LskcO5sE",
        "title": "White Shirt Dance Moment and a Cartoon Cat Cutaway #KoreanLivestream #StreamerClip #DanceMoment"
      },
      {
        "source": "youtube",
        "vid": "bjSk3tN6PGc",
        "title": "Velvet_7 Afreecatv dance"
      },
      {
        "source": "youtube",
        "vid": "oLSvAN5J5Tc",
        "title": "BJ 한국 무용 Korean Dance Compilation No 86"
      },
      {
        "source": "youtube",
        "vid": "fTcWZ-SqNFA",
        "title": "Black Cardigan, Blue Jeans, and a Pink-Lit Dance #KoreanLivestream #DanceHighlight #StreamerClip"
      },
      {
        "source": "youtube",
        "vid": "_a_Tjob5Qco",
        "title": "BJ 한국 무용 Korean Dance Compilation No 85"
      },
      {
        "source": "youtube",
        "vid": "LG3FgSLnCH8",
        "title": "Korean bj danhana dance kbj #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "KAn7gMZvuBk",
        "title": "Purple-Lit Polka-Dot Dance Moment | Korean Stream #KoreanStreamHighlight #LiveDance #StreamerClip"
      },
      {
        "source": "youtube",
        "vid": "w_KdGKttTzg",
        "title": "Afreecatv Korean BJ dance G cup"
      },
      {
        "source": "youtube",
        "vid": "vexuS8M3DqM",
        "title": "BJ 한국 무용 Korean Dance Compilation No 84"
      },
      {
        "source": "youtube",
        "vid": "hyl_turGPCo",
        "title": "Loneliness at the Café Linedance / Beginner / DEMO / BJ Linedance"
      },
      {
        "source": "youtube",
        "vid": "KXfr6g6hk2U",
        "title": "Afreecatv Velvet_7 dance 2"
      },
      {
        "source": "youtube",
        "vid": "wkEKiOSRdNo",
        "title": "澪與村長 (s201111) Goes All Out! Gambare Gambare Senpai x 2 Phut Hon Dance | Twitch Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "E5vQ_Cxa9ds",
        "title": "BJ 한국 무용 Korean Dance Compilation No 83"
      },
      {
        "source": "youtube",
        "vid": "Go4EggUZTQE",
        "title": "BJ moonwol0614 Dance Highlight | AfreecaTV SOOP"
      },
      {
        "source": "youtube",
        "vid": "Ee5KgLqeDUQ",
        "title": "지니 - KPOP 댄스 챌린지 모음🤍츄리닝_ver (러브어택, Baggy Jeans, Baddie, Supernova, GG EZ,  REDRED, 으르렁, 러브"
      },
      {
        "source": "youtube",
        "vid": "v1WXI43qRmg",
        "title": "지니 - KPOP 댄스 챌린지 모음🤍 (기대해, Bo Peep Bo Peep, 사쿠란보, NoNoNo, Mr. Chu, 너 때문에 미쳐, 연애의 조건, Be Yo"
      },
      {
        "source": "youtube",
        "vid": "EPDBkvGHmOg",
        "title": "[BJ비니] 박지윤 (Park Ji Yoon) - 성인식"
      },
      {
        "source": "youtube",
        "vid": "VNUnkEy1iTE",
        "title": "berry0314 - She Got That Dump Truck (Feat. The Quiett) - Leellamarz, TOIL"
      },
      {
        "source": "youtube",
        "vid": "-T8AIJBaBmc",
        "title": "하루S2 Haru - Twerking Duck - Neo, Jeiff"
      },
      {
        "source": "youtube",
        "vid": "78OyWamkZD8",
        "title": "BJ 미래 lolsos __mirash  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "qzYLV5iKdtM",
        "title": "BJ [G]Jippi♥ Jeehyeoun (智媛韩)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "hr07mc9_4UU",
        "title": "BJ 미래 lolsos __mirash  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "ojdF9UtLPCM",
        "title": "Afreecatv Korean stream Haru 💥 Do It - Cover"
      },
      {
        "source": "youtube",
        "vid": "Ya-wBC604MQ",
        "title": "BJ 미래 lolsos __mirash  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "WHIlxz-uBXw",
        "title": "BJ 혜림 (Hye rim) helmi94 🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "k1VHx517A64",
        "title": "🔥 제목 그대로 '나이스바디'.. 효민 Nice Body 추다 몸매로 압도해 버린 BJ제이 직캠"
      },
      {
        "source": "youtube",
        "vid": "_WwDSYgUEGI",
        "title": "BJ 미래 lolsos __mirash  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "C1ntiT3nvCg",
        "title": "[BJ비니] 닭 가슴살 스테이크와 샐러드 만들기!"
      },
      {
        "source": "youtube",
        "vid": "MuOb1ZGbiS4",
        "title": "BJ 혜밍 HyeMing  (dign1461)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "UnfM125iATU",
        "title": "서하빈♡ E.D.M SOOP KBJ Live Highlight"
      },
      {
        "source": "youtube",
        "vid": "Q82OGesbWyg",
        "title": "Korean Streamer Dancing To Cocaine Song"
      },
      {
        "source": "youtube",
        "vid": "Z8V3PZCCReI",
        "title": "韩国美女主播18禁收费房福利秀！"
      },
      {
        "source": "youtube",
        "vid": "Mjq_QMpg9R4",
        "title": "韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "ZQf3xYt2YeU",
        "title": "韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "xDNQzGGDUqs",
        "title": "韓國美女直播跳舞1"
      },
      {
        "source": "youtube",
        "vid": "tcJZ8hstto4",
        "title": "韩国美女直播 跳舞 走光 福利"
      },
      {
        "source": "youtube",
        "vid": "18igLwbeDx4",
        "title": "berry0314 - Kokain 2021 - initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "BwhexF6SqmY",
        "title": "Two months before turning thirty, the daily life of a woman reading alone at a c"
      },
      {
        "source": "youtube",
        "vid": "X1vSy7zPyvA",
        "title": "사랑을 알려주마"
      },
      {
        "source": "youtube",
        "vid": "rZ99SeZHq4c",
        "title": "【K-POP】PandaClass｜BJ#soll0002｜韓国ダンス PANDA LIVE"
      },
      {
        "source": "youtube",
        "vid": "pgJ8cDZNG1s",
        "title": "berry0314 - Swalla (feat. Nicki Minaj & Ty Dolla $ign)"
      },
      {
        "source": "youtube",
        "vid": "g2ErUmBiuUY",
        "title": "berry0314 - BUMPA - BIBI"
      },
      {
        "source": "youtube",
        "vid": "15tykMzflac",
        "title": "berry0314 - SHAKE IT - SISTAR"
      },
      {
        "source": "youtube",
        "vid": "QmtDiSJjJHs",
        "title": "berry0314 - MATI - Daisuki"
      },
      {
        "source": "youtube",
        "vid": "dDH5sWHAyUA",
        "title": "berry0314 - Busta Rhymes - Touch It"
      },
      {
        "source": "youtube",
        "vid": "uO4kVgV9aIw",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "s_mxklHN2C0",
        "title": "berry0314 - Do You Have Any Idea (Electro-funk) - Dushy Dj"
      },
      {
        "source": "youtube",
        "vid": "aqLNns1lPmk",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "C8942pFZvmc",
        "title": "berry0314 - Rosenfeld - Like U"
      },
      {
        "source": "youtube",
        "vid": "BcsjjdEq6CQ",
        "title": "berry0314 - Rollin' - Brave Girls"
      },
      {
        "source": "youtube",
        "vid": "AdLVX2YEeQs",
        "title": "berry0314 - EXID - Up & Down"
      },
      {
        "source": "youtube",
        "vid": "3Xsqwy83PdU",
        "title": "berry0314 - Milk Shake (Prod by. Jeiff, N.K) - 하니니"
      },
      {
        "source": "youtube",
        "vid": "r2rp3DgOeIA",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "pc3phhkTUZM",
        "title": "berry0314 - Papa Boosted - Atch"
      },
      {
        "source": "youtube",
        "vid": "5_9NvofZzKQ",
        "title": "berry0314 - Money - Cardi B"
      },
      {
        "source": "youtube",
        "vid": "22w37UTyRfA",
        "title": "berry0314 - Nasty - Tinashe"
      },
      {
        "source": "youtube",
        "vid": "rr8grHFhn2A",
        "title": "berry0314 - Come Back Down - TJR"
      },
      {
        "source": "youtube",
        "vid": "qRPfEgLEuko",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "Lwfl8Qf4uZE",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "8PdY1kwdPbQ",
        "title": "berry0314 - Milkshake (Slowed & Reverb) - TRFN"
      },
      {
        "source": "youtube",
        "vid": "7bF9nla-f88",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "SLlhphmlAfI",
        "title": "berry0314 - Beggin' (Extended) - Dj Dark"
      },
      {
        "source": "youtube",
        "vid": "oVe5vkwPRzU",
        "title": "berry0314 - Jay Park - Mommae (feat. Ugly Duck)"
      },
      {
        "source": "youtube",
        "vid": "T6dHTGj2HuI",
        "title": "berry0314 - Freaky - HyunA"
      },
      {
        "source": "youtube",
        "vid": "1tmbzgZ3dyI",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "gnywKT5VBpw",
        "title": "berry0314 - Mr. Chu (On Stage) (inst) (Instrumental) - Apink"
      },
      {
        "source": "youtube",
        "vid": "j3_VAThKd60",
        "title": "berry0314 - Aro Aro - Laboum"
      },
      {
        "source": "youtube",
        "vid": "yGkr0-jmVdI",
        "title": "하루S2 Haru - さくらんぼ"
      },
      {
        "source": "youtube",
        "vid": "gHhb5DKGfDQ",
        "title": "하루S2 Haru - Sold Out - Hawk Nelson"
      },
      {
        "source": "youtube",
        "vid": "_aC1V5qIKls",
        "title": "하루S2 Haru"
      },
      {
        "source": "youtube",
        "vid": "VnjKhFEvd1o",
        "title": "하루S2 Haru - Heaven (DJ Isaac Remix) - Dash Berlin"
      },
      {
        "source": "youtube",
        "vid": "HhrCMWr05iw",
        "title": "하루S2 Haru - Push up (Main Edit) - F4ST"
      },
      {
        "source": "youtube",
        "vid": "EUZf4d0gLhs",
        "title": "하루S2 Haru - Losing It - FISHER"
      },
      {
        "source": "youtube",
        "vid": "Ci5daH3pr8I",
        "title": "하루S2 Haru - frost and flame - Tiktok dj's beat"
      },
      {
        "source": "youtube",
        "vid": "2eW7xq46SQY",
        "title": "하루S2 Haru"
      },
      {
        "source": "youtube",
        "vid": "pHUFUbPDawU",
        "title": "berry0314 - Doja Cat - Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "KgZYRR0d-cg",
        "title": "berry0314 - Samsara - Tungevaag, Raaban"
      },
      {
        "source": "youtube",
        "vid": "DvTgEGYPVKA",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "AUlt8bLccs4",
        "title": "berry0314 - EMERGENCY (Prod. by Hukky Shibaseki) [feat. J-Tong]"
      },
      {
        "source": "youtube",
        "vid": "8oUOuZKbt4k",
        "title": "berry0314 - Bubble Pop! - HyunA"
      },
      {
        "source": "youtube",
        "vid": "k2IdknmjDd8",
        "title": "berry0314 - Doja Cat - Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "sQI7GdE6KJg",
        "title": "berry0314 - Baby Tate & Saweetie - Hey, Mickey!"
      },
      {
        "source": "youtube",
        "vid": "pZA7H47wgD4",
        "title": "berry0314 - Deli - Ice Spice"
      },
      {
        "source": "youtube",
        "vid": "f5gZQEs_N7s",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "VEzH6OyT24A",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "SPaOd70reBg",
        "title": "berry0314 - Cocaine 2021 - initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "JSuYEJI5new",
        "title": "berry0314 - Super Freaky Girl (Roman Remix) - Nicki Minaj"
      },
      {
        "source": "youtube",
        "vid": "AKChy1qdqrQ",
        "title": "berry0314 - Purple Lamborghini - Skrillex, Rick Ross"
      },
      {
        "source": "youtube",
        "vid": "9GgHvueKsQE",
        "title": "berry0314 - My Neck, My Back (Lick It) (Explicit) - Khia"
      },
      {
        "source": "youtube",
        "vid": "2XkPvg3lk_I",
        "title": "berry0314 - EMERGENCY (Prod. by Hukky Shibaseki) [feat. J-Tong]"
      },
      {
        "source": "youtube",
        "vid": "UME05cwxs6c",
        "title": "하루S2 Haru - Ai Otsuka - Sakuranbo"
      },
      {
        "source": "youtube",
        "vid": "RjGee04gMbc",
        "title": "하루S2 Haru - Be Your Cat - 츄정"
      },
      {
        "source": "youtube",
        "vid": "JXN_gRsQMSM",
        "title": "berry0314 - Phut Hon (DJ New Version) - Yin Yang"
      },
      {
        "source": "youtube",
        "vid": "j11TZ4CLbMw",
        "title": "berry0314 - Martini (Extended Mix) - 아스터 (ASTER), Jeiff"
      },
      {
        "source": "youtube",
        "vid": "aEWxX5KVsnM",
        "title": "berry0314 - Best Friend (feat. Doja Cat) - Saweetie"
      },
      {
        "source": "youtube",
        "vid": "aDXwlO_O5Xg",
        "title": "berry0314 - Tap In (Rap Life Live: Clark Atlanta University) - Saweetie"
      },
      {
        "source": "youtube",
        "vid": "_zdl0Tfmw00",
        "title": "berry0314 - Samsara - Tungevaag, Raaban"
      },
      {
        "source": "youtube",
        "vid": "KTQIWV13SDM",
        "title": "berry0314 - Kream - Iggy Azalea"
      },
      {
        "source": "youtube",
        "vid": "Hn17LMD9UtA",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "Agj9cgBErX4",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "nJSdkPiq9HQ",
        "title": "berry0314 - 10 Minutes - Lee Hyori"
      },
      {
        "source": "youtube",
        "vid": "jN1FjQ_MuAY",
        "title": "berry0314 - Give Me L.S.D Hendorphin & Jeiff"
      },
      {
        "source": "youtube",
        "vid": "cV8N2FjZxkg",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "Z69DkJTAmm8",
        "title": "berry0314 - Low (feat. T-Pain) - Flo Rida"
      },
      {
        "source": "youtube",
        "vid": "YK9DyZuHhOI",
        "title": "berry0314 - Jay Park - Mommae (feat. Ugly Duck)"
      },
      {
        "source": "youtube",
        "vid": "XqSqKb3kqZc",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "LR0Qm0HQRLk",
        "title": "berry0314 - Tell me (Sampling from Two of Hearts) - 원더걸스"
      },
      {
        "source": "youtube",
        "vid": "7MlpiMfeeWs",
        "title": "berry0314 - Body - Megan Thee Stallion"
      },
      {
        "source": "youtube",
        "vid": "tVMD-ucwRa0",
        "title": "하루S2 Haru - さくらんぼ - 大塚 愛"
      },
      {
        "source": "youtube",
        "vid": "K3e_pG7RR1s",
        "title": "Haru S2 - Hendorphin & Jeiff - Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "JoxRxNijV1A",
        "title": "하루S2 Haru - さくらんぼ"
      },
      {
        "source": "youtube",
        "vid": "LC52ZCAXkNI",
        "title": "berry0314 - Myo - Horurock"
      },
      {
        "source": "youtube",
        "vid": "HtetCMqNroQ",
        "title": "berry0314 - Catch Catch - YENA"
      },
      {
        "source": "youtube",
        "vid": "8LJSZj3bMgc",
        "title": "berry0314 - BerryPery - B.Berry"
      },
      {
        "source": "youtube",
        "vid": "yMiQUKSV7h4",
        "title": "berry0314 - Daisuki (Inst.) - MATI"
      },
      {
        "source": "youtube",
        "vid": "ui2BP__3f6A",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "hoUg62zfMho",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "_8S6fylwpf0",
        "title": "berry0314 - Doja Cat - Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "QA-HkCODks4",
        "title": "berry0314 - Hold Up - Neo, Jeiff"
      },
      {
        "source": "youtube",
        "vid": "AWZjNdhlDZE",
        "title": "berry0314 - TAILOR - Milkshake (Remix) - I'm Nhxa"
      },
      {
        "source": "youtube",
        "vid": "Lbr_mpBiCPc",
        "title": "berry0314 - miss A - Breathe"
      },
      {
        "source": "youtube",
        "vid": "mlS8Gbo4UwY",
        "title": "berry0314 - Deli - Ice Spice"
      },
      {
        "source": "youtube",
        "vid": "cKIWy93yD84",
        "title": "berry0314 - Full Moon (feat. Lena) - Sunmi"
      },
      {
        "source": "youtube",
        "vid": "LdQUKMLBTIQ",
        "title": "berry0314 - Tungevaag & Raaban - Samsara"
      },
      {
        "source": "youtube",
        "vid": "IUwthCEgWBE",
        "title": "berry0314 - MOVE - 태민 (TAEMIN)"
      },
      {
        "source": "youtube",
        "vid": "8p46b9iXMeo",
        "title": "berry0314 - Candy Shop - 50 Cent"
      },
      {
        "source": "youtube",
        "vid": "100QWHYw73Q",
        "title": "berry0314 - 10 Minutes - Lee Hyori"
      },
      {
        "source": "youtube",
        "vid": "c7hSed4u1eg",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "dpDU4IarWjs",
        "title": "berry0314 - New Thang - Redfoo"
      },
      {
        "source": "youtube",
        "vid": "s08n33S-NFg",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "2E28b-Za610",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "ZKLmgGraAPY",
        "title": "하루S2 Haru - ILLIT - It's Me"
      },
      {
        "source": "youtube",
        "vid": "eXq1jarCVzw",
        "title": "Haru - Shooting Star - JERIDE"
      },
      {
        "source": "youtube",
        "vid": "X2I1ufPcgL4",
        "title": "하루S2 Haru - Six Feet Under - Smash Into Pieces"
      },
      {
        "source": "youtube",
        "vid": "l2WxL3VknVY",
        "title": "하루S2 Haru - Trigger - Smash Into Pieces"
      },
      {
        "source": "youtube",
        "vid": "Ac4n-WHqQ0A",
        "title": "하루S2 Haru - Losing My Head - Julian Jordan"
      },
      {
        "source": "youtube",
        "vid": "I82Pe5ues9o",
        "title": "하루S2 Haru - Losing It (Radio Edit) - FISHER"
      },
      {
        "source": "youtube",
        "vid": "4t4ntSGqNAk",
        "title": "하루S2 Haru - IVE - BANG BANG"
      },
      {
        "source": "youtube",
        "vid": "ZUUAo0G4pdg",
        "title": "하루S2 Haru - RICA RICA - NATURE"
      },
      {
        "source": "youtube",
        "vid": "vn9Q33MayQQ",
        "title": "하루S2 Haru - Pink Lady (Radiant Rush Rework) - Vannak TG"
      },
      {
        "source": "youtube",
        "vid": "_gipAkVr0qs",
        "title": "berry0314 - 1, 2, 3, 4 (Original Mix) - BRN"
      },
      {
        "source": "youtube",
        "vid": "F5rDBrlQsts",
        "title": "berry0314 - f(x) - Chu~♡"
      },
      {
        "source": "youtube",
        "vid": "FWwQnyE6T_M",
        "title": "berry0314 - Aro Aro - Laboum"
      },
      {
        "source": "youtube",
        "vid": "9cXp92WB9q4",
        "title": "berry0314 - LILAC - IU"
      },
      {
        "source": "youtube",
        "vid": "5eQD6RNoNCo",
        "title": "berry0314 - BBIBBI - IU"
      },
      {
        "source": "youtube",
        "vid": "czZ2pNYGcKc",
        "title": "berry0314 - 모또 하야쿠 - 아리샤(Arisha)"
      },
      {
        "source": "youtube",
        "vid": "3sMX5cI8dt0",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "dXFDsLFL4rs",
        "title": "berry0314 - Black Eyed Peas - My Humps"
      },
      {
        "source": "youtube",
        "vid": "fp4MojWCSIA",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "-A7zROZ7p3I",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "1beKxeOjj4Q",
        "title": "berry0314 - Doja Cat - Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "KIqfTPgj4aU",
        "title": "berry0314 - Come Back Down - TJR"
      },
      {
        "source": "youtube",
        "vid": "5AEqX7KTt-4",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "28Q0dgnWvoM",
        "title": "berry0314 - Picture Picture Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "wdjhvFuKQLQ",
        "title": "berry0314 - Saxophone Magic (feat. UL(Yoo Jae-hwan), Cho Hee(Cho Hee)) - Park Myung Soo(Park Myun..."
      },
      {
        "source": "youtube",
        "vid": "Bzt_3bSam2g",
        "title": "berry0314 - Samsara - Tungevaag, Raaban"
      },
      {
        "source": "youtube",
        "vid": "fqqMVMPiAN8",
        "title": "berry0314 - Hendorphin & Jeiff Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "hqiDwwTJCVQ",
        "title": "berry0314 - Full Moon (feat. Lena) - Sunmi"
      },
      {
        "source": "youtube",
        "vid": "3kdPTycwdeE",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "7sHJiNI3psU",
        "title": "berry0314 - E:ku - 아스터 (ASTER), JERIDE"
      },
      {
        "source": "youtube",
        "vid": "Lot8WGry4EU",
        "title": "berry0314 - SHAKE IT - SISTAR"
      },
      {
        "source": "youtube",
        "vid": "8qMiXMTo6RI",
        "title": "berry0314 - Catch Catch - YENA"
      },
      {
        "source": "youtube",
        "vid": "wvyeSkIGVb8",
        "title": "berry0314 - 계엄령 (Martial Law) - B.A.S.E, FROG"
      },
      {
        "source": "youtube",
        "vid": "-3KE-jsubeM",
        "title": "berry0314 - HELLOVENUS - I'm Ill"
      },
      {
        "source": "youtube",
        "vid": "weSqj6rBXEI",
        "title": "berry0314 - Miniskirt - AOA"
      },
      {
        "source": "youtube",
        "vid": "4Q4gLtq6TC8",
        "title": "berry0314 - Saxophone Magic (feat.UL(유재환), Cho Hee(초희)) - Park Myung Soo(박명수), DinDin(딘딘)"
      },
      {
        "source": "youtube",
        "vid": "AtZtGMUqAec",
        "title": "berry0314 - Bubble Pop! - HyunA"
      },
      {
        "source": "youtube",
        "vid": "NvWM6BpoDOY",
        "title": "berry0314 - Jay Park Mommae (feat. Ugly Duck)"
      },
      {
        "source": "youtube",
        "vid": "wlVazMSLmpo",
        "title": "berry0314 - Hendorphin & Jeiff Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "aa-7kPJSYmU",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "MoYEG7NnTO4",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "4NUHNWvWaSQ",
        "title": "berry0314 - Money - Cardi B"
      },
      {
        "source": "youtube",
        "vid": "ATYkJagjy2k",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "D8DWEOniBAQ",
        "title": "berry0314 - 1, 2, 3, 4 (Original Mix) - BRN"
      },
      {
        "source": "youtube",
        "vid": "MFQlBugETKI",
        "title": "berry0314 - Miniskirt - AOA"
      },
      {
        "source": "youtube",
        "vid": "eoPeyL1xSa4",
        "title": "berry0314 - MOVE - 태민 (TAEMIN)"
      },
      {
        "source": "youtube",
        "vid": "jrTEckHyMaU",
        "title": "berry0314 - EXID Up & Down"
      },
      {
        "source": "youtube",
        "vid": "pShLm6NtVoY",
        "title": "berry0314 - 야몽음인 - 이바다"
      },
      {
        "source": "youtube",
        "vid": "fbsVU4sDfyw",
        "title": "berry0314 - Gummybear Song (English Version) - Gummibär, Gummybear"
      },
      {
        "source": "youtube",
        "vid": "XbAAV6VroWY",
        "title": "berry0314 - Milkshake - TRFN"
      },
      {
        "source": "youtube",
        "vid": "P5AmuvL1v1U",
        "title": "berry0314 - 1, 2, 3, 4 (Original Mix) - BRN"
      },
      {
        "source": "youtube",
        "vid": "zwgb_uWUSJg",
        "title": "berry0314 - Terminal Rangers (Original Mix) - Epiik, Sixthema, Arkins"
      },
      {
        "source": "youtube",
        "vid": "Gdxk8Ndd5zg",
        "title": "berry0314 - Kokain 2021 - initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "dRqBkpD5T5w",
        "title": "berry0314 - E:ku - 아스터 (ASTER), JERIDE"
      },
      {
        "source": "youtube",
        "vid": "Z3lKAAtBT-Q",
        "title": "berry0314 - Just Blow (Original Mix) - DJ Hero"
      },
      {
        "source": "youtube",
        "vid": "VFTK6fUlz2g",
        "title": "berry0314 - CLOSER - JEON SOMI"
      },
      {
        "source": "youtube",
        "vid": "8iGFINEcLUs",
        "title": "berry0314 - Miniskirt - AOA"
      },
      {
        "source": "youtube",
        "vid": "1B8AAl_FNyA",
        "title": "berry0314 - Full Bodied - GHOST DATA"
      },
      {
        "source": "youtube",
        "vid": "xvk2SrpYlHU",
        "title": "berry0314 - Catch Catch - YENA"
      },
      {
        "source": "youtube",
        "vid": "jbmHG274IgY",
        "title": "berry0314 - Doja Cat - Get Into It (Yuh"
      },
      {
        "source": "youtube",
        "vid": "HW4MfM-t9mE",
        "title": "berry0314 - Full Moon (feat. Lena) - Sunmi"
      },
      {
        "source": "youtube",
        "vid": "roTa6gC34fA",
        "title": "berry0314 - Doja Cat Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "_uT6ucNK4TU",
        "title": "berry0314 - Pháo 2 Phút Hơn (KAIZ Remix)"
      },
      {
        "source": "youtube",
        "vid": "97IgADN07Tw",
        "title": "berry0314 - PARTY TRAIN"
      },
      {
        "source": "youtube",
        "vid": "kgGG7cNA-EY",
        "title": "berry0314 - Just Blow (Original Mix) - DJ Hero"
      },
      {
        "source": "youtube",
        "vid": "TZgyts0Br7o",
        "title": "berry0314 - Losing It - FISHER"
      },
      {
        "source": "youtube",
        "vid": "ZQuYn1s9vD4",
        "title": "berry0314 - Catch Catch - YENA"
      },
      {
        "source": "youtube",
        "vid": "rgg-3LkqjYg",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "Cf83bF3Qqik",
        "title": "berry0314 - Hendorphin & Jeiff Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "CamAXfoAQvc",
        "title": "berry0314 - Swalla (feat. Nicki Minaj, Ty Dolla $ign) - Jason Derulo"
      },
      {
        "source": "youtube",
        "vid": "652SA8caftk",
        "title": "berry0314 - New Thang - Redfoo"
      },
      {
        "source": "youtube",
        "vid": "We9jQS12l_w",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "4P0Rx5GcfIs",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "EiyykhlA8Tw",
        "title": "berry0314 - Come Back Down - TJR"
      },
      {
        "source": "youtube",
        "vid": "_SVFhM955eY",
        "title": "berry0314 - Deli - Ice Spice"
      },
      {
        "source": "youtube",
        "vid": "Zlpeer1bChU",
        "title": "berry0314 - Best Friend (feat. Doja Cat) - Saweetie"
      },
      {
        "source": "youtube",
        "vid": "2OM1LhNUjYg",
        "title": "berry0314 - Samsara - Tungevaag, Raaban"
      },
      {
        "source": "youtube",
        "vid": "VJCSXBF8NN0",
        "title": "berry0314 - SUPERSTAR"
      },
      {
        "source": "youtube",
        "vid": "QRCPufckoyM",
        "title": "berry0314 - My Humps (A Cappella) - The Black Eyed Peas"
      },
      {
        "source": "youtube",
        "vid": "XIkq5i5ZOyA",
        "title": "berry0314 - Rosenfeld Like U"
      },
      {
        "source": "youtube",
        "vid": "WxzJU6WA35g",
        "title": "berry0314 - Gee - SRB Project"
      },
      {
        "source": "youtube",
        "vid": "TnUDNENc4rg",
        "title": "berry0314 - Into You - Jun Hyo Seong"
      },
      {
        "source": "youtube",
        "vid": "GMSamWs3wwg",
        "title": "berry0314 - Miniskirt - AOA"
      },
      {
        "source": "youtube",
        "vid": "9mnd0QEym8Y",
        "title": "berry0314 - Abracadabra - Brown Eyed Girls"
      },
      {
        "source": "youtube",
        "vid": "zsAfOw1U6CU",
        "title": "berry0314 - Jay Park Mommae (feat. Ugly Duck)"
      },
      {
        "source": "youtube",
        "vid": "yUNwEdSHhTM",
        "title": "berry0314 - What is Love? - TWICE"
      },
      {
        "source": "youtube",
        "vid": "yZJeD3Lq9VU",
        "title": "berry0314 - TT - TWICE"
      },
      {
        "source": "youtube",
        "vid": "n1JKqiVnmEg",
        "title": "berry0314 - Lion Heart - Girls' Generation"
      },
      {
        "source": "youtube",
        "vid": "gYjHQpgdeb4",
        "title": "berry0314 - Aster & JERIDE E: ku"
      },
      {
        "source": "youtube",
        "vid": "10_Yl94OFcY",
        "title": "berry0314 - 1, 2, 3, 4 (Original Mix) - BRN"
      },
      {
        "source": "youtube",
        "vid": "1FzHJQj2qrA",
        "title": "berry0314 - Up & Down (Instrumental) - EXID"
      },
      {
        "source": "youtube",
        "vid": "IB2OljAtgnQ",
        "title": "berry0314 - Kokain 2021 - initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "DNz700WTNoQ",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "wAI8aVnGpBU",
        "title": "berry0314 - E:ku - 아스터 (ASTER), JERIDE"
      },
      {
        "source": "youtube",
        "vid": "6qRmBXUt6dQ",
        "title": "berry0314 - ALEXA PERL Superstar (Club Mix)"
      },
      {
        "source": "youtube",
        "vid": "FWLzJg795bg",
        "title": "berry0314 - Come Back Down - TJR"
      },
      {
        "source": "youtube",
        "vid": "p-ULYiIu-90",
        "title": "berry0314 - Hendorphin & Jeiff Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "5eEXl-KMUR4",
        "title": "berry0314 - Doja Cat - Boss Bitch"
      },
      {
        "source": "youtube",
        "vid": "SKYuUsdsuoE",
        "title": "berry0314 - Gambare Gambare Senpai - Bemax"
      },
      {
        "source": "youtube",
        "vid": "h2GmqfToSyQ",
        "title": "berry0314 - Best Friend (feat. Doja Cat) - Saweetie"
      },
      {
        "source": "youtube",
        "vid": "SEhKC7BOPK0",
        "title": "berry0314 - Come Back Down - TJR"
      },
      {
        "source": "youtube",
        "vid": "wrmwAZaDzyM",
        "title": "berry0314 - 1, 2, 3, 4 (Original Mix) - BRN"
      },
      {
        "source": "youtube",
        "vid": "bkTNLKaUwCA",
        "title": "berry0314 - Samsara - Tungevaag, Raaban"
      },
      {
        "source": "youtube",
        "vid": "D1OD40_QNlg",
        "title": "berry0314 - Swalla (feat. Nicki Minaj, Ty Dolla $ign) - Jason Derulo"
      },
      {
        "source": "youtube",
        "vid": "UB4JLGyGg0g",
        "title": "berry0314 - JEON SOMI CLOSER"
      },
      {
        "source": "youtube",
        "vid": "I2NxvZbSWnM",
        "title": "berry0314 - Dikai MEGA DO LOW"
      },
      {
        "source": "youtube",
        "vid": "YlVK22sLIHQ",
        "title": "berry0314 - Rosenfeld Like U"
      },
      {
        "source": "youtube",
        "vid": "bJndH96WV98",
        "title": "berry0314 - ZICO Eureka (feat. Zion.T)"
      },
      {
        "source": "youtube",
        "vid": "P9qu6PEvm6Q",
        "title": "berry0314 - Redfoo New Thang"
      },
      {
        "source": "youtube",
        "vid": "DR2ceYf9ZRw",
        "title": "berry0314 - 1, 2, 3, 4 BRN"
      },
      {
        "source": "youtube",
        "vid": "OO2NUeYSiXs",
        "title": "berry0314 - Redfoo Party Train"
      },
      {
        "source": "youtube",
        "vid": "j2zt64QertQ",
        "title": "berry0314 - Hendorphin & Jeiff Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "89MYxip50Og",
        "title": "berry0314 - Get Into It (Yuh) Doja Cat"
      },
      {
        "source": "youtube",
        "vid": "xzuGJIt2Mc0",
        "title": "berry0314 - Boss Bitch Doja Cat"
      },
      {
        "source": "youtube",
        "vid": "hYaW9Cf-UqQ",
        "title": "berry0314 - Like That - Doja Cat"
      },
      {
        "source": "youtube",
        "vid": "lagK-mqz5gA",
        "title": "berry0314 - Hold Up - Neo, Jeiff"
      },
      {
        "source": "youtube",
        "vid": "oBhnJ1X_Pvo",
        "title": "berry0314"
      },
      {
        "source": "youtube",
        "vid": "t4bue1UKY9k",
        "title": "berry0314 - Gangsta Walk - Avila"
      },
      {
        "source": "youtube",
        "vid": "AzT3pww-aqw",
        "title": "berry0314 - Do It - Ilkay Sencan"
      },
      {
        "source": "youtube",
        "vid": "pABz1tn-sJA",
        "title": "berry0314 - 15.12.2025"
      },
      {
        "source": "youtube",
        "vid": "7R36X6Z1_uQ",
        "title": "berry0314 - Hendorphin & Jeiff - Give Me L.S.D"
      },
      {
        "source": "youtube",
        "vid": "xCNFK3nNnQQ",
        "title": "berry0314 - Kokain 2021 - initio, JERIDE"
      },
      {
        "source": "youtube",
        "vid": "iHBRroNpiMU",
        "title": "만약 그런 일이 있더라도 놀라지 마세요... #kbj #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "EDSZi8awTho",
        "title": "보기 드문 또 다른 면모 #kbj #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "hgqM0JxWSmA",
        "title": "이 여성은 중년 남성조차 편안하게 해줄 수 있다! #kbj #pandaclass"
      },
      {
        "source": "youtube",
        "vid": "yKHP8-u_S9k",
        "title": "지니 - 유행 챌린지 모음🤍 말포이 TS_ver (모또모또, 앙카존, 냥 이치니산, 센빠이)"
      }
    ],
    "dates": []
  },
  {
    "id": "yandex",
    "name": "Yandex",
    "platform": "合集",
    "archives": 0,
    "avatar": "",
    "tags": [
      "Yandex",
      "合集"
    ],
    "clips": [
      {
        "source": "youtube",
        "vid": "zeYMls3p_6A",
        "title": "🎵 섹시댄스 😍 Korean BJ 🔞 하루 19금 여비서룩 호루라기 💋korean KBJ sexy dance 트월킹💋 . 아프리카 BJ 비제이"
      },
      {
        "source": "youtube",
        "vid": "zECCFdYrBe8",
        "title": "BJ피츄 - 섹시 트월킹 댄스(Sexy Twerking Dance) - AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "No1Jo4cRKxc",
        "title": "korean bj sexy dance, [ 4K ] UMC, 한국 bj비제이 섹시,비제이 핫,비제이 댄스,룩북 비키니,韓国のbjbj セクシー,bjホット、bjダンス、ルックブックビキニ"
      },
      {
        "source": "youtube",
        "vid": "Eykz7Nzf5As",
        "title": "Korea Bj 레이샤고은   19금 섹시댄스Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "8QAmc6pxn6A",
        "title": "Korea Bj 아름e♡   19금 섹시댄스Sexy Dance   야시시"
      },
      {
        "source": "youtube",
        "vid": "GWcNlmq-Qek",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞6"
      },
      {
        "source": "youtube",
        "vid": "VTW9rFM6FgY",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞7"
      },
      {
        "source": "youtube",
        "vid": "FPGGdL9Dk6M",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞9"
      },
      {
        "source": "youtube",
        "vid": "sCw72LaIsM4",
        "title": "🤗🤭BJ Dance(Bikini) |  비키니 댄스 | golaniyule0 | E:ku - 아스터(ASTER), JERIDE ㅣ (이쿠욧 댄스 원곡)"
      },
      {
        "source": "youtube",
        "vid": "ym75Hv3nv_Y",
        "title": "超色19+徐雅 | 关注每日更新 | 【KBJ】seoa 서아 韩国主播热舞 sexy dance 45"
      },
      {
        "source": "youtube",
        "vid": "n6S_1V2gUxU",
        "title": "korean afreecatv BJ 서안 徐婉 sexy dance 19+ 韩国女主播热舞15"
      },
      {
        "source": "youtube",
        "vid": "2RqdzCMQKWQ",
        "title": "🎵 섹시댄스 😍 Korean BJ 💋 하루S2  짠해 🔞 KBJ sexy dance 트월킹💋. 아프리카 BJ 비제이"
      },
      {
        "source": "youtube",
        "vid": "BgA0nzPrqps",
        "title": "🎵 섹시댄스 😍 Korean BJ 🔞 하루S2  몸 💋KBJ sexy dance 트월킹💋 . 아프리카 BJ 비제"
      },
      {
        "source": "youtube",
        "vid": "paQxEFi94O0",
        "title": "BJ피츄💕섹시댄스  sexy dance  LIZOT   Trippin'트월킹"
      },
      {
        "source": "youtube",
        "vid": "ho7ThYPiJUU",
        "title": "🎵 섹시댄스 😍 Korean BJ 🔞 【하루S2】 이리로(배드키즈) 댄스 girl sexy dance 💋korean KBJ sexy dance 트월킹💋 . 아프리카 BJ 비제이"
      },
      {
        "source": "youtube",
        "vid": "EvyXWNMkkxE",
        "title": "🎵 섹시댄스 😍 Korean BJ 🔞 BJ햄찡 - 성인식 - 박지윤 💋korean KBJ sexy dance 트월킹💋 . 아프리카 BJ 비제이"
      },
      {
        "source": "youtube",
        "vid": "xxrki_0fNzs",
        "title": "sexy dance hot dance Tight Pants Stockings Leather Leggings  ホットダンス 핫 댄스 美女热舞"
      },
      {
        "source": "youtube",
        "vid": "g29966ilD98",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##07"
      },
      {
        "source": "youtube",
        "vid": "KXbU2Bktw0s",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##09"
      },
      {
        "source": "youtube",
        "vid": "0XdhbDmR3W4",
        "title": "Korean Hot Sexy BJ Dance 💙 섹시댄스 Bj #27 ❤️  레전드 의상 - Touch my body"
      },
      {
        "source": "youtube",
        "vid": "vNChyM5y5Sc",
        "title": "Korean bj sexy dance | Bj 지삐 섹시 교복 댄스 [ep - 13]"
      },
      {
        "source": "youtube",
        "vid": "pIsNqJPs8Mg",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##02"
      },
      {
        "source": "youtube",
        "vid": "M3EQaXlvs8s",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##06"
      },
      {
        "source": "youtube",
        "vid": "1JUMOAEUdsQ",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##03"
      },
      {
        "source": "youtube",
        "vid": "xMCUBGcl_g0",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##08"
      },
      {
        "source": "youtube",
        "vid": "QcGuE3jAM0M",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##05"
      },
      {
        "source": "youtube",
        "vid": "yJLsIWIAN48",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##04"
      },
      {
        "source": "youtube",
        "vid": "jF9478reHig",
        "title": "韩国BJ性感女主播热舞 BJ korea sexy hot dance ##15"
      },
      {
        "source": "youtube",
        "vid": "G3uIn4uiSUs",
        "title": "Go Eun, Laysha, 고은, 레이샤, BJ, Korean, 19+ Sexy Dance 2"
      },
      {
        "source": "youtube",
        "vid": "URC_3qwyDWQ",
        "title": "19+ Sexy Dance Afreeca TV Korea Bj Girl | Cover by 박소은"
      },
      {
        "source": "youtube",
        "vid": "I9Ta1TamDf4",
        "title": "BJ Neat Korea Girl BJ Sexy Dance In Bikini #3 #koreabj #bikini #sexydance #koreagirls"
      },
      {
        "source": "youtube",
        "vid": "E8Y4hawtaT0",
        "title": "[BJ햄찡] 오토바이 트월킹 (19금 버전) 댄스 리액션"
      },
      {
        "source": "youtube",
        "vid": "jSAHmjNsxJU",
        "title": "korean bj sexy dance, 한국 섹시 댄스, 한국 섹시, 한국 bj, 한국 무용,한국의 뜨거운, 한국어 귀여운,韓国のホット、韓国のかわいい"
      },
      {
        "source": "youtube",
        "vid": "-uNc2TtdVSA",
        "title": "BJ-섹시댄스(Sexy Dance)"
      },
      {
        "source": "youtube",
        "vid": "Dc4e_zf7TtY",
        "title": "Korean Bj sexy dance | Bj 하루 섹시 노출 댄스 [ep - 21]"
      },
      {
        "source": "youtube",
        "vid": "F6Xwjt4No5U",
        "title": "네 제가 원조 창시자입니다.컴백다운(Comedack down) 섹시댄스 #섹시댄스 #여캠 #dance #방송 #커버댄스 #combackdown #여캠 #sexydance"
      },
      {
        "source": "youtube",
        "vid": "lTU4ZlQyI6A",
        "title": "취미로 해본 섹시댄스(Sexy Dance) (Feat. 박재범 Jay Park '뻔하잖아 You Know')"
      },
      {
        "source": "youtube",
        "vid": "Vs0EqGZ87i8",
        "title": "So cool 섹시댄스(Sexy dance) - 레이싱모델(Race queen) 이예빈 -홍대 인터뷰 - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "Ze3gSb6J8eQ",
        "title": "주간아이돌 - 143회 크레용팝 금미 소율 섹시댄스 Crayon Pop sexy dance"
      },
      {
        "source": "youtube",
        "vid": "8zou_gOUalU",
        "title": "【TVPP】Secret - Sexy Dance + I do I do, 시크릿 - 섹시 댄스 + 아이 두 아이 두 @ 2013 KMF"
      },
      {
        "source": "youtube",
        "vid": "ME_Irzaj_NA",
        "title": "신동의 심심타파 - Gag woman Kim Ji-min, Couple sexy dance - 개그우먼 김지민 손잡고 커플 섹시댄스 20130813"
      },
      {
        "source": "youtube",
        "vid": "qprA1vqhAig",
        "title": "섹시한 레깅스녀 섹시댄스 SEXY DANCE"
      },
      {
        "source": "youtube",
        "vid": "6Tf5B0CI-pU",
        "title": "주간아이돌 - 주간 아이돌 110회   비스트 섹시댄스 종결자 BEAST SEXY DANCE FINAL セクシーダンス終結者"
      },
      {
        "source": "youtube",
        "vid": "TkS_QgmSY3c",
        "title": "신동의 심심타파 - FIESTAR' sexy dance, 피에스타 섹시댄스 20131123"
      },
      {
        "source": "youtube",
        "vid": "SIoVPJnAQHk",
        "title": "신동의 심심타파 - Heechul(Super Junior)'s sexy dance!, 김희철의 섹시댄스! 20130902"
      },
      {
        "source": "youtube",
        "vid": "BzXUqhB66Fw",
        "title": "【TVPP】IU - Poppin Dance + Sexy Dance, 아이유 - 팝핀댄스 + 섹시댄스 @ World Changing Quiz Show"
      },
      {
        "source": "youtube",
        "vid": "jurUr8MKrMc",
        "title": "斗鱼  热舞 抖胸 ella亦亦"
      },
      {
        "source": "youtube",
        "vid": "NfywU1T0Ub4",
        "title": "BJ 바비앙 帕碧昂 0729 sexy dance 摩托摇 性感舞蹈 热舞"
      },
      {
        "source": "youtube",
        "vid": "a8kxmMAYP50",
        "title": "Korean BJ 랑 兰 比基尼 bikini  抖臀 热舞 地板舞 ass shaking"
      },
      {
        "source": "youtube",
        "vid": "P_8b1KqP0-o",
        "title": "Korean bj sexy dance,  Korean bj, Korean sexy, Korean dance한국 bj,비제이 섹시,bj댄스,아름다운 bj, 韓国のbj、bj セクシー,"
      },
      {
        "source": "youtube",
        "vid": "A-lnc78jAZo",
        "title": "🔥亚男性感舞蹈4K | Sexy Dance of Pretty Women | 아름다운 여성들의 섹시한 춤 | 美女たちのセクシーダンス🔥"
      },
      {
        "source": "youtube",
        "vid": "LCadHqESV3c",
        "title": "4K60 BJ 바비앙-♥ gmlwl0202 - Sexy Dance 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "54-_5wkUrTs",
        "title": "afreecaTV - 하루S2（HaruS2）-  cos黑丝热舞（Rollin）  200609     Stockings sexy dance"
      },
      {
        "source": "youtube",
        "vid": "uTEpE9BaGR4",
        "title": "BJ 아름 섹시댄스 트월킹 19"
      },
      {
        "source": "youtube",
        "vid": "OkybJAm7lAM",
        "title": "【热舞主播】韩国热舞系列—2（夜色热舞#45）Sexy dance"
      },
      {
        "source": "youtube",
        "vid": "FJbPRMsmMhw",
        "title": "韩国主播 尹素婉 쏘님 热舞 staru2u KBJ SSO SEXY DANCE AFREECATV"
      },
      {
        "source": "youtube",
        "vid": "ZBVqa0kjVnA",
        "title": "PandaLive PandaClass Sexy Dance 熊猫班 韩国女团 直播 女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "Im9h4JxRg-g",
        "title": "熊猫直播 PandaTV 2019-02-10 mua车车酱 多视角 热舞 身材超好 1080P  | Chinese live cam girl  SEXY DANCE"
      },
      {
        "source": "youtube",
        "vid": "gckVVpg9_N0",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "LPJnDDdB_iw",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "nD40tIZlC7c",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "MJ7MWqChsjM",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "-8gg3bfrT5c",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "gcXwGVnNBME",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "bDdX_qeiZDk",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "ESxXBn_00E0",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "aW9ipKm_Tr8",
        "title": "韩主播热舞South Korean bj hot dance"
      },
      {
        "source": "youtube",
        "vid": "PPq7oFWEze8",
        "title": "😱BJ Dance | 비키니 댄스 | god_lita(갓리타) | LE SSERAFIM - Perfect Night"
      },
      {
        "source": "youtube",
        "vid": "mOURcKG-R0A",
        "title": "korean bj sexy dance, 한국 bj,한국 섹시,한국 무용,한국 룩북,한국어(4k)"
      },
      {
        "source": "youtube",
        "vid": "ntQd42ICdJI",
        "title": "COYOTE DANCE(596) & โคโยตี้ สาวสวย & sexy dancing & セクシーダンス & เต้นเซ็กซี่ & 섹시댄"
      },
      {
        "source": "youtube",
        "vid": "mnGrQN_L6nM",
        "title": "廟會活動辣妹熱舞(457) 歐嗨呦 OhHiYo & sexy dancing & セクシーダンス & เต้นเซ็กซี่ & 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "ztWWsNbMvgg",
        "title": "주간아이돌 - 주간 아이돌 111회   힘찬 섹시댄스 powerful sexy dancing セクシーダンス"
      },
      {
        "source": "youtube",
        "vid": "mSsDWmhDeFg",
        "title": "BJ E다연 섹시댄스 트월킹 19"
      },
      {
        "source": "youtube",
        "vid": "pVyjaoxk8BE",
        "title": "BJ E다연 섹시댄스 트월킹 19"
      },
      {
        "source": "youtube",
        "vid": "jqx1YaTkBOU",
        "title": "안녕 오빠. 비키니 댄스 | korean bj | korean trending dance"
      },
      {
        "source": "youtube",
        "vid": "KNElq8JiYfc",
        "title": "#1 Korean BJ Sexy dancing Maid cosplay - A r i a BJ"
      },
      {
        "source": "youtube",
        "vid": "upXLMCzvGJ4",
        "title": "10 22  China BJ Sexy Dance 검스 살스 Asian Hot 热舞 暖暖"
      },
      {
        "source": "youtube",
        "vid": "mnmp85BPgvk",
        "title": "Korean BJ Haru Sexy Dance 韩璐 性感热舞 110"
      },
      {
        "source": "youtube",
        "vid": "SDI0n6JAoBs",
        "title": "Korean BJ Haru Sexy Dance 韩璐 性感热舞 59"
      },
      {
        "source": "youtube",
        "vid": "UZk3JxYWCsw",
        "title": "Korean BJ Haru Sexy Dance 韩璐 性感热舞 53"
      },
      {
        "source": "youtube",
        "vid": "OI8ud2mwz6U",
        "title": "Korean BJ Haru Sexy Dance 韩璐 性感热舞 33"
      },
      {
        "source": "youtube",
        "vid": "CvJwLkwmTTc",
        "title": "BJ햄찡 韩国美女主播BJ（黑珍）直播热舞视频Korean BJ sexy dance 可爱迷人小姐姐黑珍在线性感热舞"
      },
      {
        "source": "youtube",
        "vid": "xf6w8knqpiY",
        "title": "KOREAN BJ DANCE 👄 BJ햄찡 트월킹 오토바이 Korean BJ햄찡  Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "91qFrz5FVos",
        "title": "korean Bj bikini dance"
      },
      {
        "source": "youtube",
        "vid": "EmUBJXVxLFM",
        "title": "[BJ햄찡] (19금) 덜덜덜 댄스 리액션"
      },
      {
        "source": "youtube",
        "vid": "lnbS72wtQjE",
        "title": "[BJ햄찡] (19금) 성인식 댄스 리액션"
      },
      {
        "source": "youtube",
        "vid": "hAepWPYtRoo",
        "title": "Korean BJ - Sexy Dance in Hot Maid Outfit and Thigh-highs"
      },
      {
        "source": "youtube",
        "vid": "L8r0OLVuWMo",
        "title": "Korean BJ - Sexy Dance in Hot Maid Outfit"
      },
      {
        "source": "youtube",
        "vid": "cwj6Ohq8880",
        "title": "BJ [G] 지삐 Korean BJ Jeehyeoun Sexy Dance in Maid Dress"
      },
      {
        "source": "youtube",
        "vid": "agnoL83Gj-k",
        "title": "Laysha Go Eun, 레이샤, 고은, 200612, BJ, Maid Outfit Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "qzwjqXlCEAg",
        "title": "Korean bj sexy dance | Bj 하루 코카인 댄스 [ep - 01]"
      },
      {
        "source": "youtube",
        "vid": "ZSYgvG6X4cM",
        "title": "PandaTV:572475 tou小米 “Sexy dance”舞蹈1 20170304"
      },
      {
        "source": "youtube",
        "vid": "GGKOvGUaojI",
        "title": "BJ 섹시댄스 EDM dance"
      },
      {
        "source": "youtube",
        "vid": "wHm9g49yLrU",
        "title": "👄 KOREAN BJ DANCE 👄 สาวเกาหลี 💃섹시댄스 2021 | EP.134"
      },
      {
        "source": "youtube",
        "vid": "K-BD5soLJRw",
        "title": "👄 KOREAN BJ DANCE 👄 สาวเกาหลี 💃섹시댄스 2021 | EP.144"
      },
      {
        "source": "youtube",
        "vid": "CHXkrWXRqng",
        "title": "👄 KOREAN BJ DANCE 👄 สาวเกาหลี 💃섹시댄스 2021 | EP.139"
      },
      {
        "source": "youtube",
        "vid": "-FlawiTRv28",
        "title": "👄 KOREAN BJ DANCE 👄 สาวเกาหลี 💃섹시댄스 2021 | EP.141"
      },
      {
        "source": "youtube",
        "vid": "DRmZk5Wt8OE",
        "title": "BJ이슬이 섹시댄스 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "wU1o6Ej_XHw",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈 kiss2514"
      },
      {
        "source": "youtube",
        "vid": "Y_yu-F1nPcA",
        "title": "Korean Bj hanny27 Sexy Dance 韩国BJ主播性感舞蹈 25"
      },
      {
        "source": "youtube",
        "vid": "eXE-F3KcONc",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈5"
      },
      {
        "source": "youtube",
        "vid": "p6TwuEyq9v8",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈2"
      },
      {
        "source": "youtube",
        "vid": "V9EhtyMM9nE",
        "title": "[초플링 Dance] 섹시댄스를 못봤다고?! 지금 보여줄게! 초플링의 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "cqzF9Z-akzU",
        "title": "Korean Bj Sexy Dance 韩国BJ主播性感舞蹈 kiss2514"
      },
      {
        "source": "youtube",
        "vid": "Eh7RaKcmcYY",
        "title": "#shorts #dance #여캠 #섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "WKZG1wyMHsk",
        "title": "【热舞】smmms2002 2025-11-25【完整舞蹈可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "ICo1TSfiZLQ",
        "title": "BJ아름 - 섹시댄스( Dance - Just Blow)"
      },
      {
        "source": "youtube",
        "vid": "FszYPuTgKT4",
        "title": "안입ㅇㅓㅆ - 곧 19금 섹댄 ㄱㄱㄱㄱㄱ ( VOD 28.11.21 )【 BJ햄찡 】"
      },
      {
        "source": "youtube",
        "vid": "_DoiK7SaaCs",
        "title": "Korean Bj sexy dance | Bj 하루 야한 댄스 [ep - 23]"
      },
      {
        "source": "youtube",
        "vid": "_X0QM-ryXt8",
        "title": "PandaTV:572475 tou小米 “Sexy dance”舞蹈2 20170304"
      },
      {
        "source": "youtube",
        "vid": "EU23da-ZQ18",
        "title": "性感舞蹈 sexy dance 햄찡 Gusdk2362 27 07 22 5"
      },
      {
        "source": "youtube",
        "vid": "EMYSBU8l5KY",
        "title": "Korean Bj hanny27 Sexy Dance 韩国BJ主播性感舞蹈 23"
      },
      {
        "source": "youtube",
        "vid": "mQ57HO_Ha-A",
        "title": "Korean Bj sexy dance | Bj 지삐 야한 댄스 [ep - 31]"
      },
      {
        "source": "youtube",
        "vid": "F9P3jeJ0HEQ",
        "title": "korean bj dance 💗 EXID 섹시댄스 핫핑크"
      },
      {
        "source": "youtube",
        "vid": "Q17qG-jE5io",
        "title": "KOREAN BJ DANCE #10 HOT BJ SEXY DANCE KOREAN"
      },
      {
        "source": "youtube",
        "vid": "wT6OZfYyxc8",
        "title": "KOREAN BJ DANCE #13 HOT BJ SEXY DANCE"
      },
      {
        "source": "youtube",
        "vid": "N7UuoMG_9wI",
        "title": "Sexy Dance BJ Seoa hot 100%"
      },
      {
        "source": "youtube",
        "vid": "7F0DTf7NsQU",
        "title": "Korean BJ sexy dance | BJ 하정Hajeong河井(7)"
      },
      {
        "source": "youtube",
        "vid": "mh0X0s5WtHI",
        "title": "Korean BJ Sexy Dance Come Back Down 아름e"
      },
      {
        "source": "youtube",
        "vid": "p6bLhHjUDe0",
        "title": "Korean BJ Sexy Dance E.P 3"
      },
      {
        "source": "youtube",
        "vid": "CTTqzJnJ22E",
        "title": "Korean BJ【golaniyule0】KBJ Dance - Sexy Dance collection😍"
      },
      {
        "source": "youtube",
        "vid": "t3ozWFqAKR4",
        "title": "[4K] - KBJ - Korean BJ Dance - BJ Dance - Sexy Dance - Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "h5MlucMuJrU",
        "title": "Watch AfreecaTV Korean BJ Sexy dance ljk8648 4K KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "9IkYQmwfnu8",
        "title": "AfreecaTV BJ Korean Girl (dmsgp0810) Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "tWCX5twXbcw",
        "title": "Korean BJ dance Afreecatv sooplive 韩国女主播 性感热舞 直播录制 跳舞"
      },
      {
        "source": "youtube",
        "vid": "ZWB7qFqfvNk",
        "title": "Afreecatv VOD 6 Korean BJ햄찡 gusdk2362 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "OamAoRDBTPQ",
        "title": "Korean Girl Dancing AfreecaTV 53 #dance #sexydance#dign1461"
      },
      {
        "source": "youtube",
        "vid": "RhtAg3T4fsY",
        "title": "www9927 afreecatv sexydance"
      },
      {
        "source": "youtube",
        "vid": "plff2L0zbBI",
        "title": "[AfreecaTV VR] 레이싱모델 퍼포먼스팀 '탑걸(TopGirl)' - SHAKE IT [4K] [Sexy Dance]  #360°"
      },
      {
        "source": "youtube",
        "vid": "2H_iFf1FY1o",
        "title": "Afreecatv VOD 6 Korean BJ햄찡 gusdk2362 Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "AmEnaVi_7L4",
        "title": "Sexy Korean BJ dance 53"
      },
      {
        "source": "youtube",
        "vid": "Om0LB5pj9H8",
        "title": "Sexy korean dance"
      },
      {
        "source": "youtube",
        "vid": "dCTouAzUC3M",
        "title": "BJ Rang {BJ랑} ~ EDM Remix sexy dance compilation"
      },
      {
        "source": "youtube",
        "vid": "KeplOQkYjN8",
        "title": "BJ Dance - Sexy Dance - KBJ - Korean BJ Dance | Afreeca TV 【】"
      },
      {
        "source": "youtube",
        "vid": "I04pN3y_jJk",
        "title": "Arisha {아리샤} ~ Leellamarz & TOIL B B B  sexy dance"
      },
      {
        "source": "youtube",
        "vid": "-jrlssI2gj0",
        "title": "여캠 섹시 댄스 메이커..."
      },
      {
        "source": "youtube",
        "vid": "BazF-h8HS1s",
        "title": "BJ햄찡 [섹시 댄스] 리액션"
      },
      {
        "source": "youtube",
        "vid": "yqAiUVOMEk0",
        "title": "G지삐♥ 섹시댄스, bj댄스"
      },
      {
        "source": "youtube",
        "vid": "dd7Yd5Ft6eI",
        "title": "韩国女主播热舞分享——虽然是性感御姐，但也可以跳很卡哇伊的舞蹈"
      },
      {
        "source": "youtube",
        "vid": "XmHwvB6d0Sk",
        "title": "BJ고라니율 (golaniyule0) - Marionette - Korea BJ dance - Twitch 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "TAcAyLEBvis",
        "title": "韩国女主播 热舞录制 Korean Dance Clip Afreecatv KBJ soyether"
      },
      {
        "source": "youtube",
        "vid": "8dkKkgMjz6U",
        "title": "BJ汉娜 Come See Me - Korea BJ dance afreecatv 韩国女主播 热舞录制"
      },
      {
        "source": "youtube",
        "vid": "BSbZtT_wuNE",
        "title": "韩国女主播热舞 KBJ dance KoreanBJ 抖奶热舞"
      },
      {
        "source": "youtube",
        "vid": "wTMfRoR5v3A",
        "title": "韩国女主播 热舞录制 Korean Dance Clip Afreecatv KBJ soyether"
      },
      {
        "source": "youtube",
        "vid": "2q6qxRj9vso",
        "title": "韩国主播 雷颖热舞  KBJ  DANCE AFREECATV SOOPTV"
      },
      {
        "source": "youtube",
        "vid": "KLDRMMrFyCQ",
        "title": "韩国女主播热舞 KBJ dance KoreanBJ 抖奶热舞"
      },
      {
        "source": "youtube",
        "vid": "dHVTkcr7ooo",
        "title": "BJ예나 (yevlyns) - 2 Phút Hơn - Korea BJ dance afreecatv 韩国女主播 热舞录制"
      },
      {
        "source": "youtube",
        "vid": "XYzhKVzml8s",
        "title": "BJ고라니율 (golaniyule0) - Ma Baby - Korea BJ dance - Twitch 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "PhdM_cyWxqg",
        "title": "BJ고라니율 (golaniyule0) - Breathe - Korea BJ dance - Twitch 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "Wa_oDwM_gUQ",
        "title": "韩国 主播 kbj dance 热舞  黑珍（bj 햄찡Ham jing )"
      },
      {
        "source": "youtube",
        "vid": "-IGub2O4MKs",
        "title": "BJ박민정 (95rhdwn) - KBJ dance afreecatv - 韩国女主播 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "E39iJfmC2jY",
        "title": "BJ汉娜 - Saxophone Magic - KBJ dance afreecatv 韩国女主播 热舞录制"
      },
      {
        "source": "youtube",
        "vid": "hFOIM1G-lWc",
        "title": "haumpah  2026 06 25  sexy dance-12 end"
      },
      {
        "source": "youtube",
        "vid": "d_OCK_TJ2gQ",
        "title": "Korean BJ Sexy Dance #22"
      },
      {
        "source": "youtube",
        "vid": "pZna7V_Mc5A",
        "title": "Korean bj dance twerking"
      },
      {
        "source": "youtube",
        "vid": "Vw8lFy3huO0",
        "title": "【4k】korean bj  sexy dance  zkzk9885"
      },
      {
        "source": "youtube",
        "vid": "5ionan-3hpE",
        "title": "Korean Bj 천소린 VOD Cut 2021.10.06 Twerk Dance"
      },
      {
        "source": "youtube",
        "vid": "zvSzMDW0EAs",
        "title": "Korean Bj 재희 VOD Cut 2021.10.09 Twerk Dance"
      },
      {
        "source": "youtube",
        "vid": "2dd8Gohd1F4",
        "title": "Watch Korea BJ 혜밍 HyeMing Dance And Twerk!!!"
      },
      {
        "source": "youtube",
        "vid": "UoMHbi_fp8Q",
        "title": "【热舞纯享】smmms2002 2026-03-01（想看更多可私） #sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "6J4NrKxfzms",
        "title": "아리샤 외모쳌 🐰 턱 브이 vs 손하트, 뭐가 더 설레? #바니걸 #여캠 #섹시댄스 #토끼"
      },
      {
        "source": "youtube",
        "vid": "hcqzA0GdC4o",
        "title": "Korean Bj Dance sexy dance || afreecaTv(2)"
      },
      {
        "source": "youtube",
        "vid": "DfReSSmlYk4",
        "title": "【Berry0314】빛베리 4K Sexy Dance\"Twice TT M/V\" 2022-03-10"
      },
      {
        "source": "youtube",
        "vid": "A3XzL74J-Pw",
        "title": "♥섹시댄스 직캠♥여성댄스"
      },
      {
        "source": "youtube",
        "vid": "jfjnUlr5lM8",
        "title": "[Korea Bj] Sexy Dance Afreeca TV Korea Bj Girl"
      },
      {
        "source": "youtube",
        "vid": "PfMSH2902SE",
        "title": "KBJ 김빵귤 (flower1023) sexy dance E:ku [4K Up_version]"
      },
      {
        "source": "youtube",
        "vid": "o3ZQJmhV4Kc",
        "title": "【Berry0314】dance sexy"
      },
      {
        "source": "youtube",
        "vid": "Xcf8sDKk_ls",
        "title": "BJ예리 (dpfl646) - RAIDER - Korea BJ dance - afreecatv 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "-tUcVqS5wUQ",
        "title": "【热舞】smmms2002 2025-10-30【完整合集可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "klSj5t5MDRI",
        "title": "Korean Bj Dance ll afreecaTv sexy dance so sexy"
      },
      {
        "source": "youtube",
        "vid": "ORCedGVZcZ8",
        "title": "Live sexy korean BJ dance part 2"
      },
      {
        "source": "youtube",
        "vid": "ihyHq4H8H5Y",
        "title": "[섹시댄스 교차편집#1] 경찰춤,🚔호루라기춤♥️ (고정댓 필독!) Just Blow 초히를 보는날은 늘행복해"
      },
      {
        "source": "youtube",
        "vid": "398wYfh_ASE",
        "title": "[Korea Bj] Sexy Dance Afreeca TV Korea Bj Girl"
      },
      {
        "source": "youtube",
        "vid": "9cx7hBxCjH0",
        "title": "【热舞】拉雅 smmms2002 2025-10-16【完整版可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "hf9cVp2Vu-s",
        "title": "【热舞】smmms2002 2026-01-20【完整合集可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "2adxWUU7SlA",
        "title": "【跳舞 直播】korea bj dance 韩国主播性感热舞"
      },
      {
        "source": "youtube",
        "vid": "nnRpihkOi4k",
        "title": "데님팬츠 온다~많이 사랑해주세요!! 현아 베베❤섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "Bqz3yISXTlw",
        "title": "Afreecatv BJ Dance Sexy beautiful"
      },
      {
        "source": "youtube",
        "vid": "RhARROWBc5U",
        "title": "Live sexy korean BJ dance part 1"
      },
      {
        "source": "youtube",
        "vid": "dMl1ohW1MWM",
        "title": "Sexy Dance | BJ SOA | Afreeca tv"
      },
      {
        "source": "youtube",
        "vid": "1sIKfmj4Dck",
        "title": "【热舞纯享】smmms2002 2026-03-17  #sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "DWX9HsqqrZo",
        "title": "Afreecatv VOD 7 Korean BJ Seoa 서아 @bjdyrksu Sexy Dance 2021"
      },
      {
        "source": "youtube",
        "vid": "n5d4D0EkviU",
        "title": "Korean BJ sexy dance | BJ화정Hwajeong花井(4)"
      },
      {
        "source": "youtube",
        "vid": "wXO3jwQYUsE",
        "title": "Ahega😛 & Tu Di Shi twerk → Dance cover by BJ김빵귤 flower1023"
      },
      {
        "source": "youtube",
        "vid": "0gMAxWAGfAk",
        "title": "【热舞】拉雅 smmms2002 2025-10-16【完整版可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "WkSE6BBKOl0",
        "title": "여캠에게 섹시댄스 별풍 리액션을 배워보았다ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
      },
      {
        "source": "youtube",
        "vid": "k5I4KZWcSFw",
        "title": "KBJ DANCE 韩国女主播  直播热舞 AfreecaTV SOOPTV KBJSVIP"
      },
      {
        "source": "youtube",
        "vid": "1PcNPP3YPLk",
        "title": "KBJ DANCE 韩国女主播  直播热舞 AfreecaTV SOOPTV KBJSVIP"
      },
      {
        "source": "youtube",
        "vid": "jJsuRDAEYps",
        "title": "Korea sexy bj girl live dance Vol.3"
      },
      {
        "source": "youtube",
        "vid": "f59uVsqiyrI",
        "title": "여캠 섹시댄스 리액션 #Shorts"
      },
      {
        "source": "youtube",
        "vid": "GnkDnHmDhsc",
        "title": "여캠과 섹시댄스 대결"
      },
      {
        "source": "youtube",
        "vid": "psP0FecsjjI",
        "title": "Watch AfreecaTV Korean BJ Hot Dance !!! 혜밍 dign1461 4K KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "gKYR9qLoJ6U",
        "title": "KOREAN BJ HOT DANCE"
      },
      {
        "source": "youtube",
        "vid": "rZbaFsz5fQI",
        "title": "HOT DANCE STREAMER / BJ gyong-i"
      },
      {
        "source": "youtube",
        "vid": "8l-OAPDLPrU",
        "title": "181014 Hot Dance | Satisfaction - Benny Benassi cover by PandaTV 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "Bzm8q0JqJuk",
        "title": "BJ YoonSummer {BJ윤여름、} ~ Slowjams sexy dance compilation"
      },
      {
        "source": "youtube",
        "vid": "TbFv7UiQaaA",
        "title": "(클락샐리나옴, 섹시댄스) 몸매천재와 얼굴천재가 고른 존예 걸크 여친룩 [이옷주세요 EP.03]"
      },
      {
        "source": "youtube",
        "vid": "zBTEqXTpHr4",
        "title": "섹시댄스.wmv"
      },
      {
        "source": "youtube",
        "vid": "iWECZA0ldwo",
        "title": "섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "Ku6XRMe0q0Y",
        "title": "Hot dance - BJ 고라니율 (golaniyule0)"
      },
      {
        "source": "youtube",
        "vid": "EU6DexRfLj8",
        "title": "golaniyule0 고라니율 sexy dance 2023 10 13"
      },
      {
        "source": "youtube",
        "vid": "Oji-EPsqhbc",
        "title": "Horror Sexy Dance Battle 오초희vs이도연, 같은 귀신 다른 느낌! 시트콩 로얄빌라 - 5회"
      },
      {
        "source": "youtube",
        "vid": "XIAeIZrRPWo",
        "title": "YoonHarang 윤하랑   Ilkay Sencan Do It sexy dance 3"
      },
      {
        "source": "youtube",
        "vid": "QNfo8bcqUIo",
        "title": "섹시댄스 추는 김봉준을 본 여BJ들의 반응ㅋㅋㅋ"
      },
      {
        "source": "youtube",
        "vid": "zJ8pa_0oKXE",
        "title": "New Max (뉴맥스) - Marionette (마리오네트) [FullHD] [Sexy Dance] - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "RXE9oq7dshs",
        "title": "겨울 섹시댄스 나혼자 [WINTER]"
      },
      {
        "source": "youtube",
        "vid": "MP_U7FhtWMY",
        "title": "춤추는곰돌【위글위글 섹시댄스♥♥】 - 보영&도아"
      },
      {
        "source": "youtube",
        "vid": "8zimKQcC9Xk",
        "title": "모르는여자한테 섹시댄스 추기 [몰래카메라]"
      },
      {
        "source": "youtube",
        "vid": "YdAN7OdUefo",
        "title": "[셀리live]섹시댄스 위아래&불타오르네"
      },
      {
        "source": "youtube",
        "vid": "chObwzZluXw",
        "title": "[Weekly Idol] 소녀시대 섹시댄스 배틀 써니vs유리vs서현!! l EP.213"
      },
      {
        "source": "youtube",
        "vid": "55Kgsn-wrPw",
        "title": "애기뺑디의 섹시댄스👄"
      },
      {
        "source": "youtube",
        "vid": "waq7Vp8rxrU",
        "title": "섹시댄스.."
      },
      {
        "source": "youtube",
        "vid": "SdL7aUm5T1U",
        "title": "Haumpa sexy dance 20260422"
      },
      {
        "source": "youtube",
        "vid": "d-jjgq-uzdg",
        "title": "Haumpa sexy dance 20260422"
      },
      {
        "source": "youtube",
        "vid": "2Cgbw12CkwE",
        "title": "섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "lZ08SzxABGM",
        "title": "Korean BJ sexy dance | BJ햄찡Haemjjing(gusdk2362)黑珍 (24)"
      },
      {
        "source": "youtube",
        "vid": "xr7wecN21UE",
        "title": "BJ새라 (dbsek28) - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "mxbtRQ1eDIQ",
        "title": "BJ새라 (dbsek28) - KBJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "0rLW18YdHzU",
        "title": "눕방 섹시댄스 ㅗㅜㅑ;; (*낚시 주의) [잉클립｜2월 3주차]"
      },
      {
        "source": "youtube",
        "vid": "xxZlmoKGUPs",
        "title": "[섹시댄스+눈 돌리기] 이경규(Lee Kyung Kyu)의 앙증맞은 춤사위 'Excuse Me'♪ 아는 형님(Knowing bros) 69회"
      },
      {
        "source": "youtube",
        "vid": "6lcGEtf3vu0",
        "title": "I Can See Your Voice 3 [선공개]제시vs배윤정, '쎈언니'들의 섹시댄스 대결?! 160804 EP.6"
      },
      {
        "source": "youtube",
        "vid": "VC5lDtduX9M",
        "title": "[Weekly Idol] 설현이의 확실히 다급한 ,, 섹시댄스 ,,  l EP.251"
      },
      {
        "source": "youtube",
        "vid": "1C7OpVX4dyE",
        "title": "귀여운 새옴 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "oxGaGYpPBSM",
        "title": "아이돌 연습생 섹시댄스 직관했습니다."
      },
      {
        "source": "youtube",
        "vid": "0BwikN8KOUw",
        "title": "BJ장추자♥ 섹시댄스로 코피퐝퐝! 유리&하은의 성인식댄스"
      },
      {
        "source": "youtube",
        "vid": "oXTpFLupll0",
        "title": "임현주 섹시댄스 도전! 일일 춤 선생님으로 소진이?! [팔로우미10] 10회"
      },
      {
        "source": "youtube",
        "vid": "d1JtIQmj50w",
        "title": "주간아이돌 - (Weeklyidol EP.104) Apink Sexy Dance Part 2"
      },
      {
        "source": "youtube",
        "vid": "FMMsW4sVr-Y",
        "title": "[세로캠] 레이샤 '혜리'의 '언프리티 랩스타3' - She's Coming 섹시댄스!! [oh Hot] - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "wUb83AYuyvU",
        "title": "BJ Haru (하루S2) sol3712 - 大摆锤 - Korea BJ dance - afreecatv soooplive 韩璐 直播热舞"
      },
      {
        "source": "youtube",
        "vid": "ilIBZ5RbQ_g",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202412223"
      },
      {
        "source": "youtube",
        "vid": "Je9b567RL0E",
        "title": "(우주최초)여자친구와 같이추는 섹시댄스 ㅗㅜㅑ..."
      },
      {
        "source": "youtube",
        "vid": "WJa_GPMY9xQ",
        "title": "170409 [3] 걸그룹 '레이샤' (고은,솜) 섹시댄스 퍼레이드!! - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "upJUe1XBjRk",
        "title": "[Eng]몰카 - 갑자기 섹시댄스?ㅋㅋㅋ 카페 초토화시킨 댄서여친 등판ㅋㅋㅋㅋㅋㅋㅋㅋ"
      },
      {
        "source": "youtube",
        "vid": "ouBnyzjXL28",
        "title": "BJ Levin {BJ레빈} ~ JYP Kiss + Uhm Junghwa Invitation sexy dance"
      },
      {
        "source": "youtube",
        "vid": "9dXe69VLI_o",
        "title": "미주, 섹시댄스에 '스튜디오 초토화' | 싱데렐라"
      },
      {
        "source": "youtube",
        "vid": "OXgalt6VvnA",
        "title": "[Weekly Idol]소녀소녀한 러블리즈의 섹시댄스 종결자 미주! l EP.219"
      },
      {
        "source": "youtube",
        "vid": "Gd2fPlLrauk",
        "title": "bj도아 박지윤-성인식 섹시댄스 大공개"
      },
      {
        "source": "youtube",
        "vid": "OU_22HDgKT8",
        "title": "역겨워서 운영자도 분노한 철구+지혜 섹시댄스 [현아&장현승 트러블메이커]"
      },
      {
        "source": "youtube",
        "vid": "ytKZgMWlE1o",
        "title": "181230 인피니트 Forever 팬미팅 우현 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "6pT8FTpL43g",
        "title": "KBJToday - (zoozoo1119⁄混剪)｜모또 하야쿠  もっと早く｜韩国 kpop｜ FlexTV｜性感热舞  -  BJ Dance ¦ Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "HD6XAenAJ_E",
        "title": "Korean BJ Sexy Dance EP 01"
      },
      {
        "source": "youtube",
        "vid": "pRwHIZjIYrs",
        "title": "Korean BJ Sexy Dance"
      },
      {
        "source": "youtube",
        "vid": "ASxTvekcwKM",
        "title": "KBJ RURU SEXY DANCE 020223"
      },
      {
        "source": "youtube",
        "vid": "FBWr6o0IiCw",
        "title": "Sexy Chinese BJ dance 22"
      },
      {
        "source": "youtube",
        "vid": "kBJP94BvYeU",
        "title": "BJ Sexy Dance Collection #9"
      },
      {
        "source": "youtube",
        "vid": "g-BnAJj6R4Y",
        "title": "Korean BJ sexy dance | BJ Luina 류이나 (27)"
      },
      {
        "source": "youtube",
        "vid": "HOEID00OWrA",
        "title": "Korean BJ Dance Sexy Performance 🔥  260423"
      },
      {
        "source": "youtube",
        "vid": "Qc0cAEPVv1M",
        "title": "Korean BJ sexy dance | BJ잎슬lipseul(13)"
      },
      {
        "source": "youtube",
        "vid": "DJVk67PPJJs",
        "title": "afreecatv bj sexy dance ---- 4"
      },
      {
        "source": "youtube",
        "vid": "rfUBDDCzsLA",
        "title": "BJ ssonim sexy dance afreecatv"
      },
      {
        "source": "youtube",
        "vid": "8ENShFGhbCw",
        "title": "Korean Bj Dance ll afreecaTv sexy dence(2)"
      },
      {
        "source": "youtube",
        "vid": "F273pgzo5-g",
        "title": "sexy dance Korean Bj Dance ll afreecaTv so sexy(4)"
      },
      {
        "source": "youtube",
        "vid": "tP0FKPDGZmE",
        "title": "Dance bj sexy dance || afreecaTv(5)"
      },
      {
        "source": "youtube",
        "vid": "LI4plWMeqjA",
        "title": "sexy dance Korean Bj Dance ll afreecaTv(4)"
      },
      {
        "source": "youtube",
        "vid": "H7XshfqBM4g",
        "title": "Coub-X KOREAN BJ Sexy dance from Paris to Berlin"
      },
      {
        "source": "youtube",
        "vid": "zsPuZqXB3BU",
        "title": "Korean BJ Sexy Dance #84"
      },
      {
        "source": "youtube",
        "vid": "K1OdbY8_TDU",
        "title": "PandaTV isme丶xiaomi  sexy dance"
      },
      {
        "source": "youtube",
        "vid": "QowHCdZZAhQ",
        "title": "PandaTV isme丶xiaomi sexy dance"
      },
      {
        "source": "youtube",
        "vid": "rMathnYo_4o",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "CzyIqTtB0is",
        "title": "PandaTV:347198 璐璐Lovely(贵州黔西南) \"Sexy dance\" 20170219   1"
      },
      {
        "source": "youtube",
        "vid": "rXWpBAGkQuo",
        "title": "Korean BJ dance 韩国女主播 한국 앵커  韓国 の 女子 アナ Hôtesse coréenne 抖奶 热舞"
      },
      {
        "source": "youtube",
        "vid": "KvMRpgJPmqk",
        "title": "Love U KBJ새라 (dbsek28)  - Korea BJ dance - afreecatv 女主播 赛拉 性感热舞 韩国直播"
      },
      {
        "source": "youtube",
        "vid": "eyJjLUrx6YU",
        "title": "BJ그릴래영 (eunyoung1238) - Korea BJ dance - afreecatv  性感热舞"
      },
      {
        "source": "youtube",
        "vid": "gUxmw8sY7QU",
        "title": "BJ햄찡 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "HRMNEfbU28A",
        "title": "아프리카 방송 BJ 안젤라 댄스 섹시 토끼 아프리카 방송 BJ 안젤라 댄스"
      },
      {
        "source": "youtube",
        "vid": "cDs1FUDpHN0",
        "title": "섹시한 BJ 섹시댄스 몸매 굿 댄스 굿"
      },
      {
        "source": "youtube",
        "vid": "c4wwufqwxxA",
        "title": "bj 하나 섹시댄스"
      },
      {
        "source": "youtube",
        "vid": "JTHBkdIy8KE",
        "title": "BJ햄찡 수갑 [트월킹] 리액션 댄스 레전드"
      },
      {
        "source": "youtube",
        "vid": "GTSBrO5wF_c",
        "title": "Bj  화정  sexy dance"
      },
      {
        "source": "youtube",
        "vid": "1TEYVLdLeJk",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏(2017)"
      },
      {
        "source": "youtube",
        "vid": "9aFtMFUyCZ8",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏(2017)"
      },
      {
        "source": "youtube",
        "vid": "yIa-8PaWTW0",
        "title": "KBJ Winter dance 韩国主播热舞 冬天 抖奶"
      },
      {
        "source": "youtube",
        "vid": "sv4PZvGa2Ck",
        "title": "BJ맑음(poopoo01) - 난예술이야(I'm ill) - Korea BJ dance afreecatv 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "ItvWNzcFSrE",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏 抖音"
      },
      {
        "source": "youtube",
        "vid": "ukpzep1bM6g",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏 抖音"
      },
      {
        "source": "youtube",
        "vid": "wSTiUyN_84c",
        "title": "小雅巢青年多人【美女热舞】BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "4DRLOTDrc1I",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏 抖音"
      },
      {
        "source": "youtube",
        "vid": "dZ6mlmbzz5s",
        "title": "🍑 200414 BJ坏空空 晴小兔呢 虎牙主播热舞 - Phut Hon Zero Two Dance"
      },
      {
        "source": "youtube",
        "vid": "wMYCEIJ71OM",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏(2017-02-01 Mr. Chu)"
      },
      {
        "source": "youtube",
        "vid": "o1Wr5PUPLYI",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 (2018)"
      },
      {
        "source": "youtube",
        "vid": "Le-m22PHPJc",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏(2017-02-28 Samsara)"
      },
      {
        "source": "youtube",
        "vid": "D-oJfV0qgQw",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 (2018)"
      },
      {
        "source": "youtube",
        "vid": "1C6ZhR2SPbk",
        "title": "BJ 쏘님 - BJ SSONIM 尹素婉性感热舞코카인 댄스 4K 竖屏(2022)"
      },
      {
        "source": "youtube",
        "vid": "eSgrVRdIUBM",
        "title": "BJ새라 #Korea #dance #热舞 #牛仔裤"
      },
      {
        "source": "youtube",
        "vid": "VgHuiND93Zw",
        "title": "火遍抖音“醉倾城”Dj 热舞完整版加精选\"Zui qing cheng\" Dance Collections"
      },
      {
        "source": "youtube",
        "vid": "9sNriXUrly4",
        "title": "korean bj - korean sexy dance ep 9"
      },
      {
        "source": "youtube",
        "vid": "uUQ9eeKZ0TQ",
        "title": "Korean BJ Sexy Dance | BJ 하루S2 #korean #beautifulgirl #sexydance #shortvideo #shorts"
      },
      {
        "source": "youtube",
        "vid": "YxslpKzHezI",
        "title": "【热舞】smmms2002 2025-10-30【完整合集可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "6l57qmJfaag",
        "title": "Korean Girl Hot dance ¦ BJ 그릴래영 #eunyoung1238 #eunyoung"
      },
      {
        "source": "youtube",
        "vid": "M-IpNM1FFWg",
        "title": "AfreecaTV Sexy Dance - Top Sexy Dance Poison AfreecaTV Video - Part 14 (18+)"
      },
      {
        "source": "youtube",
        "vid": "w_ZN577K3Pc",
        "title": "New Max (뉴맥스) - Get Sexy [FullHD] [Sexy Dance] - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "ssOyDDZMPOs",
        "title": "The temperamental lady in black one-piece corset! Sexy Chinese BJ dance 9"
      },
      {
        "source": "youtube",
        "vid": "1CFy2RtgQ9M",
        "title": "kbj | Korean BJ Dance 새라  dbesek28 | AfreecaTV | sexy bj dance 韩国女主播 dbesek28"
      },
      {
        "source": "youtube",
        "vid": "oX5Fpv3-NlI",
        "title": "kbj | Korean BJ Dance 새라  dbesek28 | AfreecaTV | sexy bj dance 韩国女主播 dbesek28"
      },
      {
        "source": "youtube",
        "vid": "mW69kccentU",
        "title": "BJ새라 (dbsek28) - BODY - Korea BJ dance afreecatv - 赛拉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "zhV0YEiEH-U",
        "title": "Hold Up -  BJ새라 (dbsek28) - Korea BJ dance - 赛拉  热舞 韩国女主播 直播录制"
      },
      {
        "source": "youtube",
        "vid": "515lSDdfUs0",
        "title": "Dance // BJ 徐宅宅 斗鱼 sexy dance remix // Sexy dance 306"
      },
      {
        "source": "youtube",
        "vid": "zjvJgduC87w",
        "title": "Korean BJ Dance | AfreecaTV 热舞 hanny27 | 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "W1bkZFeSNbI",
        "title": "[AfreecaTV VR] 여성댄스팀 뉴맥스의 섹시안무 ~! #360°"
      },
      {
        "source": "youtube",
        "vid": "HvJrNas1wOo",
        "title": "Korean BJ Sexy Dance - Ankha Zone | BJ 혜밍 (dign1461)"
      },
      {
        "source": "youtube",
        "vid": "jKlg6fEtLsE",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202412101"
      },
      {
        "source": "youtube",
        "vid": "wgfRlUtnBzA",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202411152"
      },
      {
        "source": "youtube",
        "vid": "Qj_AsSmtyfg",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202503021"
      },
      {
        "source": "youtube",
        "vid": "ugGjRk4rvnU",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202502225"
      },
      {
        "source": "youtube",
        "vid": "bYUyPUKSFQo",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202503012"
      },
      {
        "source": "youtube",
        "vid": "nmwNl3GIjbQ",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202502122"
      },
      {
        "source": "youtube",
        "vid": "yQYDE8oh0fI",
        "title": "BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 202501281"
      },
      {
        "source": "youtube",
        "vid": "wQQEAnZK0sw",
        "title": "Afreeca TV Gorgeous Korean Girls Twerk dance Part 2"
      },
      {
        "source": "youtube",
        "vid": "2WR3TkWpm1o",
        "title": "Sexy dance 超性感女神  社会摇 长腿姐姐黑色皮裤背面竖拍 Black Leggings"
      },
      {
        "source": "youtube",
        "vid": "qmwnZo2lvsI",
        "title": "BJ Babbyang kokain BJ Korean Sexy Dance gmlwl0202"
      },
      {
        "source": "youtube",
        "vid": "YVTnskzkpss",
        "title": "kbj korean bj hot sexy girls kpop dance #구독 #🌟 #좋아요 #❤️ #👍#korean #bj #kbj #korea #kpop #dance"
      },
      {
        "source": "youtube",
        "vid": "k8kfyUz3pW0",
        "title": "afreecaTv Korean Bj Dance ll Sexy dance new update(1)"
      },
      {
        "source": "youtube",
        "vid": "T0nmYz9cHZo",
        "title": "sexy dance Korean Bj Dance ll afreecaTv(3)"
      },
      {
        "source": "youtube",
        "vid": "hTbktJBhZjo",
        "title": "Korean Bj Dance sexy dance || afreecaTv(4)"
      },
      {
        "source": "youtube",
        "vid": "KuLK7RWk_EI",
        "title": "sexy dance Korean Bj Dance ll afreecaTv so sexy(2)"
      },
      {
        "source": "youtube",
        "vid": "uVAarlPJBSw",
        "title": "Korean Bj Dance sexy dance || afreecaTv(1)"
      },
      {
        "source": "youtube",
        "vid": "7DgcgJMsBmg",
        "title": "sexy dance Korean Bj Dance ll afreecaTv(2)"
      },
      {
        "source": "youtube",
        "vid": "FOP0kxipsi0",
        "title": "Korean Bj Dance ll afreecaTv sexy dance gerl(1)"
      },
      {
        "source": "youtube",
        "vid": "W_Ag-CH_OpQ",
        "title": "Korean Bj Dance ll afreecaTv sexy dence(3)"
      },
      {
        "source": "youtube",
        "vid": "AwgvRkqk760",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
      },
      {
        "source": "youtube",
        "vid": "btn76JXslt8",
        "title": "[홀덤] 섹시댄스로 칩을 얻는 대회...? [유튜버 홀덤 대회 마지막화]"
      },
      {
        "source": "youtube",
        "vid": "dXfpgk2Ynxg",
        "title": "Korean Bj 천소린 Twerk Dance VOD Cut 2021.10.19 Live Stream"
      },
      {
        "source": "youtube",
        "vid": "Re2C7VsUYDg",
        "title": "Korean BJ - Sexy Tight Dress and Miniskirt"
      },
      {
        "source": "youtube",
        "vid": "_PUfLyAeCoE",
        "title": "korean BJ dancing very sexy"
      },
      {
        "source": "youtube",
        "vid": "HDRDmDZPNK8",
        "title": "BJ 하루S2 (Haru S2) -  Twerk Shake Drop Repeat"
      },
      {
        "source": "youtube",
        "vid": "lu7sFGD2nA4",
        "title": "韩国bj热舞 #韩璐 #sol3712"
      },
      {
        "source": "youtube",
        "vid": "x5YHgcLPK4E",
        "title": "韩国bj热舞 智贤  #wk3220"
      },
      {
        "source": "youtube",
        "vid": "HOsjViPkZag",
        "title": "韩国女主播性感热舞Korean BJ 10"
      },
      {
        "source": "youtube",
        "vid": "TzffrPloXzk",
        "title": "韩国bj热舞 智贤 지현잉 wk3220"
      },
      {
        "source": "youtube",
        "vid": "FvxRyjDqmU0",
        "title": "afreecatv BJ韩国性感美女主播热舞020801"
      },
      {
        "source": "youtube",
        "vid": "JFYH7dBFaR4",
        "title": "Korean Bj 韩国BJ主播抖奶热舞 kiss2514 20240422"
      },
      {
        "source": "youtube",
        "vid": "acfDg-4ASJo",
        "title": "Korean BJ youhj323 韩国性感女主播大尺度热舞 09"
      },
      {
        "source": "youtube",
        "vid": "t3QEmW7QRKI",
        "title": "afreecatv BJ韩国性感美女主播热舞020703"
      },
      {
        "source": "youtube",
        "vid": "Yu4k3nVUmfc",
        "title": "Korean Bj xiaoeun 韩国BJ主播抖奶热舞5"
      },
      {
        "source": "youtube",
        "vid": "rGUFOX6qsR8",
        "title": "Korean BJ 韩国性感女主播大尺度热舞 so2so2so 20240829"
      },
      {
        "source": "youtube",
        "vid": "Hq_6iCz-Ktg",
        "title": "韩国女主播 BJ 阿丽莎热舞20200920"
      },
      {
        "source": "youtube",
        "vid": "MecR5-xgNOg",
        "title": "韩国女主播性感热舞高清版"
      },
      {
        "source": "youtube",
        "vid": "W9gT41vaqNE",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "fXCQCpkXpmI",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "mpsmYSc41hc",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "MVSbIUtgen8",
        "title": "韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "zx82L05rsIw",
        "title": "韩国女主播热舞中"
      },
      {
        "source": "youtube",
        "vid": "kdHmNeATtI4",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "mR0tCe7ajxY",
        "title": "韩国女主播 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "WkdNhYQetrM",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "8HkXc3PNVo8",
        "title": "Bj热舞07"
      },
      {
        "source": "youtube",
        "vid": "mevGAnrj9Uc",
        "title": "Korean BJ 韩国性感女主播大尺度热舞 zoozoo1119 20240829"
      },
      {
        "source": "youtube",
        "vid": "kqgKD0L6PLE",
        "title": "Korean Bj 韩国BJ主播抖奶热舞 kiss2514 20240325"
      },
      {
        "source": "youtube",
        "vid": "3P2VKkmDDQI",
        "title": "Korean Bj 韩国BJ主播抖奶热舞 kiss2514 20240610"
      },
      {
        "source": "youtube",
        "vid": "PEYylFXFyW0",
        "title": "BJ Korean jeehyeoun motorbike Amazing Korean Twerk"
      },
      {
        "source": "youtube",
        "vid": "vgDfH19z1Ls",
        "title": "韩国主播塞拉朋友圈私发热舞21-09-01"
      },
      {
        "source": "youtube",
        "vid": "9l6LbV3_Z5Q",
        "title": "cuty sexy auddk_77 6【tiktok instagram】【かわいい 韓国 癒し korean】"
      },
      {
        "source": "youtube",
        "vid": "JfqzKDs_mms",
        "title": "韩国主播热舞"
      },
      {
        "source": "youtube",
        "vid": "p1uwGUV6XLQ",
        "title": "세상에서 제일 섹시한 티모(?)"
      },
      {
        "source": "youtube",
        "vid": "YQ7TXibVCCA",
        "title": "cuty sexy auddk_77 5【tiktok instagram】【かわいい 韓国 癒し korean】"
      },
      {
        "source": "youtube",
        "vid": "spksR_cJv1Y",
        "title": "韩国主播热舞"
      },
      {
        "source": "youtube",
        "vid": "WSZMAjd3xg8",
        "title": "韩国主播 芭比 抖奶热舞  看置顶评论"
      },
      {
        "source": "youtube",
        "vid": "2zygp53BuzM",
        "title": "韩国女主播热舞分享——喜欢这样的兔女郎吗"
      },
      {
        "source": "youtube",
        "vid": "D1aqazr8FYY",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "07QumL0uqk8",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "CKrH1dqeIWU",
        "title": "BJ YoonSummer {BJ윤여름、} ~ Myo Boom Shake twerk"
      },
      {
        "source": "youtube",
        "vid": "lIRe6LXXJAM",
        "title": "BJ Ahrum {아름e} ~ Ciara Level Up + David Guetta Hey Mama twerk"
      },
      {
        "source": "youtube",
        "vid": "Z6gey2uPRfQ",
        "title": "BJ Ahrum {아름e} ~ Ciara Level Up Twerk"
      },
      {
        "source": "youtube",
        "vid": "1_lJuBzxQuw",
        "title": "BJ Ahrum {아름e} ~ Ciara Level Up Twerk 2"
      },
      {
        "source": "youtube",
        "vid": "_ncIIhmcamw",
        "title": "BJ Rang {BJ랑} ~ Prince Party Favor Twerk3"
      },
      {
        "source": "youtube",
        "vid": "z_EWfhudGFE",
        "title": "그녀는 너무 섹시해요 💓 한갱 (woohankyung)"
      },
      {
        "source": "youtube",
        "vid": "MGN-EZILo0Q",
        "title": "Afreecatv | Live Streaming Sexy Korean BJ Seoa 서아 @bjdyrksu 徐雅 aka BJ Dodo"
      },
      {
        "source": "youtube",
        "vid": "ZDu_bMO3bEY",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "Vbu_4XlNxss",
        "title": "韩国女主播kbj热舞"
      },
      {
        "source": "youtube",
        "vid": "rf3udJia7rU",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "F2_PNUCkk6M",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "JpsJKXDpg3I",
        "title": "韩国女主播性感热舞高清版"
      },
      {
        "source": "youtube",
        "vid": "AH943O2-WDs",
        "title": "韩国女主播~徐雅~seoa~热舞"
      },
      {
        "source": "youtube",
        "vid": "nL25gkmzomg",
        "title": "韩国超胸 BJ女主播特工 热舞抖奶精华 2021 08 19"
      },
      {
        "source": "youtube",
        "vid": "QouJHRsFxoY",
        "title": "韩国超胸BJ女主播智媛jeehyeoun G지삐♥热舞抖奶精华2021 03 16"
      },
      {
        "source": "youtube",
        "vid": "hDJ4L95UhWI",
        "title": "韩国BJ李智佳性感热舞，你心动了吗？跳着跳着就脱了..."
      },
      {
        "source": "youtube",
        "vid": "2b1lgBUiNrM",
        "title": "afreecatv BJ韩国性感美女主播热舞0207"
      },
      {
        "source": "youtube",
        "vid": "imFtqPuRNIs",
        "title": "Afreecatv Korean BJ 김리 Twerk | B.B.B 🍑 & 몸(Body)"
      },
      {
        "source": "youtube",
        "vid": "QoLTQk5viWQ",
        "title": "[BJ햄찡] (18금) 덜덜덜 댄스 리액션 셔츠 의상"
      },
      {
        "source": "youtube",
        "vid": "KqO4T-AEVcE",
        "title": "Korean BJ【p_tilda】KBJ Dance - Cosplay Dance 😍"
      },
      {
        "source": "youtube",
        "vid": "aR2AVmO0-yY",
        "title": "Korean Bj 하루S2 VOD Cut 2021.10.07 Boa Hancock(OnePiece) Cosplay Dance"
      },
      {
        "source": "youtube",
        "vid": "60_kdoA_d2Y",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "dXvwPzrmLbk",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "1MNOL_Vt8h4",
        "title": "Bj热舞09"
      },
      {
        "source": "youtube",
        "vid": "VFph4L8hgtg",
        "title": "王一博 程潇《热舞对决》- 这是要燃爆现场的节奏啊！《快乐中国毕业歌会》 Happy China Graduation Concert【歌手官方音乐频道】"
      },
      {
        "source": "youtube",
        "vid": "oYTXI0EHdYA",
        "title": "【炙热的我们 We Are Blazing】【舞台】满屏长腿→SNH48女王范翻唱《你好毒》热舞撩人"
      },
      {
        "source": "youtube",
        "vid": "1Wz0Rdu5ZKo",
        "title": "【舞艺吧 大河豚】手机版 Yeah Explicit Version 热舞 #savage# 1080p"
      },
      {
        "source": "youtube",
        "vid": "F1x_MatdQrU",
        "title": "莎莎热舞"
      },
      {
        "source": "youtube",
        "vid": "6ARhMTiyN_8",
        "title": "热舞ShenTian NO1 HB4K 011 thg"
      },
      {
        "source": "youtube",
        "vid": "LPZ-j2OglwU",
        "title": "#BJ黑珍 #热舞 #gusdk2362 #KR #摇臀"
      },
      {
        "source": "youtube",
        "vid": "tn8rpgMlapk",
        "title": "#bj黑珍 #大摆锤 #afreecatv #phuthon #热舞"
      },
      {
        "source": "youtube",
        "vid": "OKxoozc4dHE",
        "title": "纯欲系韩国BJ 黑珍 19禁热舞 看制顶评论"
      },
      {
        "source": "youtube",
        "vid": "9dvnJ9sscp4",
        "title": "Thiên Thần【叉烧TV】BJ赵世熙热舞"
      },
      {
        "source": "youtube",
        "vid": "XyERk2sPF_A",
        "title": "阿丽莎 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "eB2n2geV3-0",
        "title": "韩国BJwinter 冬天 热舞"
      },
      {
        "source": "youtube",
        "vid": "9PJs_lIJ6TM",
        "title": "斗鱼miyoki米优，热舞，动感光波 new"
      },
      {
        "source": "youtube",
        "vid": "Tnsy8LVfSFc",
        "title": "热舞派原创小微三期完整版 1080p"
      },
      {
        "source": "youtube",
        "vid": "qLhgX5QTQGw",
        "title": "TG：@yiwudao 最新 黑girl舞姿 Rockman 维拉 TOP 热舞派 舞魅馆 美臀社 随意吧 优尚舞姿 TK舞社 炫舞世家 舞天团 舞艺吧 舞出精彩"
      },
      {
        "source": "youtube",
        "vid": "bdFoSUtGXZ8",
        "title": "TG：@yiwudao 最新 黑girl舞姿 Rockman 维拉 TOP 热舞派 舞魅馆 美臀社 随意吧 优尚舞姿 TK舞社 炫舞世家 舞天团 舞艺吧 舞出精彩"
      },
      {
        "source": "youtube",
        "vid": "0ifn8i4xUvU",
        "title": "TG：@yiwudao 最新 黑girl舞姿 Rockman 维拉 TOP 热舞派 舞魅馆 美臀社 随意吧 优尚舞姿 TK舞社 炫舞世家 舞天团 舞艺吧 舞出精彩"
      },
      {
        "source": "youtube",
        "vid": "h4qUUQQKBQw",
        "title": "宋妍霏VS火箭少女小分队李紫婷/徐梦洁/张紫宁热舞唱跳！全程太过瘾！【浙江卫视苏宁1031超级秀】 20201031 [浙江卫视官方HD]"
      },
      {
        "source": "youtube",
        "vid": "kpGwViByGF4",
        "title": "车老板 4K60P 斗鱼 虎牙 网易 女主播 BJ 热舞 骚舞 美女 身材 美腿 福利 抖音 快手 B站 付费 流出 土豪 定制 合集"
      },
      {
        "source": "youtube",
        "vid": "O4B3TbAEiZ8",
        "title": "金金 热舞"
      },
      {
        "source": "youtube",
        "vid": "XaDjNrbp1xg",
        "title": "金钟铉张艺兴solo碰撞 AOA性感热舞回归   Oh My思密达#234"
      },
      {
        "source": "youtube",
        "vid": "e-vFz93k4jg",
        "title": "热舞MengQi HB 005A HD"
      },
      {
        "source": "youtube",
        "vid": "NcyhCUryQ18",
        "title": "MengQi 热舞，"
      },
      {
        "source": "youtube",
        "vid": "s9Jw_vGZleE",
        "title": "bj摩托车热舞"
      },
      {
        "source": "youtube",
        "vid": "OD3FpwdwOTM",
        "title": "恩玉baby 牛逼了！热舞"
      },
      {
        "source": "youtube",
        "vid": "Q-0H2NqTzTU",
        "title": "小雨吖 热舞"
      },
      {
        "source": "youtube",
        "vid": "zjJG-1ddoJU",
        "title": "热舞女团laysha#慧丽"
      },
      {
        "source": "youtube",
        "vid": "Z4uuxOzn7WI",
        "title": "JiaXue热舞，"
      },
      {
        "source": "youtube",
        "vid": "yoZMbOCbNsk",
        "title": "【抢先看】檀健次孟佳贴身热舞嗨玩舞台 《眉飞色舞》复古迪斯科舞台魅力十足 #天赐的声音3 EP4 花絮 20220408"
      },
      {
        "source": "youtube",
        "vid": "RKoq3mxzlcs",
        "title": "[HD] ChinaJoy 2016 韩国女团BAMBINO热舞2"
      },
      {
        "source": "youtube",
        "vid": "MpwSz32I34M",
        "title": "小韩妮 热舞 2"
      },
      {
        "source": "youtube",
        "vid": "EQ_PFkdzj_c",
        "title": "妮妮宝 热舞"
      },
      {
        "source": "youtube",
        "vid": "a5OWHVB6i5o",
        "title": "花椒 宁依纯 bigo 垚yáo曦 红色裙子 大长腿 性感热舞 有亮点"
      },
      {
        "source": "youtube",
        "vid": "BV2AmD03mg0",
        "title": "花椒 宁依纯 bigo 垚yáo曦 慢摇 黑色半透明裙子 大长腿 性感热舞"
      },
      {
        "source": "youtube",
        "vid": "9ERUMrOV6P8",
        "title": "热舞"
      },
      {
        "source": "youtube",
        "vid": "oEDzsfMc-VU",
        "title": "【纯享版】“无华”组合上分！张靓颖刘宇宁爆改古风神曲《九万字》 搂腰“热舞”打破传统抒情模式！舞台张力拉满！ #天赐的声音6 EP4 20250509"
      },
      {
        "source": "youtube",
        "vid": "D4y8nfrS-9Q",
        "title": "BIGO LIVE NUMBER 1 NO. 1 太美啦！热舞"
      },
      {
        "source": "youtube",
        "vid": "uWxIkHC8aBA",
        "title": "好甜云朵 牛逼了！热舞"
      },
      {
        "source": "youtube",
        "vid": "Cd2JNwihjUE",
        "title": "《你好，星期六》20220806期 完整版：王心凌张栋梁惊喜同框！虞书欣王鹤棣热舞甜度爆表！Hello,Saturday丨MangoTV"
      },
      {
        "source": "youtube",
        "vid": "6Si0ozj9Bxs",
        "title": "花椒 宁依纯 bigo 垚yáo曦 性感热舞 疯狂抖动"
      },
      {
        "source": "youtube",
        "vid": "WNkHeUJx4gI",
        "title": "郑恺热舞《Queencard》 (G)I-DLE 宋雨琦评价：我教的！满意！ #奔跑吧11"
      },
      {
        "source": "youtube",
        "vid": "45S5dev0Xqc",
        "title": "afreeca TV 微密圈 onlyfans 热舞"
      },
      {
        "source": "youtube",
        "vid": "T13aIPfEKDQ",
        "title": "afreeca TV 美女热舞电音摇"
      },
      {
        "source": "youtube",
        "vid": "Kc9_bCdBraI",
        "title": "BJ YoonSummer {BJ윤여름、} ~ bomb a drop + BOOM twerking"
      },
      {
        "source": "youtube",
        "vid": "USkZU8nFPpY",
        "title": "afreeca tv 美女主播热舞，绝对是真材实料"
      },
      {
        "source": "youtube",
        "vid": "MRYjMkEbbvQ",
        "title": "BJ 로키로키 트월킹 리액션"
      },
      {
        "source": "youtube",
        "vid": "5fjsFboF-78",
        "title": "BJ Ahrum {아름e} ~ Ciara Level Up Twerk 5"
      },
      {
        "source": "youtube",
        "vid": "KTA9ElQnTGE",
        "title": "서안   DJ Turn It Up 💯 ✨ Korean BJ Twerking ✨"
      },
      {
        "source": "youtube",
        "vid": "X8iTL1xOovc",
        "title": "BJ Jippi {G지삐♥}  제로투 댄스  - Pháo 2 Phút Hơn dance"
      },
      {
        "source": "youtube",
        "vid": "3LoIzZNjcek",
        "title": "아스터(ASTER), Calfskin - Banana l 애순이 댄스커버(DANCE COVER)"
      },
      {
        "source": "youtube",
        "vid": "QUBLYSYt3Bo",
        "title": "아리샤 코카인 댄스  bj Arisha Initio, JERIDE Kokain 2021 dance"
      },
      {
        "source": "youtube",
        "vid": "oqqI6oujcaE",
        "title": "아리샤 코카인 댄스  bj Arisha Initio, JERIDE Kokain 2021 dance"
      },
      {
        "source": "youtube",
        "vid": "S8Xwnd8WoGc",
        "title": "Part 45 : 아름다운 한국 BJ 댄스 #shorts #korea #dance #fypシ"
      },
      {
        "source": "youtube",
        "vid": "eiyCNoGwprc",
        "title": "아리샤 오토바이댄스 摩托搖 Motorbike Shake dance"
      },
      {
        "source": "youtube",
        "vid": "smd2S-1NMmY",
        "title": "Arisha {아리샤} ~  코카인 댄스 Initio, JERIDE Kokain 2021 dance 2"
      },
      {
        "source": "youtube",
        "vid": "vnERT_VsQMw",
        "title": "EH은하 오토바이댄스 摩托搖 Motorbike Shake dance"
      },
      {
        "source": "youtube",
        "vid": "boaN5VE9_Ks",
        "title": "bj 댄스 다연 dance"
      },
      {
        "source": "youtube",
        "vid": "lvCygspAIq8",
        "title": "Bj 지삐 롤린 댄스 Rollin' Dance"
      },
      {
        "source": "youtube",
        "vid": "u06yhsCSI88",
        "title": "vlog 코스프레 bj 카타나 라이프 (요르포저) живу в Корее , занимаюсь косплеем ."
      },
      {
        "source": "youtube",
        "vid": "jbMUjoKxb40",
        "title": "afreeca dance 韩国性感舞蹈"
      },
      {
        "source": "youtube",
        "vid": "D1qMnPozZdI",
        "title": "Korean BJ Dance hanny27 로즈쨈 玫瑰酱 |  AfreecaTV 韩国女主播性感黑丝舞蹈 - 3"
      },
      {
        "source": "youtube",
        "vid": "KfblIIYBUn0",
        "title": "Korean BJ Dance |AfreecaTV hanny27 로즈쨈 玫瑰酱 大摆锤  |韩国主女播性感舞蹈|2024最新网红舞蹈#shorts"
      },
      {
        "source": "youtube",
        "vid": "o1k-Z43vD58",
        "title": "😱 아헤가오 댄스 | ahegao | bj dance | 윤개굴이 (yoon_froggy) | Rosenfeld - Do It For Me"
      },
      {
        "source": "youtube",
        "vid": "0fdCbVsHJeY",
        "title": "181119 Miniskirt - AOA | Dance cover by PandaTv 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "5bAruEFR_9E",
        "title": "BJ Dance Hot Stage 🔥 FanCam 260913"
      },
      {
        "source": "youtube",
        "vid": "7ZkBhWYZ7rM",
        "title": "Best BJ Dance - EDM Hot BJ Dance #19"
      },
      {
        "source": "youtube",
        "vid": "36hbm-N04r8",
        "title": "KBJ Dance Vibes 🔥 Black Halter Dress"
      },
      {
        "source": "youtube",
        "vid": "Ml-n-jy9Ndc",
        "title": "LE SSERAFIM (르세라핌) 2023 MAMA Dance Break Dress Rehearsal"
      },
      {
        "source": "youtube",
        "vid": "IWaBhVjjEhk",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "sb_MqgyMLhc",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "sJWbyYoOkG8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "dIMmxeNu2rw",
        "title": "New Korean bj dance video. #koreanbj #koreanbjdance #bjdance #bjnari"
      },
      {
        "source": "youtube",
        "vid": "Dav_AI44JHg",
        "title": "New Korean bj dance video. #koreanbj #bjdance #koreanbjdance #bjharu"
      },
      {
        "source": "youtube",
        "vid": "-GnsaqmDulY",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "ttP47NTDTac",
        "title": "New Korean bj dance video. #koreanbjdance #bjdance #koreanbj "
      },
      {
        "source": "youtube",
        "vid": "DQML6ZMDCRQ",
        "title": "New Korean bj dance video. #koreanbjdance #bjdance #koreanbj #bjkorean"
      },
      {
        "source": "youtube",
        "vid": "eUtGVHCKy9w",
        "title": "New Korean bj dance video. #koreanbjdance #bjdance #koreanbj"
      },
      {
        "source": "youtube",
        "vid": "BO5fYblRApQ",
        "title": "New korean bj dance video. #bjnari #bjdance #koreanbjdance #koreanbj"
      },
      {
        "source": "youtube",
        "vid": "a_yQ-S2RXmc",
        "title": "New Korean bj dance video. #koreanbj #bjdance #koreanbjdance "
      },
      {
        "source": "youtube",
        "vid": "RnwhQC-5vwM",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "iu95R9zHQKk",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "VMT0ZI0tHso",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "JkGBj1jeLZg",
        "title": "---Korean BJ dance #30 Six Bomb - Wait 10 Years, Baby - YouTube.mp4"
      },
      {
        "source": "youtube",
        "vid": "CqtLK9irt0M",
        "title": "KBJ BEST - cinnamoroll Dance"
      },
      {
        "source": "youtube",
        "vid": "Dq4tblq-uQg",
        "title": "KBJ BEST - jeehyeoun Dance "
      },
      {
        "source": "youtube",
        "vid": "g3dWUAI6CkE",
        "title": "KBJ BEST - golaniyule0 Dance"
      },
      {
        "source": "youtube",
        "vid": "4j_AVSWhDmY",
        "title": "【5】KBJ DANCE/오토바이/摩托搖"
      },
      {
        "source": "youtube",
        "vid": "DFcHDmWmTB8",
        "title": "KBJ Dance Performance – Muse62 #01 | Aalow Aalow"
      },
      {
        "source": "youtube",
        "vid": "93FqqsGXlkI",
        "title": "KBJ BEST - godsehee Dance "
      },
      {
        "source": "youtube",
        "vid": "pUJPXWhsrb8",
        "title": "KBJ dance"
      },
      {
        "source": "youtube",
        "vid": "s3bMhsjWxNk",
        "title": "Kbj Korean bj muse62 dance #kpop #korean #asia #japan #dance #asianbeauty #reels"
      },
      {
        "source": "youtube",
        "vid": "GesJVy9oiss",
        "title": "KBJ Dance Vibes 🔥 White Shirt & Black Skirt"
      },
      {
        "source": "youtube",
        "vid": "wl3KTBX5wQ0",
        "title": "KBJ | Terminal Dance"
      },
      {
        "source": "youtube",
        "vid": "pFUEB_cxaHI",
        "title": "KBJ Dance Vibes 🔥 Black Lace Outfit"
      },
      {
        "source": "youtube",
        "vid": "ok23VNiLG1E",
        "title": "KBJ dance -- yeosi1004"
      },
      {
        "source": "youtube",
        "vid": "mVwOSQAqZ6g",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "GTD4qbOkBR4",
        "title": "Kbj Dance #bjdance #flower1023"
      },
      {
        "source": "youtube",
        "vid": "uo-k4UAZ3hw",
        "title": "약속🎵🎼dance💃by💃 BJ 혜지 # kbj 💃Dance in a white OffShoulder"
      },
      {
        "source": "youtube",
        "vid": "ftReYL7YjvI",
        "title": "Korean BJ【golaniyule0】| KBJ Dance - Daisuki (Instrumental) Music 2023.08.08"
      },
      {
        "source": "youtube",
        "vid": "d1OZJRBrlcE",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "fSE9Qy21LdM",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "bRTgl0v64bo",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "As5D-9WP_kY",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "WUFL9TJHG-Q",
        "title": "Korean Bj Dance ll afreecaTv"
      },
      {
        "source": "youtube",
        "vid": "vbaxqhUktgw",
        "title": "BJ햄찡   Korean BJ dance   AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "eR6_rBRDzpY",
        "title": "new update Korean Bj Dance ll afreecaTv(2)"
      },
      {
        "source": "youtube",
        "vid": "axBxk2LA0NQ",
        "title": "Afreeca TV BJ:（@yunheehoho）｜Dance#12"
      },
      {
        "source": "youtube",
        "vid": "bIBQVoHci8M",
        "title": "new Korean style dance BJ dance || afreecaTv(2)"
      },
      {
        "source": "youtube",
        "vid": "5bhMBTlROLM",
        "title": "Afreeca TV BJ:（@jeehyeoun）｜Dance#13"
      },
      {
        "source": "youtube",
        "vid": "jDf0tDFEcZo",
        "title": "new Korean style dance BJ dance || afreecaTv(1)"
      },
      {
        "source": "youtube",
        "vid": "F27r-pcAMPQ",
        "title": "BJ햄찡 Korean BJ dance afreecaTV"
      },
      {
        "source": "youtube",
        "vid": "brQUPhppYAU",
        "title": "Afreeca TV korean BJ Dance 6"
      },
      {
        "source": "youtube",
        "vid": "9rl8H3BN0hQ",
        "title": "Korean BJ Dance (Motorcycle) - Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "96tVzy0DdK0",
        "title": "Korean Bj Dance ll afreecaTv live(2)"
      },
      {
        "source": "youtube",
        "vid": "IX5v0Y8HGsw",
        "title": "Korean BJ Dance (Motorcycle + 1) - Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "fwrjlOFF2lQ",
        "title": "stay dance Korean Bj Dance ll afreecaTv(4)"
      },
      {
        "source": "youtube",
        "vid": "nRIYYSoqlvo",
        "title": "Korean BJ Dance BJ dongeuran  | AfreecaTV PandaTV"
      },
      {
        "source": "youtube",
        "vid": "joGBPu2VUZE",
        "title": "181102 KPOP Dance cover by PandaTv 我们伟大的灵哥"
      },
      {
        "source": "youtube",
        "vid": "js-TIpUH208",
        "title": "🚨댄스 고수들만 모인 영상🚨 #보이그룹댄스 #pandaclass  | PandaClass , Panda TV | KBJ"
      },
      {
        "source": "youtube",
        "vid": "7xYqrrzXjQI",
        "title": "181120 MTBD - CL | Dance cover by PandaTv SMG慕林"
      },
      {
        "source": "youtube",
        "vid": "P1S6ptMAo1Y",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "Yyj7jdn_OB8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "mlmliA7rbu0",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "MP5tqCdddrE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "bwChxGn3I78",
        "title": "Kbj korean bj night dance #kpop #dance #korean #asia #japan #korea #asiantv "
      },
      {
        "source": "youtube",
        "vid": "F9jT11HSz7k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "oj7mdUEhB9Y",
        "title": "New Korean bj dance video. #koreanbj #bjdance #koreanbjdance"
      },
      {
        "source": "youtube",
        "vid": "fhcap_0r3A4",
        "title": "korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "7GFma3_EPz0",
        "title": "AfreecaTV dance"
      },
      {
        "source": "youtube",
        "vid": "vH6XB3CyM1g",
        "title": "AfreecaTV dance"
      },
      {
        "source": "youtube",
        "vid": "tt5cqGtNRcg",
        "title": "Korean Streamer ♥바니♥ (nayanaa) 🐰 \"Level Up\" Dance Cover | Highlight Moments"
      },
      {
        "source": "youtube",
        "vid": "IFbjlEl4hIA",
        "title": "BJ Han MinYoung {BJ한민영} ~ Kpop korean bj dance Compilation 19"
      },
      {
        "source": "youtube",
        "vid": "EfD5mFCZdEE",
        "title": "BJ Han MinYoung {BJ한민영} ~ Kpop korean bj dance Compilation 23"
      },
      {
        "source": "youtube",
        "vid": "VC4UaEyFz-0",
        "title": "BJ Han MinYoung {BJ한민영} ~ Kpop korean bj dance Compilation 14"
      },
      {
        "source": "youtube",
        "vid": "W1HmGwOXGMA",
        "title": "BJ Han MinYoung {BJ한민영} ~ Kpop korean bj dance Compilation 16"
      },
      {
        "source": "youtube",
        "vid": "mL1-5XSAA34",
        "title": "BJ Han MinYoung {BJ한민영} ~ Kpop korean bj dance Compilation 20"
      },
      {
        "source": "youtube",
        "vid": "Oy6UbUNHYt4",
        "title": "BJ 한국 무용 Korean Dance Compilation No 51"
      },
      {
        "source": "youtube",
        "vid": "9EF1vvFKGjo",
        "title": "4K 60fps compilation 지삐💕Jeehyeoun💕智媛 💕Korean BJ Dance【Exid 위아래 Up & Down】"
      },
      {
        "source": "youtube",
        "vid": "cVHjrwmP9yo",
        "title": "BJ 한국 무용 Korean Dance Compilation No 77"
      },
      {
        "source": "youtube",
        "vid": "QJf15JXF12Q",
        "title": "BJ LAYSHA Goeun {레이샤고은} ~ Kpop korean bj dance Compilation1"
      },
      {
        "source": "youtube",
        "vid": "W52X2FIVl1k",
        "title": "BJ Jippi {G지삐♥} ~ Kpop cover dance Compilation"
      },
      {
        "source": "youtube",
        "vid": "TSewWX6vWHM",
        "title": "BJ 한국 무용 Korean Dance Compilation No 66"
      },
      {
        "source": "youtube",
        "vid": "YEQ2UY8yJxY",
        "title": "BJ 한국 무용 Korean Dance Compilation No 55"
      },
      {
        "source": "youtube",
        "vid": "v6QHpZXteLg",
        "title": "BJ 한국 무용 Korean Dance Compilation No 73"
      },
      {
        "source": "youtube",
        "vid": "H2CVpxEriuc",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "TTHOc8tV9Uk",
        "title": "Popular Korean bj dance bj korea dance"
      },
      {
        "source": "youtube",
        "vid": "ovf6FyvyocQ",
        "title": "짱떡 rlagpwns06 Dancing  Live!  Korean BJ Dance   한국 댄서들  Korean Dancers"
      },
      {
        "source": "youtube",
        "vid": "hOmzovsvXsw",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "5SPJW-egiOQ",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "oV6xEPNlGhQ",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "RrUSJkoVw1E",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "ogXMusNc48k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "p7jWvTbFeEY",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "1Zd37Ool09g",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "fgDt1sf0oCA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "2M0MXJ2fB6s",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "k2YVI4JHG7M",
        "title": "BJ G지삐 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "IMwWwP1urLs",
        "title": "여캠 리액션 직관썰 #여캠 #댄스 #soop #스트리머 #디스켓"
      },
      {
        "source": "youtube",
        "vid": "tN8393IkuOA",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "KhZoQsgAd3g",
        "title": "오빠바이러스#여캠#댄스#리액션#오빠바이러드#플렉스티비#FLEX TV#다니"
      },
      {
        "source": "youtube",
        "vid": "Z6A2O7-7EKM",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "5Zi8_H8leUc",
        "title": "이하윤-바나나알러지#여캠#댄스#리액션#바나나알러지#플렉스티비#FLEX TV#이하윤"
      },
      {
        "source": "youtube",
        "vid": "zqU4rs8H3GY",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "xKKOCiKBnEw",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "eta6uqLTFzQ",
        "title": "코끼리🐘  #엘제이쇼 #kpop #여캠  #춤  #댄스 #shortvideo #엘제이쇼_Official"
      },
      {
        "source": "youtube",
        "vid": "ZdVDEbiES44",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "NAFSZzA9UAs",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "p4n-FF3gFaU",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "gDVCS5Be_0E",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "-mYhotHK8jw",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "KQ_ET4B7lyw",
        "title": "[RED SPARK] (레드스파크) TAEMIN 태민 - MOVE 무브 | РУССКИЕ ТАНЦУЮТ В КОРЕЕ | cover dance 홍대"
      },
      {
        "source": "youtube",
        "vid": "8_4voGjX99A",
        "title": "[KPOP IN PUBLIC ONE TAKE]TAEYANG - ‘슝! (feat. LISA of BLACKPINK)’FULL DANCE COVERㅣ@동성로ㅣPREMIUM DANCE"
      },
      {
        "source": "youtube",
        "vid": "9YaI6gYvhkQ",
        "title": "GFRIEND 'Rough' mirrored Dance Practice"
      },
      {
        "source": "youtube",
        "vid": "qV5Ou9R9Kpo",
        "title": "아프리카TV BJ 쏘님 댄스 ' A ' 2015 05 06"
      },
      {
        "source": "youtube",
        "vid": "I9u8dQawcZE",
        "title": "­  아프리카TV BJ 박가린 댄스 ‘매일밤' Every night 2015 05 05 4"
      },
      {
        "source": "youtube",
        "vid": "QoqQcop9FKQ",
        "title": "아프리카TV BJ 쏘님 댄스 '위글위글' WiggleWiggle 2015 05 09"
      },
      {
        "source": "youtube",
        "vid": "YhhiOZbiyGc",
        "title": "아프리카TV BJ 쏘님 댄스  어머님이 누구니  2015 06 18"
      },
      {
        "source": "youtube",
        "vid": "FCRnPqNOHzE",
        "title": "아프리카TV BJ 쏘님 댄스 ' A ' 2015 05 02"
      },
      {
        "source": "youtube",
        "vid": "GlWmWkebUu0",
        "title": "BJ이설의 춘리머리 PPAP 댄스~! [afreecaTV]"
      },
      {
        "source": "youtube",
        "vid": "YhKsrYCTD4A",
        "title": "BJ G지삐♥ korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "hCiOXGbEVRk",
        "title": "New Korean bj dance video. #koreandance #bjdance #koreanbjdance #koreanbj"
      },
      {
        "source": "youtube",
        "vid": "wMI3HcVMzJA",
        "title": "Korean bj hl6260 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia "
      },
      {
        "source": "youtube",
        "vid": "YOyRZW6WCsY",
        "title": "Korean bj haruzzxng dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia "
      },
      {
        "source": "youtube",
        "vid": "fLaK2RLYc_A",
        "title": "Korean BJ Dance - AI Video 241023"
      },
      {
        "source": "youtube",
        "vid": "lQsSr8uHAZQ",
        "title": "Korean bj dance韩国女主播VID 20240519 201027 978"
      },
      {
        "source": "youtube",
        "vid": "B-UmycElsoI",
        "title": "New Korean bj dance video. #koreandance #koreanbjdance #bjdance #koreanbj "
      },
      {
        "source": "youtube",
        "vid": "jtE0aAjVHdo",
        "title": "BJ 한국 무용 Korean Dance Compilation No. 13"
      },
      {
        "source": "youtube",
        "vid": "txcCndLfMxE",
        "title": "韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover dance/韩国女主播/Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "Vnheb7ywF-g",
        "title": "韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover dance/韩国女主播/Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "GYTgz2aCf-I",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "0JPL-zpRSPs",
        "title": "Korean bj dance韩国女主播VID 20240519 201557 315"
      },
      {
        "source": "youtube",
        "vid": "IiMSB24S43g",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "nJFIH5d9ugU",
        "title": "韓国BJ Dance/ korean bj dance | kbj | korean cover dance | korean girls | cover dance/韩国女主播/Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "Pc1e-_LKmIs",
        "title": "Korean BJ Dance purelove2 | AfreecaTV kbj | 韩国女主播 purelove2 dancing"
      },
      {
        "source": "youtube",
        "vid": "uSXUCTwHL4A",
        "title": "BJ eunyoung 그릴래영 | Korean BJ Dance eunyoung | AfreecaTV kbj ｜韩国女主播 eunyoung"
      },
      {
        "source": "youtube",
        "vid": "lP6xyY-k4V0",
        "title": "Korean bj dance 이채니 jkpkcr5 11"
      },
      {
        "source": "youtube",
        "vid": "fT4opVutlGc",
        "title": "😛😛😛BJ Dance | golaniyule0"
      },
      {
        "source": "youtube",
        "vid": "PtYSaiBkUZQ",
        "title": "golaniyule0 Neon-Lit Studio Moves | Livestream Dance #golaniyule0 #KoreanLivestream #DanceHighlight"
      },
      {
        "source": "youtube",
        "vid": "k5-Ns9ZU6Ko",
        "title": "😱BJ Dance | golaniyule0"
      },
      {
        "source": "youtube",
        "vid": "8vl--LnSduE",
        "title": "고라니율 golaniyule0 dance 25102024"
      },
      {
        "source": "youtube",
        "vid": "VoCW517Wtvg",
        "title": "BJ햄찡 (gusdk2362) - Dance Compilation"
      },
      {
        "source": "youtube",
        "vid": "1DC38pcOBTc",
        "title": "Bj #gusdk2362 new dance video part -2. #koreanbjdance #koreanbj #bjdance"
      },
      {
        "source": "youtube",
        "vid": "1WoMsCDTRRs",
        "title": "BJ햄찡 (gusdk2362) - Dance Compilation"
      },
      {
        "source": "youtube",
        "vid": "eC-oBBOEv0Q",
        "title": "gusdk2362 20230930 Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "Io3xKPWIoIs",
        "title": "KBJ | Korean BJ Dance gusdk2362 黑珍 | AfreecaTV kbj | 韩国女主播 gusdk2362 dance"
      },
      {
        "source": "youtube",
        "vid": "hXQhUUCZO80",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "S1jWhH0_ajo",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "sa59RWpfXbs",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "u60VSRrJSiY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "1OhvDfat8_0",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "PA9s_xB-c1Y",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "a-QJpstKrfY",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "e2i-BvQfH0w",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "F-8b-5spqAE",
        "title": "Strip belly dance (Стрип восточный) - ШТ Эвет г. Чернигов"
      },
      {
        "source": "youtube",
        "vid": "DIUHV5DhA-c",
        "title": "BJ 하음파 (haumpah) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "wq72bNuzqko",
        "title": "하음파  haumpah 1 hour!!!! Dance     (2026/08/16)"
      },
      {
        "source": "youtube",
        "vid": "lh8U9mm61u4",
        "title": "하음파  haumpah Dance    (2026/08/02)"
      },
      {
        "source": "youtube",
        "vid": "UyZGCkuvLRs",
        "title": "하음파  haumpah Dance    (2026/08/31)"
      },
      {
        "source": "youtube",
        "vid": "QiUdUNQmXkE",
        "title": "하음파  haumpah Dance    (2026/08/01)"
      },
      {
        "source": "youtube",
        "vid": "z1pqTV557no",
        "title": "BJ 하음파 (haumpah) Dance #5"
      },
      {
        "source": "youtube",
        "vid": "KC4FfXy7hCo",
        "title": "BJ 하음파 (haumpah) Dance #10"
      },
      {
        "source": "youtube",
        "vid": "ZUxz9LzuH5o",
        "title": "BJ 하음파 (haumpah) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "CVt4HMe2IhY",
        "title": "하음파_ (haumpah)｜ Dance To The Rhythm｜Twitch｜ 2024-06-20"
      },
      {
        "source": "youtube",
        "vid": "ReWbrCA1b0c",
        "title": "korean bj dance 5 6334354202071928427"
      },
      {
        "source": "youtube",
        "vid": "UxT_R3cPzR4",
        "title": "New Korean bj dance video. #koreanbj #bjdance #koreanbjdance "
      },
      {
        "source": "youtube",
        "vid": "3tONNriO7yA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "j85-JPy8wfE",
        "title": "Korean BJ Dance - AI Video 111023 VID2"
      },
      {
        "source": "youtube",
        "vid": "Hlwb3zuGXEk",
        "title": "New Korean bj dance video. #koreanbj #koreanbjdance #bjdance #bjharu #bjnari"
      },
      {
        "source": "youtube",
        "vid": "rFx3FpB39cw",
        "title": "New Korean bj dance video. #koreanbj #koreanbjdance #bjdance"
      },
      {
        "source": "youtube",
        "vid": "MiYG5VO5bT8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "VAQvJRHoQXA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "CqwVnmt843U",
        "title": "New korean bj dance video #koreandance #bjdance #koreangirldance #koreanbjdance #koreanbk"
      },
      {
        "source": "youtube",
        "vid": "S12s4ReknB0",
        "title": "Korean bj dance 🩰"
      },
      {
        "source": "youtube",
        "vid": "iifhk3Rjqs0",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "kHv9Gwx4_zo",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #35"
      },
      {
        "source": "youtube",
        "vid": "7vOd57t7Ye0",
        "title": "berry0314 live stream 2018-06-05 dance 5 빛베리"
      },
      {
        "source": "youtube",
        "vid": "FhKg62HM78E",
        "title": "BERRY0314 빛베리 Dance - 32"
      },
      {
        "source": "youtube",
        "vid": "ZV-z-m4gkks",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #27"
      },
      {
        "source": "youtube",
        "vid": "a-zAn-jLCaE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "T3Czqy76R8o",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #3"
      },
      {
        "source": "youtube",
        "vid": "VKRRmC-rFeQ",
        "title": "Korean bj muse62 dance kbj #korean #asia #kpop #japan #dance #shortvideo #reel "
      },
      {
        "source": "youtube",
        "vid": "K-sTRlTKYB0",
        "title": "Afreeca TV  BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "SOtjHO8852g",
        "title": "【Berry0314】跳舞 zero two dance"
      },
      {
        "source": "youtube",
        "vid": "pEoy0pOALdY",
        "title": "berry0314 - Dance"
      },
      {
        "source": "youtube",
        "vid": "vbbwpISYps4",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #22"
      },
      {
        "source": "youtube",
        "vid": "ZQOYLQLFu2o",
        "title": "181118 DDD - EXID | Dance cover by PandaTv 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "9ZPt-b6L6GY",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "CX20udbV09Y",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "lco76YcvIoE",
        "title": "181113 DDU DDU DU - BLACKPINK | Dance cover by PandaTv SMG慕林"
      },
      {
        "source": "youtube",
        "vid": "JeA-eLsOWvA",
        "title": "Korean BJ Dance - AI Video 121023"
      },
      {
        "source": "youtube",
        "vid": "tt7oNN8yxzc",
        "title": "181106 Lip & Hip - Hyuna | Dance cover by PandaTv 莉爷"
      },
      {
        "source": "youtube",
        "vid": "80y-IvgUOx0",
        "title": "[4K]김빵귤(flower1023) - AHEGAO(아헤가오) Dance cover"
      },
      {
        "source": "youtube",
        "vid": "nGNMny8asLs",
        "title": "Korean Streamer 바비앙 (gmlwl0202) oil 💥 \"Emergency 🚑\" Dance"
      },
      {
        "source": "youtube",
        "vid": "nCExjFDeMws",
        "title": "berry0314 - Dance"
      },
      {
        "source": "youtube",
        "vid": "aEmgLBo0jyA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "MWoXmmeskuE",
        "title": "ABUSADAMENTE—MC GUSTTA, MC DG | Choreography By Duc Anh Tran | d57 dance studio"
      },
      {
        "source": "youtube",
        "vid": "IFRQeiapAq8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "Y7tcljC-ZXk",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #31"
      },
      {
        "source": "youtube",
        "vid": "thsrOkKqnjE",
        "title": "MOMMAE--Dance cover by Korean BJ 201025"
      },
      {
        "source": "youtube",
        "vid": "bkd6Tt9DIOs",
        "title": "Just Dance 2021 (K/DA - DRUM GO DUM ft. Aluna, Wolftyla, Bekuh BOOM) NO HUD 4k60fps"
      },
      {
        "source": "youtube",
        "vid": "a4DknpDQgO8",
        "title": "181101 Sketch - Hyomin | Dance cover by PandaTv 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "ft73g21G_XQ",
        "title": "韩国主播直播性感舞蹈 korean BJ 跳舞 性感 诱惑 直播第一季02"
      },
      {
        "source": "youtube",
        "vid": "xrgNoOwV6SM",
        "title": "2 Phut Hon--Dance cover by Korean BJ 041225"
      },
      {
        "source": "youtube",
        "vid": "RfS4JMuNlRM",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #12"
      },
      {
        "source": "youtube",
        "vid": "LAzfHvF3OHI",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #29"
      },
      {
        "source": "youtube",
        "vid": "MDAdrpL1xEI",
        "title": "Korean bj dance 씽잉 ahrum0912"
      },
      {
        "source": "youtube",
        "vid": "8a-8iQeoFVA",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #26"
      },
      {
        "source": "youtube",
        "vid": "hHDUyqfPx2A",
        "title": "Best BJ Dance - EDM Hot BJ Dance #52"
      },
      {
        "source": "youtube",
        "vid": "dD0YzPft0kE",
        "title": "Best BJ Dance - EDM Hot BJ Dance #27"
      },
      {
        "source": "youtube",
        "vid": "TJdwlY_iA5k",
        "title": "Best BJ Dance - EDM Hot BJ Dance #98"
      },
      {
        "source": "youtube",
        "vid": "0CQpd6bjObE",
        "title": "Chinese bj dance 47"
      },
      {
        "source": "youtube",
        "vid": "ngWQFLFawkE",
        "title": "Chinese bj dance 175"
      },
      {
        "source": "youtube",
        "vid": "cHBNeepUeHI",
        "title": "Best BJ Dance - EDM Hot BJ Dance #97"
      },
      {
        "source": "youtube",
        "vid": "9Afnb68pDjk",
        "title": "Best BJ Dance - EDM Hot BJ Dance #11"
      },
      {
        "source": "youtube",
        "vid": "ER_bhzQhvlg",
        "title": "BJ Ahrum {아름e} ~ Dillon Francis Bun Up The Dance 4"
      },
      {
        "source": "youtube",
        "vid": "07iaLVdGMUU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "iQQJ9DO8TUk",
        "title": "New Korean bj dance video. #koreanbj #bjdance #bjnari #koreanbjdance"
      },
      {
        "source": "youtube",
        "vid": "XOIU0YI4tfk",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #25"
      },
      {
        "source": "youtube",
        "vid": "VXGqtSvVuqg",
        "title": "Best BJ Dance - Cute BJ Dance So Hot #2"
      },
      {
        "source": "youtube",
        "vid": "nW3KIQaJP-g",
        "title": "BJ Dance  golaniyule0 Full Bodied"
      },
      {
        "source": "youtube",
        "vid": "JbVLYJSDtE8",
        "title": "Korean BJ【golaniyule0】KBJ Dance - Be Your Cat&여우Music"
      },
      {
        "source": "youtube",
        "vid": "Na88cvpADJw",
        "title": "Korean BJ【golaniyule0】| KBJ Dance - Manantial Music 2023.08.08"
      },
      {
        "source": "youtube",
        "vid": "TcE_PQw3Ei0",
        "title": "golaniyule0  BJ dance"
      },
      {
        "source": "youtube",
        "vid": "2yhBfxpODrA",
        "title": "😛😛😛BJ Dance | golaniyule0 | Ben Petione - 一起擦玻璃 (DJ版)"
      },
      {
        "source": "youtube",
        "vid": "FqJxciMRaqY",
        "title": "BJ Dance _ golaniyule0 _ Ben Petione - 一起擦玻璃 (DJ版)"
      },
      {
        "source": "youtube",
        "vid": "wgNJ8e8cWjM",
        "title": "고라니율 golaniyule0  twitch最後一舞  last dance"
      },
      {
        "source": "youtube",
        "vid": "NXIZcl2fWso",
        "title": "Chinese bj dance 28"
      },
      {
        "source": "youtube",
        "vid": "GrR6VhoYVJU",
        "title": "Chinese bj dance 186"
      },
      {
        "source": "youtube",
        "vid": "dzmP0H3MuQE",
        "title": "Bj #gusdk2362 new dance video part -1 . #koreanbjdance #koreanbj #bjdance"
      },
      {
        "source": "youtube",
        "vid": "rMaXTrJcwZA",
        "title": "BJ gusdk2362 tu phut hon dance clip #dance #shorts"
      },
      {
        "source": "youtube",
        "vid": "F0NhmIvVPBc",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #7"
      },
      {
        "source": "youtube",
        "vid": "qbhqkOm-pbs",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #2"
      },
      {
        "source": "youtube",
        "vid": "arsxEBpi6eE",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #20"
      },
      {
        "source": "youtube",
        "vid": "IjAEYiIs1YM",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #39"
      },
      {
        "source": "youtube",
        "vid": "tuP4wHLAbck",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #8"
      },
      {
        "source": "youtube",
        "vid": "RVMExYOQEz4",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "Lsp5abOGe_4",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "axZG_3qy4jU",
        "title": "BJ's charm dance"
      },
      {
        "source": "youtube",
        "vid": "8RjOSBrClSo",
        "title": "Korean bj dance 겨울 rlrlvkvk123"
      },
      {
        "source": "youtube",
        "vid": "QuXtZhcL1Uc",
        "title": "Korean bj winter_28270, kyul365, rlrlvkvk123, dance #korean #asia #kpop #dance #reel"
      },
      {
        "source": "youtube",
        "vid": "zfwC-QZQQ_k",
        "title": "the beautiful BJ dance,Chinese BJ @淼淼喵酱1 ②"
      },
      {
        "source": "youtube",
        "vid": "cxxaxgUEdY0",
        "title": "the beautiful BJ dance,Chinese BJ @淼淼喵酱1 ⑩"
      },
      {
        "source": "youtube",
        "vid": "o3nQLi6r8Yo",
        "title": "the beautiful BJ dance,Chinese BJ @淼淼喵酱1 ⑤"
      },
      {
        "source": "youtube",
        "vid": "E3aeO_yzPgE",
        "title": "sunaang #kbj #dance"
      },
      {
        "source": "youtube",
        "vid": "_cufb7gFw0c",
        "title": "Korean BJ dance #27 Tungevaag & Raaban   Samsara"
      },
      {
        "source": "youtube",
        "vid": "U_v_5eQgCFs",
        "title": "Chinese BJ Dance Eva雪兔酱 2019 08 15 22 52 17 387"
      },
      {
        "source": "youtube",
        "vid": "6zPVCcb6gI4",
        "title": "zkzk9885 20231020korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "PDlRgki-xRA",
        "title": "Best BJ Dance - EDM Hot BJ Dance #85"
      },
      {
        "source": "youtube",
        "vid": "aT0weE8b07Q",
        "title": "Korean BJ dance #82 Yasisi 야시시 + 이리와봐 Come Here + Dark Side"
      },
      {
        "source": "youtube",
        "vid": "XcugQBE2XLg",
        "title": "the beautiful BJ dance,Chinese BJ HYTV Anchor@盛鸽有鱼er   custom made dance 388"
      },
      {
        "source": "youtube",
        "vid": "klL16vUzplo",
        "title": "Korean BJ dance #54 Bobby Moon   Ma Baby"
      },
      {
        "source": "youtube",
        "vid": "T52hcwce2R4",
        "title": "Korean bj muse dance kbj #kpop #korean #asia #japan #dance #asianbeauty #reels"
      },
      {
        "source": "youtube",
        "vid": "5oKOw-SKVLs",
        "title": "Korean bj muse62 dance kbj #kpop #asian #korean #japan #dance #shortvideo #asia"
      },
      {
        "source": "youtube",
        "vid": "-ZFDpbIymUw",
        "title": "Korean BJ dance #48 Six Bomb - Wait 10 Years, Baby.mp4"
      },
      {
        "source": "youtube",
        "vid": "qTSN92cbKbQ",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #31"
      },
      {
        "source": "youtube",
        "vid": "mXlt9FRLCac",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #32"
      },
      {
        "source": "youtube",
        "vid": "ovmrA0yHmVs",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #1"
      },
      {
        "source": "youtube",
        "vid": "yFb8DCe5Nm4",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #14"
      },
      {
        "source": "youtube",
        "vid": "3e4DySX6-y4",
        "title": "Best BJ Dance - EDM Hot BJ Dance #51"
      },
      {
        "source": "youtube",
        "vid": "YZLFmqZLD_s",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "D5QzB9oCqRw",
        "title": "Chinese bj dance 79"
      },
      {
        "source": "youtube",
        "vid": "zDvJL4j7ZOU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "3xB5sWPCuyY",
        "title": "BJ Dance #72"
      },
      {
        "source": "youtube",
        "vid": "umRrfnM_xL4",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "9yddM4taFAU",
        "title": "hot bj dance | hy 丹纯"
      },
      {
        "source": "youtube",
        "vid": "ZLTj1WL0r4g",
        "title": "Chinese bj dance 137"
      },
      {
        "source": "youtube",
        "vid": "KF-mB2U4gnc",
        "title": "BJ 하음파 (haumpah) Dance #9"
      },
      {
        "source": "youtube",
        "vid": "daGfSleJ4cc",
        "title": "Best BJ Dance - EDM Hot BJ Dance #55"
      },
      {
        "source": "youtube",
        "vid": "Mxn_9eQTEYg",
        "title": "BJ Dance #54"
      },
      {
        "source": "youtube",
        "vid": "qqLVcj3NEFc",
        "title": "New Korean bj dance video. #koreanbj #bjdance #koreanbjdance #bjnari #bjharu"
      },
      {
        "source": "youtube",
        "vid": "HSwPlT5SRug",
        "title": "bj dance 艺涵/藝涵 250705 Angel Rising"
      },
      {
        "source": "youtube",
        "vid": "GmJ1aqAJano",
        "title": "BJ Eunha {EH은하} ~ BADKIZ HOTHAE + Jun Hyo Seong Into You dance2"
      },
      {
        "source": "youtube",
        "vid": "hTvDmuoebM4",
        "title": "bj dance 喬鹿鹿/乔鹿鹿 241203 Bugatti Veyron"
      },
      {
        "source": "youtube",
        "vid": "QMy8VqadM5A",
        "title": "BJ DANCES WITH BILLY CRAWFORD AND JAJA!"
      },
      {
        "source": "youtube",
        "vid": "2T7ojNBBchI",
        "title": "1004ysus 2025-12-05 #sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "26FUH9YSTfk",
        "title": "Korean BJ E다연 Zero Two Dance"
      },
      {
        "source": "youtube",
        "vid": "vjYUElxyXJg",
        "title": "zero two dance"
      },
      {
        "source": "youtube",
        "vid": "pfnhmeo4ias",
        "title": "korean BJ dance parkhael"
      },
      {
        "source": "youtube",
        "vid": "HjL-maeCT5M",
        "title": "New Korean bj Hannah Full video part - 2. #koreanbjdance #koreanbj #bjdance"
      },
      {
        "source": "youtube",
        "vid": "PFM4RqZxRqM",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "QM9RG7ZAynE",
        "title": "korean #bj dance"
      },
      {
        "source": "youtube",
        "vid": "RoPx7r9oJos",
        "title": "Chinese bj dance 123"
      },
      {
        "source": "youtube",
        "vid": "dWHIlxGDbtA",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #1"
      },
      {
        "source": "youtube",
        "vid": "JmSH8xwKm2s",
        "title": "KBJ BEST - sol3712 Dance"
      },
      {
        "source": "youtube",
        "vid": "TMgbA98285E",
        "title": "2024年2月5日 하루S2 韩璐（sol3712） 50min舞蹈纯享版"
      },
      {
        "source": "youtube",
        "vid": "xlGTPUS9tZw",
        "title": "🤨🤨🤨BJ Dance 2K | ddooyaa | Tujamo, LOTTEN - One Million (Extended Mix)"
      },
      {
        "source": "youtube",
        "vid": "QLZEBWRi9sk",
        "title": "🤫BJ Dance | yoon_froggy | Jason & 38SUN - 알려줄게 (feat. 설지안)"
      },
      {
        "source": "youtube",
        "vid": "Y48OsV_xF1k",
        "title": "bj dance 艺涵/藝涵 250705 格局打开"
      },
      {
        "source": "youtube",
        "vid": "EFsbBNBDL5o",
        "title": "지삐💕Jeehyeoun 💕智媛【Up & Down】#KBJ #Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "raVn1ungomw",
        "title": "Korean bj dance 지삐 jeehyeoun 3"
      },
      {
        "source": "youtube",
        "vid": "f4wiPWxfoCI",
        "title": "지삐💕Jeehyeoun 💕智媛【Up & Down】#KBJ #Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "bIYJQWmUz8w",
        "title": "bj dance 艺涵/藝涵 250705 格局打开"
      },
      {
        "source": "youtube",
        "vid": "HbJc64o-lfQ",
        "title": "Korean Dance BJ김빵귤 flower1023 highlights - Ahega😛 -  Slave to the Rave  - B B B 🍑"
      },
      {
        "source": "youtube",
        "vid": "-RALTnYCPw0",
        "title": "korean dance flower1023(김빵귤♥)"
      },
      {
        "source": "youtube",
        "vid": "EQTe51Ur1Sw",
        "title": "Korean dance short #17 | 김빱귤 (flower1023)"
      },
      {
        "source": "youtube",
        "vid": "DSvtYd0EavM",
        "title": "BJ DANCES WITH TEACHER GEORCELLE AND JAJA! 💯🔥"
      },
      {
        "source": "youtube",
        "vid": "WzV0vbi3eFU",
        "title": "BJ이지아♡ kbj dance"
      },
      {
        "source": "youtube",
        "vid": "CCAn01XK9cU",
        "title": "Korean BJ【yoon_froggy】| KBJ Dance - Full Bodied Music"
      },
      {
        "source": "youtube",
        "vid": "4rweDQB1lXE",
        "title": "😜BJ Dance | yoon_froggy | JVLA - Such a Whore"
      },
      {
        "source": "youtube",
        "vid": "iaWps1pYCCU",
        "title": "[bitberry0314] BJ 빛베리 Korean BJ Dance 4K / Kokain, E:ku etc"
      },
      {
        "source": "youtube",
        "vid": "w5o7O5AkqC8",
        "title": "berry0314 - Dance"
      },
      {
        "source": "youtube",
        "vid": "_T22bRTnua8",
        "title": "Best BJ Dance - EDM Hot BJ Dance #25"
      },
      {
        "source": "youtube",
        "vid": "RZZnepUM41o",
        "title": "bj dance 小梦mm 250602 宝藏男孩DJ版"
      },
      {
        "source": "youtube",
        "vid": "8Y87kAZNZqs",
        "title": "bj dance 崽崽 240914 Magic"
      },
      {
        "source": "youtube",
        "vid": "SPgVWVl7A0I",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "6dMPcmhdmow",
        "title": "bj dance 宝宝星 230618 格局打开"
      },
      {
        "source": "youtube",
        "vid": "9pJOabUSKmw",
        "title": "bj dance 崽崽u 250629 Oblivion"
      },
      {
        "source": "youtube",
        "vid": "CzQg2LQnxPY",
        "title": "Korean BJ【aesoon_96】KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "XWoyjg4SoEI",
        "title": "[1080p] 애순이 (aesoon 96) - Phút Hơn(제로투)- kr ver  l dance cover"
      },
      {
        "source": "youtube",
        "vid": "J-bUQfd2ZWg",
        "title": "[1080p] 애순이 (aesoon 96) - Rider (오토바이댄스)"
      },
      {
        "source": "youtube",
        "vid": "GIwKFDSLlAU",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "YmdVOxadOtQ",
        "title": "SAY SO - Korean BJ's Dance to - Say So (BJ Olivia, Haru & Hwajung)"
      },
      {
        "source": "youtube",
        "vid": "WM-jLErFqqg",
        "title": "BJ윤여름、 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "dD_-QOVJV8A",
        "title": "#afreecatv #巨乳 #高级福利 #舞蹈 #女主播 #智贤  #wk3220"
      },
      {
        "source": "youtube",
        "vid": "7sKvNqQ8sHY",
        "title": "korean bj dance 지삐 jeehyeoun 2"
      },
      {
        "source": "youtube",
        "vid": "GtqWeciaw5c",
        "title": "Korean BJ Dance V4 August 2021"
      },
      {
        "source": "youtube",
        "vid": "z2GS_Thm3ks",
        "title": "BJ Dance | irissiri129 | Grace feat. G-Eazy - You Don't Own Me"
      },
      {
        "source": "youtube",
        "vid": "6ysC1G2M_Fs",
        "title": "Kbj Korean bj o111na dance #kpop #asia  #korean #japan #dance #shortvideo #reels"
      },
      {
        "source": "youtube",
        "vid": "ReG5mpd0zx0",
        "title": "O111na-Korean Girl Dance"
      },
      {
        "source": "youtube",
        "vid": "vVBby8924Zc",
        "title": "yin2618 20231001korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "iblWPr6Ul5k",
        "title": "😝😝😝BJ Dance | yoon_froggy | Bemax-  Ahegao"
      },
      {
        "source": "youtube",
        "vid": "ZEVLiOGhugA",
        "title": "korean bj dance 1"
      },
      {
        "source": "youtube",
        "vid": "JuRDKN5AIa0",
        "title": "Korean BJ dance #17 HELLOVENUS 헬로비너스   위글위글 WiggleWiggle"
      },
      {
        "source": "youtube",
        "vid": "c_4su0R1PJE",
        "title": "bj cute dance bo beep"
      },
      {
        "source": "youtube",
        "vid": "w3WOi4UkwOw",
        "title": "🤩🤩🤩bj dance, 윤 지호,  yoon_froggy, AOA - 짧은 치마 (Miniskirt)"
      },
      {
        "source": "youtube",
        "vid": "gDVOu_qzpB4",
        "title": "#korean #bj  #dance #60fps #nowatermark"
      },
      {
        "source": "youtube",
        "vid": "KccrFKcJzZ8",
        "title": "Korean BJ Dance JFiary"
      },
      {
        "source": "youtube",
        "vid": "F-eF65O0VpQ",
        "title": "bj dance 若琳琳 241102 黑丝一字马 动感光波"
      },
      {
        "source": "youtube",
        "vid": "pZVv46cmU3Y",
        "title": "bj dance 夏一晴 250427 摩托摇 (DJ版)"
      },
      {
        "source": "youtube",
        "vid": "rN9uKfy6Gvc",
        "title": "BJ Jippi {G지삐♥} ~ 摩托搖 Motorbike Shake dance 2"
      },
      {
        "source": "youtube",
        "vid": "dEbd8_zMCok",
        "title": "BJ Jippi {G지삐♥} ~ 摩托搖 Motorbike Shake dance 5"
      },
      {
        "source": "youtube",
        "vid": "gnpNnsIvpLQ",
        "title": "BJ이지아 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "NiKkaYWEr9A",
        "title": "SOOP Streamer 바비앙 (gmlwl0202) 💥 Rocks the 'Motorcycle Dance - Rabbit Song'! 🐰"
      },
      {
        "source": "youtube",
        "vid": "APNWxYShz28",
        "title": "SOOP 바비앙 (gmlwl0202) | Serves Pure Heat with 2 Phut Hon (ZeroTwo Dance) | Must Watch 💥"
      },
      {
        "source": "youtube",
        "vid": "D95D8JQa2IE",
        "title": "B.B.B., E: ku | Korean Dance - BJ 바비앙 (gmlwl0202) White top"
      },
      {
        "source": "youtube",
        "vid": "slUZ0X3h8FA",
        "title": "Korean bj woohankyung dance kbj #kpop #korean #asia #japan #dance #shorts #asian"
      },
      {
        "source": "youtube",
        "vid": "f5C6U0kDJKE",
        "title": "Korea bj dance ♥woohankyung♥"
      },
      {
        "source": "youtube",
        "vid": "MWBHW2BfTRQ",
        "title": "BJ 한갱 (woohankyung / hankyung) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "Y35ICfJykvY",
        "title": "【Part.19】Korean BJ / 韓国BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "znhojBN2pnw",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "-Q8LI9ceS9E",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "SLDGJ4Gqtoc",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "q03myc49TTk",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "7DHT1OlJISA",
        "title": "그릴래영 Booty Bounce Extended Mix Dance Cover Korean BJ #Eunyoung1238 #eunyoung"
      },
      {
        "source": "youtube",
        "vid": "_G9Bj3xBGC8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "7zXcbAMDIIU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "mCSILbWIw_k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "D6vGcQj0ncw",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "IdGDgHeU1_E",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "pjTF1WRv570",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "F2Qa7wG8R5U",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "H7dePhClZ_A",
        "title": "Kbj Dance"
      },
      {
        "source": "youtube",
        "vid": "nMX7dtPXmzk",
        "title": "KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "HoD36acJwk4",
        "title": "Hot BJ Dance 🔥  Korean Performance HD 260406"
      },
      {
        "source": "youtube",
        "vid": "00Ax-5sgK28",
        "title": "韩国女主播性感舞蹈，开火车呜呜呜"
      },
      {
        "source": "youtube",
        "vid": "A67QGp5VNAc",
        "title": "EH은하 DJ Hero Just Blow korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "7O2mULwd_No",
        "title": "BJ햄찡 [리액션] 댄스"
      },
      {
        "source": "youtube",
        "vid": "GBB2P1Nymr4",
        "title": "BJ Dance | god_lita(갓리타)"
      },
      {
        "source": "youtube",
        "vid": "iYp2xCnVnJA",
        "title": "[BJ햄찡] 귀여운 댄스 & 롤린 댄스 리액션"
      },
      {
        "source": "youtube",
        "vid": "NqYYC0F93-0",
        "title": "[BJ햄찡] 벌써12시 댄스 리액션 원본"
      },
      {
        "source": "youtube",
        "vid": "mi-ISYoXw5U",
        "title": "[BJ햄찡] 롤린 댄스 리액션"
      },
      {
        "source": "youtube",
        "vid": "OEDysWLPuzw",
        "title": "bj바비지니♥️ㅣㄴ템 누드원피스 입고 누드(Nxde)댄스 [22.10.24]"
      },
      {
        "source": "youtube",
        "vid": "21jhRKyhCWs",
        "title": "Watch 4K Korean BJ Dance 화정 030b1004 - Bulletproof & Ashes"
      },
      {
        "source": "youtube",
        "vid": "ulDMpE3yZGc",
        "title": "KBJ dance --- qkeksms3"
      },
      {
        "source": "youtube",
        "vid": "Ms_f2YZF5PA",
        "title": "KBJ HaruS2 2022-11-xx Korean Girl Dance AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "A2I4Xr4xYnk",
        "title": "181107 Never Give Up - Sia | Dance cover by PandaTv SMG慕林"
      },
      {
        "source": "youtube",
        "vid": "7lfC9urnju0",
        "title": "181117 Sticky Sticky - HelloVenus | Dance cover by PandaTv 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "68n7TbzYEO4",
        "title": "181105 Gentleman - PSY | Dance cover by PandaTv 我们伟大的灵哥"
      },
      {
        "source": "youtube",
        "vid": "9g96exWl5EQ",
        "title": "181031 Party Train - Redfoo | Dance cover by PandaTv SMG慕林"
      },
      {
        "source": "youtube",
        "vid": "gWecIrAmkyw",
        "title": "181026 Sketch - Hyomin | Dance cover by PandaTv 淼淼喵酱"
      },
      {
        "source": "youtube",
        "vid": "JgZEsr2JiYk",
        "title": "181112 Magic - Secret | Dance cover by PandaTv SMG慕林"
      },
      {
        "source": "youtube",
        "vid": "b37QN6hXpoE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "swxfY3kk4WE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "8RT_4xWo4zU",
        "title": "bj 유히로 댄스"
      },
      {
        "source": "youtube",
        "vid": "Yn1Ga0Y8vjk",
        "title": "BJ햄찡 댄스 [리액션] \"야시시해~~\""
      },
      {
        "source": "youtube",
        "vid": "FoLqt5dqaQY",
        "title": "😎😎😎BJ Dance | god_lita(갓리타) | BRN - 1, 2, 3, 4 (Original Mix)"
      },
      {
        "source": "youtube",
        "vid": "HdHQabecQyE",
        "title": "BJ 지삐 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "1HLbG4DOyaM",
        "title": "BJ智媛지삐Jeehyeoun JK dance"
      },
      {
        "source": "youtube",
        "vid": "9VYdM9Myr5U",
        "title": "BJ효카 댄스"
      },
      {
        "source": "youtube",
        "vid": "93_n4CwQb4Q",
        "title": "bj 19댄스"
      },
      {
        "source": "youtube",
        "vid": "9-56wSaBgtk",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "lwy5O4Ky9oo",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "wnxchmlGSko",
        "title": "Korean BJ dance"
      },
      {
        "source": "youtube",
        "vid": "SlFwneH-d0k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "-5YO45gK1sM",
        "title": "bj dance 圣语Abby/聖語Abby 231206 呼麦新改 (DJ版)"
      },
      {
        "source": "youtube",
        "vid": "GCqEZo1YjBY",
        "title": "Rollin'(롤린) Dance highlights | Korean BJ  그릴래영 (eunyoung1238)"
      },
      {
        "source": "youtube",
        "vid": "qkYmrQU5hS0",
        "title": "AfreecTV主播雷英（雷颖）BJ 그릴래영直播舞蹈剪辑"
      },
      {
        "source": "youtube",
        "vid": "w3NSedvNv9U",
        "title": "娜娜나나bj-Dance for three"
      },
      {
        "source": "youtube",
        "vid": "nHjmS4gwudw",
        "title": "Korea Evelyn伊芙琳 bj girl live dance Vol.13"
      },
      {
        "source": "youtube",
        "vid": "tzYJhEzA5eY",
        "title": "韩国BJ Haru韩璐  | Korean BJ 💖하루S2💖섹시댄스  롤린   Dance🎶 | AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "5yy709FMxKI",
        "title": "BJ새라 #Korea #dance #sooptv #afreecatv #kpop"
      },
      {
        "source": "youtube",
        "vid": "gdSh_yAmCqE",
        "title": "Chinese bj dance 178"
      },
      {
        "source": "youtube",
        "vid": "9-0CfoNRBGs",
        "title": "Chinese BJ Dance - AI Video 231023"
      },
      {
        "source": "youtube",
        "vid": "wp0vF-UoUa0",
        "title": "[4K] BJ Grilleyoung (eunyoung1238) - 2 Phut Hon - Zero Two Dance"
      },
      {
        "source": "youtube",
        "vid": "YD48lRlB9bU",
        "title": "korean bj dance | hello venus"
      },
      {
        "source": "youtube",
        "vid": "mgx3GYpswU8",
        "title": "Best BJ Dance - EDM Hot BJ Dance #37"
      },
      {
        "source": "youtube",
        "vid": "ibKq9AKtnE0",
        "title": "Best BJ Dance - EDM Hot BJ Dance #36"
      },
      {
        "source": "youtube",
        "vid": "kdGvPzTqGxY",
        "title": "Korean BJ dance"
      },
      {
        "source": "youtube",
        "vid": "UKMxaHTRr70",
        "title": "고라니율 golaniyule0  2023 12 15 三種服裝變化 希望大家喜歡🥰🥰歌曲 song   Slave to the Rave korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "gOm1348P7iU",
        "title": "【热裤互动】拉雅 smmms2002 2025-10-14【完整版可私】#sooplive  #afreecatv #dance"
      },
      {
        "source": "youtube",
        "vid": "ccOxdYnE6_Y",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #38"
      },
      {
        "source": "youtube",
        "vid": "jEsRV3kTATw",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #28"
      },
      {
        "source": "youtube",
        "vid": "wAC10SSWvyU",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #25"
      },
      {
        "source": "youtube",
        "vid": "dJtxkhg1dHs",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #4"
      },
      {
        "source": "youtube",
        "vid": "px7Kd7z3kbE",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #19"
      },
      {
        "source": "youtube",
        "vid": "SBjdiwWU5TY",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #43"
      },
      {
        "source": "youtube",
        "vid": "BdTJn1_ALT8",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #17"
      },
      {
        "source": "youtube",
        "vid": "trxav2ZAb-Y",
        "title": "BJ 그릴래영 (eunyoung1238) Dance #34"
      },
      {
        "source": "youtube",
        "vid": "OXI0qWswKFY",
        "title": "그릴래영 Terminal Rangers Dance Cover Korean BJ Eunyoung1238"
      },
      {
        "source": "youtube",
        "vid": "ptoYNka6Lpc",
        "title": "AfreecaTV 그릴래영 (eunyoung1238) Livestream - E:ku Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "0rOA4e2PXzE",
        "title": "Korean BJ Dance white or red? part-1 #korean #dance"
      },
      {
        "source": "youtube",
        "vid": "H8ITkNs-5RI",
        "title": "Afreeca TV BJ:（@moonwol0614）｜Dance#52"
      },
      {
        "source": "youtube",
        "vid": "BXUxdwiT7fc",
        "title": "bj dance"
      },
      {
        "source": "youtube",
        "vid": "vLwrYCuu5Kg",
        "title": "Chinese BJ Dance Eva雪兔酱 2019 08 18 00 24 52 170"
      },
      {
        "source": "youtube",
        "vid": "LGWWSRtfl3E",
        "title": "Chinese BJ Dance Eva雪兔酱 2019 08 19 00 17 59 043"
      },
      {
        "source": "youtube",
        "vid": "8m6bmTo12-g",
        "title": "Chinese BJ Dance Eva雪兔酱 2019 08 18 00 20 23 294"
      },
      {
        "source": "youtube",
        "vid": "JDxcOqiqTqg",
        "title": "bj dance Minana呀/米娜 250827 巨乳 Gentleman"
      },
      {
        "source": "youtube",
        "vid": "-mfW8mYdCRE",
        "title": "Korean BJ dance #29 NS Yoon G NS 윤지   Yasisi 야시시"
      },
      {
        "source": "youtube",
        "vid": "lEUZMleBYRs",
        "title": "bj dance 小美佳 250916 油胸 大威天龙"
      },
      {
        "source": "youtube",
        "vid": "D1agC0sdnl8",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "g2tYmuLNHJ4",
        "title": "【主播 跳舞】korea bj dance which one is the hottest？"
      },
      {
        "source": "youtube",
        "vid": "54dU3tk88xc",
        "title": "Best BJ Dance - EDM Hot BJ Dance #31"
      },
      {
        "source": "youtube",
        "vid": "fIj5_zCK2vQ",
        "title": "KOREAN BJ DANCE #2 Party Train + Come Back Down + Anaconda + Just Blow"
      },
      {
        "source": "youtube",
        "vid": "FjpVwKG9PSY",
        "title": "Afreeca TV  BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "4gBsb1xJxLA",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "bISiDYju6jU",
        "title": "KBJ Dance #KBJ #Dance #여캠 #BJ"
      },
      {
        "source": "youtube",
        "vid": "DgyHgRbcsq0",
        "title": "Chinese bj dance 125"
      },
      {
        "source": "youtube",
        "vid": "JYi5MVEv3Fk",
        "title": "bj dance Minana呀/米娜 250419 巨乳 Whiplash"
      },
      {
        "source": "youtube",
        "vid": "qv0NxUSvwwk",
        "title": "BJ Ahrum {아름e} ~ Dillon Francis Bun Up The Dance"
      },
      {
        "source": "youtube",
        "vid": "KDZ_7C5kOAs",
        "title": "DJ dance afreeca TV 🔥🔥🔥🔥🔥"
      },
      {
        "source": "youtube",
        "vid": "jEM4mX-UIkA",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "fkA6AbdXDbE",
        "title": "Korean BJ dance"
      },
      {
        "source": "youtube",
        "vid": "XmrOJ6VQKt8",
        "title": "the beautiful BJ dance,Chinese BJ HYTV Anchor@盛鸽有鱼er   custom made dance 13"
      },
      {
        "source": "youtube",
        "vid": "bNj8ZL_KEdY",
        "title": "the beautiful BJ dance,Chinese BJ HYTV Anchor@盛鸽有鱼er   custom made dance 7"
      },
      {
        "source": "youtube",
        "vid": "tGvGgIIBCBc",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #1"
      },
      {
        "source": "youtube",
        "vid": "be0P5f_wnGQ",
        "title": "the beautiful BJ dance,Chinese BJ HYTV Anchor@盛鸽有鱼er   custom made dance 17"
      },
      {
        "source": "youtube",
        "vid": "54rrTI0LvG8",
        "title": "🤗😮🤗BJ Dance | irissiri129 | Ji Yeon - 1분 1초"
      },
      {
        "source": "youtube",
        "vid": "lLexhXtuaUM",
        "title": "지삐💕Jeehyeoun 💕智媛【Up & Down, RAIDER】4K #KBJ #Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "sfN-_arwnxg",
        "title": "지삐💕Jeehyeoun 💕智媛【Poison】4K #KBJ #Korean BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "2S53Xc1qd9k",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "yBzawrQMo2Q",
        "title": "kbj2 rud9281 2025/07/05  #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "nPstXB7cFyA",
        "title": "Korean BJ dance #60 Miniskirt + Change + Dr Feel Good"
      },
      {
        "source": "youtube",
        "vid": "98YOTc3dfUU",
        "title": "bj dance 若琳琳 250914 Acid Rangers"
      },
      {
        "source": "youtube",
        "vid": "01kJBALAlGo",
        "title": "너무 화려해? | OOTD | SPECIAL BROADCAST | KOREAN BJ | DANCE"
      },
      {
        "source": "youtube",
        "vid": "0vgoGKlfARo",
        "title": "Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV kbj | 韩国女主播hanny27性感抖奶舞 ｜2024"
      },
      {
        "source": "youtube",
        "vid": "-_OUxq6k-8M",
        "title": "Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV kbj | 韩国女主播hanny27性感抖奶舞 ｜2024 -4"
      },
      {
        "source": "youtube",
        "vid": "2EDbS14l_ak",
        "title": "KBJ｜Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV kbj | 韩国女主播hanny27"
      },
      {
        "source": "youtube",
        "vid": "dfite4p7DyA",
        "title": "Korean BJ Dance | AfreecaTV hanny27  로즈쨈 玫瑰酱 大摆锤 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "WLjfQR0KCoY",
        "title": "KBJ Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV pandaTV｜抖音 douyin 网易cc"
      },
      {
        "source": "youtube",
        "vid": "pAVXuQAikZA",
        "title": "KBJ Korean BJ Dance hanny27 로즈쨈 玫瑰酱 | AfreecaTV pandaTV｜抖音 douyin 网易cc"
      },
      {
        "source": "youtube",
        "vid": "7c_Nhkl99xw",
        "title": "Korean BJ dance #58 come closer"
      },
      {
        "source": "youtube",
        "vid": "8zFKeajI7Dc",
        "title": "BJ Nana {BJ나나♡} ~ 摩托搖 Motorbike Shake dance"
      },
      {
        "source": "youtube",
        "vid": "bJCzVgHDnkI",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #1"
      },
      {
        "source": "youtube",
        "vid": "gILiC_f8DD0",
        "title": "afreeca dance 韩国美女跳舞"
      },
      {
        "source": "youtube",
        "vid": "mv4uPjt1Zks",
        "title": "[AfreecaTV] [하루S2/sol3712] - 오토바이댄스"
      },
      {
        "source": "youtube",
        "vid": "FScNW1LNH50",
        "title": "[AfreecaTV] [하루S2/sol3712] - 오토바이댄스"
      },
      {
        "source": "youtube",
        "vid": "Ztg1KuI0b5A",
        "title": "[AfreecaTV] [하루S2/sol3712] - 오토바이댄스"
      },
      {
        "source": "youtube",
        "vid": "WPaEaTgjhfk",
        "title": "bj dance 徐宅宅  250611 Whiplash"
      },
      {
        "source": "youtube",
        "vid": "8Pavo0qAEww",
        "title": "BJ김빵귤舞蹈  Afreecatv: flower1023 Gucci Boy | EXID up down | T-ara"
      },
      {
        "source": "youtube",
        "vid": "PkefQZSijEY",
        "title": "BJ김빵귤 | dance  Afreeca tv |  flower1023 | Gucci Boy | EXID | up down | T-ara"
      },
      {
        "source": "youtube",
        "vid": "s9van3BRBDk",
        "title": "Chinese bj dance 121"
      },
      {
        "source": "youtube",
        "vid": "_Uu-_IJlWdw",
        "title": "Korean bj dance jjieun 01"
      },
      {
        "source": "youtube",
        "vid": "mmgQm0vq_G8",
        "title": "韓國實況主 겨우디 摩托搖 Korea Bj dance(Ma Baby바비문)"
      },
      {
        "source": "youtube",
        "vid": "-y-x0f5qTWs",
        "title": "Chinese BJ Dance Eva 雪兔酱 2019 10 10 23 33 03 614"
      },
      {
        "source": "youtube",
        "vid": "ANEj4sY7njQ",
        "title": "Best BJ Dance - EDM Hot BJ Dance #26"
      },
      {
        "source": "youtube",
        "vid": "7mQtSHeaWEc",
        "title": "berry3014 dance afreeca 4"
      },
      {
        "source": "youtube",
        "vid": "hS4HoFuMn1E",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "VRx3vgWdKzk",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "L1g5Aur7YoY",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance #28"
      },
      {
        "source": "youtube",
        "vid": "Ob4jBKbrp_c",
        "title": "afreeca韩国女主播金高恩直播间录制舞蹈4 舞蹈视频 搜狐视频   Google Chrome 2022 07 02 00 46 19"
      },
      {
        "source": "youtube",
        "vid": "x-WKq-5kju0",
        "title": "korean bj dance #2"
      },
      {
        "source": "youtube",
        "vid": "hlh9PvsSYzs",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "RLsoqBmY4rA",
        "title": "New korean bj dance video. #bjnari #koreanbjdance #bjdance #koreanbj"
      },
      {
        "source": "youtube",
        "vid": "Q1_5WLk38mk",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "OA80bL54X_4",
        "title": "BJ Jippi {G지삐♥} ~ 摩托搖 Motorbike Shake dance 7"
      },
      {
        "source": "youtube",
        "vid": "G5DHEQHYzSM",
        "title": "New Korean bj dance video. #koreanbj #koreanbjdance #bjdance #bjnari"
      },
      {
        "source": "youtube",
        "vid": "f-l6rymQM4k",
        "title": "New korean bj dance video. #bjnari #koreanbjdance #koreanbj #bjdance"
      },
      {
        "source": "youtube",
        "vid": "ZOJEDe10Cus",
        "title": "korean bj dance5 6233334913412632236"
      },
      {
        "source": "youtube",
        "vid": "WSwcmeIzbdc",
        "title": "zkzk9885 20230929 Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "PilYIxWiguY",
        "title": "bj dance 南妹儿 251217 Go Down Deh"
      },
      {
        "source": "youtube",
        "vid": "jAKD0-PaJDY",
        "title": "Girl xinh bigo BJ dance"
      },
      {
        "source": "youtube",
        "vid": "h-QqCSrPYH8",
        "title": "Asian dance cover🔥 BJ 고라니율 (golaniyule0)"
      },
      {
        "source": "youtube",
        "vid": "Vx8tCwUfMTQ",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "_fRmAdr5r_U",
        "title": "Korean Streamer 바비앙 (gmlwl0202) Dances to 'SHAKE IT' 💃 | Viral Performance 💥"
      },
      {
        "source": "youtube",
        "vid": "MXkr9eHJieI",
        "title": "BJ바비앙 (gmlwl0202) - Aalow Aalow - Korea BJ dance afreecatv"
      },
      {
        "source": "youtube",
        "vid": "lij9lsQGvX8",
        "title": "지하철을 타고 (Take the Subway) 🚈 | Afreecatv 바비앙 (gmlwl0202) Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "5on8j8QKlZU",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "ETVJWVizdco",
        "title": "korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "laTvovdQYSc",
        "title": "Korean BJ Dance - BJ Han Jina ( BJ 한지나 ) | BJ Dance"
      },
      {
        "source": "youtube",
        "vid": "7oyMXVL2-ug",
        "title": "Korean Bj 하루S2 Broke Dress Dance VOD Cut 2021.10.14"
      },
      {
        "source": "youtube",
        "vid": "UXJoMaeBhmo",
        "title": "Hot Korean Girl Dancing"
      },
      {
        "source": "youtube",
        "vid": "2NqYYrnUEdE",
        "title": "BJ Park Ga Rin on Panda.tv"
      },
      {
        "source": "youtube",
        "vid": "cgN2ztBM654",
        "title": "bj goeun pandatv 2201276"
      },
      {
        "source": "youtube",
        "vid": "DRsixWMf0XI",
        "title": "AfreecaTV KBJ 유별♥ | @pofo40"
      },
      {
        "source": "youtube",
        "vid": "GDs6DWzM95I",
        "title": "Cute Korean Girl Streamer Dancing"
      },
      {
        "source": "youtube",
        "vid": "9BZScHotooM",
        "title": "아프리카TV BJ SUMMER FESTIVAL!!"
      },
      {
        "source": "youtube",
        "vid": "QazNr4Z__YE",
        "title": "22122021 BJ 하루S2 (Haru S2) - 제로투 Zero Two"
      },
      {
        "source": "youtube",
        "vid": "lJKnj5DsN9I",
        "title": "韩国BJ骚舞摩托摇"
      },
      {
        "source": "youtube",
        "vid": "JWD7qr8pG_U",
        "title": "KBJ Live Eli05021212 1 2026 (31)"
      },
      {
        "source": "youtube",
        "vid": "ATgcO5zAgCo",
        "title": "KBJ Live Eli05021212 1 2026 (41)"
      },
      {
        "source": "youtube",
        "vid": "_6dbLh95Hug",
        "title": "🍑【auddk_77】一起跟著深蹲 !"
      },
      {
        "source": "youtube",
        "vid": "8PIp1rXNchI",
        "title": "KBJ Auddk_77"
      },
      {
        "source": "youtube",
        "vid": "SLyR7197huY",
        "title": "명아츄(auddk_77) - Like U [2025.11.06]"
      },
      {
        "source": "youtube",
        "vid": "66uo-S7QFLM",
        "title": "아프리카 여캠 제로투❣"
      },
      {
        "source": "youtube",
        "vid": "cvuUxb541O0",
        "title": "KBJ 러아 (smmms2002) 🎈 B.B.B - Leellamarz & TOIL [4K60 ENHANCED]"
      },
      {
        "source": "youtube",
        "vid": "Se4LbMsCN_Q",
        "title": "고라니율(golaniyule0) 뜨거운 경찰"
      },
      {
        "source": "youtube",
        "vid": "Ted2MjBEr3Y",
        "title": "BJ 러아 (smmms2002) - Just Blow [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "K-5gIX15t5I",
        "title": "smmms2002 也太香2"
      },
      {
        "source": "youtube",
        "vid": "dVvtJ_QHtvo",
        "title": "🍑💃【auddk_77】這隻性感小野貓, 那線條, 阿嘶~~"
      },
      {
        "source": "youtube",
        "vid": "lkmyCAVDA3k",
        "title": "smmms2002 摩托搖 好白好嫩"
      },
      {
        "source": "youtube",
        "vid": "FvcT2ih0Yt0",
        "title": "아프리카 여캠 도아에게 k-pop 걸그룹이 인사를??!"
      },
      {
        "source": "youtube",
        "vid": "EAuDgPo1xhg",
        "title": "아프리카 KBJ 여캠 국룰 리액션 모또하야쿠"
      },
      {
        "source": "youtube",
        "vid": "4hseVgNfBlk",
        "title": "bks1004 02 11 2024  20 28 1 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "nD2lwu9U9A4",
        "title": "BJ YoonSummer {BJ윤여름、} ~ Cardi B I Like It + bomb a drop 1"
      },
      {
        "source": "youtube",
        "vid": "VMQ784ctrT0",
        "title": "【고라니율-golaniyule0】我真的是很色ㄟ😍"
      },
      {
        "source": "youtube",
        "vid": "s9IcpMEq2-o",
        "title": "BJ햄찡 (gusdk2362) - Anaconda"
      },
      {
        "source": "youtube",
        "vid": "7O70TuFKMe4",
        "title": "smmms2002 雷亚 20251118 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "0e12OjnClcw",
        "title": "Mooyoo ครอฟเฟิลเจ้าดังจากนครปฐม มาเปิดที่กทม.แล้วรสชาติอร่อยเหมือนกันเป๊ะ 😋🥐💖 #ครอฟเฟิล #croffle"
      },
      {
        "source": "youtube",
        "vid": "P-kfij_rdqU",
        "title": "NUNA｜姊語 第三場不是加場，是元・Miu・Mooyoo距離最近的一場"
      },
      {
        "source": "youtube",
        "vid": "BhNN7UWHRzk",
        "title": "dlswldus107"
      },
      {
        "source": "youtube",
        "vid": "Y_C16rIznsI",
        "title": "Do you want  watch me BJ 햄찡 (gusdk2362) 23624"
      },
      {
        "source": "youtube",
        "vid": "qi2JlHY5NLQ",
        "title": "BJ햄찡(gusdk2362) 18724"
      },
      {
        "source": "youtube",
        "vid": "wKOA2Xrj7Lk",
        "title": "BJ겨울@rlrlvkvk123BJ WinterBJ 冬天From 아프리카TVAfreecaTV♥"
      },
      {
        "source": "youtube",
        "vid": "_U5pHcKDPF0",
        "title": "BJ겨울@rlrlvkvk123BJ WinterBJ 冬天From 아프리카TVAfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "tf-isUBVHOg",
        "title": "直播 alswl2208 295769913 서은하♡ 20260722175815 00 23 13 511 00 25 23 130"
      },
      {
        "source": "youtube",
        "vid": "DTSh1-SyVSY",
        "title": "韩国女主播 Korea BJ sooplive dlsgk1763 2026 05 29 211548 seg3"
      },
      {
        "source": "youtube",
        "vid": "VH6qmZEZgIg",
        "title": "韩国女主播 Korea BJ sooplive dlsgk1763 2026 04 17 205005 seg2"
      },
      {
        "source": "youtube",
        "vid": "SjfVrRWXyns",
        "title": "AfreecaTV KBJ 도라미♥ | @navi04"
      },
      {
        "source": "youtube",
        "vid": "I1w4hOmoj_I",
        "title": "AfreecaTV KBJ 도라미♥ | @navi04"
      },
      {
        "source": "youtube",
        "vid": "8i5qcNsqnd8",
        "title": "KBJ sunaang"
      },
      {
        "source": "youtube",
        "vid": "1Ps1yxs5u08",
        "title": "서하빈♡（lindao3o）251231-terminal"
      },
      {
        "source": "youtube",
        "vid": "DHRxnsWJ3CY",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "_WwsK9is30k",
        "title": "Welcome to patreon Korean bj fable"
      },
      {
        "source": "youtube",
        "vid": "75qfQoocLwE",
        "title": "BJ 깅예솔(yunhee1222)🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "Q-oRAvHAtsw",
        "title": "yunhee1222 깅예솔 20241003000142 01 31 52 503 01 34 27 482 seg3"
      },
      {
        "source": "youtube",
        "vid": "rlaWfFQQsCQ",
        "title": "B.B.B - BJ 햄찡 (gusdk2362)"
      },
      {
        "source": "youtube",
        "vid": "F4eOnC1faZ4",
        "title": "韩国主播dbzala 旗袍叉会不会太高"
      },
      {
        "source": "youtube",
        "vid": "0VJzXuGZxF0",
        "title": "🏀🍑💃【auddk_77】這隻貓, 我先抱回家了"
      },
      {
        "source": "youtube",
        "vid": "JAAXwlbDSnM",
        "title": "【4K60FPS】BJ gpwl4204 혜지♥️ | I've never wanted to be a chain so much | 我从来没有这么渴望成一根链子"
      },
      {
        "source": "youtube",
        "vid": "RxlgSqbfotM",
        "title": "Gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "d887vmehKsQ",
        "title": "Gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "ekxS4rCUyj4",
        "title": "Gpwl4204"
      },
      {
        "source": "youtube",
        "vid": "P9gs3B9tjfU",
        "title": "핑텐♥(pinktension) 24724"
      },
      {
        "source": "youtube",
        "vid": "v_0z5NlKXLw",
        "title": "1004ysus 2024/03/23"
      },
      {
        "source": "youtube",
        "vid": "XxVHeyq4GQ8",
        "title": "韩国女主播 Korea BJ sooplive dearhal 2026 04 20 201719 seg2"
      },
      {
        "source": "youtube",
        "vid": "03yh6Ekz2bM",
        "title": "AfreecaTV KBJ 로즈쨈♡ | @hanny27"
      },
      {
        "source": "youtube",
        "vid": "U2qkwO5T36E",
        "title": "HANNY & FRIENDS BY, HANNY27 || Geometry dash 2.205"
      },
      {
        "source": "youtube",
        "vid": "fIX6HQl-lOw",
        "title": "daniwell level!! // Nyanco - Hanny27"
      },
      {
        "source": "youtube",
        "vid": "UJtwwd6VJqg",
        "title": "HANNY27 BY HANNY27 WIP NO. 2"
      },
      {
        "source": "youtube",
        "vid": "41dMJWqGKxY",
        "title": "berry0314 - RAIDER Epiik, DJ RR, SIXTHEMA"
      },
      {
        "source": "youtube",
        "vid": "Ot77kRhCCLQ",
        "title": "【KBJ】 gmlsk7541  BJ히또 20240404  BGM：E:ku   TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "0x7bMhHm3oU",
        "title": "【KBJ】 gmlsk7541  BJ히또 20240404  BGM：Ahegao&Hold Up   TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "0BtSd4uEpZY",
        "title": "[1440p 60fps] sol3712 하루S2 Push Up (Remix)"
      },
      {
        "source": "youtube",
        "vid": "f_S7my53HzU",
        "title": "김빵귤(flower1023) - 코카인(kokain 2021)"
      },
      {
        "source": "youtube",
        "vid": "0oXWqb63ZAQ",
        "title": "橘子 flower1023 (1) 175G 纯舞 2022-2024 合集"
      },
      {
        "source": "youtube",
        "vid": "uAPQE9cVQFU",
        "title": "金邦橘 flower1023 混剪 Calavera 1080p 60fps"
      },
      {
        "source": "youtube",
        "vid": "sYZz7zn2Hqk",
        "title": "寸止挑战 Flower1023"
      },
      {
        "source": "youtube",
        "vid": "59UWZaMwN24",
        "title": "BJ김빵귤 flower1023"
      },
      {
        "source": "youtube",
        "vid": "TMY_Da_wGUA",
        "title": "BJ  #徐夕 #채시아 #namuh0926"
      },
      {
        "source": "youtube",
        "vid": "8QeESo3T-YI",
        "title": "세계__ world1104 25102024"
      },
      {
        "source": "youtube",
        "vid": "W1xzV9dO6JM",
        "title": "Berry0314 (beatberry_314) tells what happened [Full Announcement]"
      },
      {
        "source": "youtube",
        "vid": "6J815yIGlW4",
        "title": "【KBJ】 kkok7816  미디♡ 20240419  BGM：오빠달려붕붕  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "yujY_lti35k",
        "title": "【KBJ】 olison  하냥이♥ 20240410  BGM：Be Your Cat   TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "l6kRWwDAyZI",
        "title": "애순이  (aesoon_96) - 459"
      },
      {
        "source": "youtube",
        "vid": "J3kP5nIk4vo",
        "title": "aesoon_96 christmas stream 25122024"
      },
      {
        "source": "youtube",
        "vid": "o1QgrNSrZ9o",
        "title": "애순이  (aesoon_96) - 309"
      },
      {
        "source": "youtube",
        "vid": "QNxvTc6_hSo",
        "title": "241024 aesoon_96"
      },
      {
        "source": "youtube",
        "vid": "fG6Hf3XG7AI",
        "title": "twitch  aesoon96"
      },
      {
        "source": "youtube",
        "vid": "NZV0GpRqUY8",
        "title": "애순이 Aesoon_96 170823 part2"
      },
      {
        "source": "youtube",
        "vid": "Uqyx99m6Lxc",
        "title": "[aesoon_96 (애순이)] 2023/10/08 19:02:51 Part2"
      },
      {
        "source": "youtube",
        "vid": "eQSZvGvcctk",
        "title": "韩国女主播 Korea BJ uheeeee 2025 08 07 171344 seg3"
      },
      {
        "source": "youtube",
        "vid": "INBV2nwkRLg",
        "title": "韩国女主播 Korea BJ uheeeee 2025 08 06 171135 seg3"
      },
      {
        "source": "youtube",
        "vid": "oTsqyLlLkWQ",
        "title": "BJ 지현잉 (wk3220) - RAIDER (Original Mix) (4K enhanced)"
      },
      {
        "source": "youtube",
        "vid": "z5sd2AV-MbI",
        "title": "✖️超巨乳✖️#大奶牛 #智贤 #지현잉  #wk3220"
      },
      {
        "source": "youtube",
        "vid": "xY8boWD-E_8",
        "title": "【8K超巨乳】 #大奶牛 #智贤 #지현잉  #wk3220"
      },
      {
        "source": "youtube",
        "vid": "zmguJ4urh9A",
        "title": "wk3220智妍 精壶kokain"
      },
      {
        "source": "youtube",
        "vid": "wOaYkWwdJKg",
        "title": "✖️R1超巨乳✖️ #大奶牛 #智贤 #지현잉  #wk3220"
      },
      {
        "source": "youtube",
        "vid": "CIMyhdqqKII",
        "title": "정서이_ seoi1016 12.12.24"
      },
      {
        "source": "youtube",
        "vid": "Ig83Oc_cI6A",
        "title": "정서이  seoi1016 Dacne   (2026/08/02)"
      },
      {
        "source": "youtube",
        "vid": "GGJo6xEQ7XM",
        "title": "🍒 180901 BJ쏘님 Ssonim 尹素婉 - Lip & Hip Up & Down"
      },
      {
        "source": "youtube",
        "vid": "4LrCbQor6Zg",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "MVC9vUJQphw",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "B_79UmQOPxg",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "z861HIJP7oQ",
        "title": "1080p30 BJ 바비앙-♥ gmlwl0202 - Compilation Part 3"
      },
      {
        "source": "youtube",
        "vid": "Gu8DBZNcri4",
        "title": "BJ 바비앙-♥(babbyang)gmlwl0202  🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "RbBcSHq8dcM",
        "title": "gmlwl0202 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "WH4bH7BSTHo",
        "title": "‍【woohankyung】完整版大尺度，频道【"
      },
      {
        "source": "youtube",
        "vid": "XahEnuThnks",
        "title": "WOOHANKYUNG\\RUD9281 2022-2025/9月 最新合集"
      },
      {
        "source": "youtube",
        "vid": "r8kMsMcpt0M",
        "title": "🍒 170826 BJ쏘님 Ssonim 尹素婉 - Badkiz 배드키즈 이리로 [18+]"
      },
      {
        "source": "youtube",
        "vid": "eHotv0_FiNg",
        "title": "🍒 190127 BJ쏘님 Ssonim 尹素婉 - Up & Down [18+]"
      },
      {
        "source": "youtube",
        "vid": "tQDrwHIuLBQ",
        "title": "KBJ | Kokain 2021"
      },
      {
        "source": "youtube",
        "vid": "Kf1JyCker48",
        "title": "KBJ | Wiggle Wiggle"
      },
      {
        "source": "youtube",
        "vid": "WHb_6UX-ji8",
        "title": "KBJ | BJ Reaction"
      },
      {
        "source": "youtube",
        "vid": "o8drmjDKljc",
        "title": "KBJ | BJ Reaction"
      },
      {
        "source": "youtube",
        "vid": "0IsIdR4GT6I",
        "title": "🍒 200118 BJ겨울 Gyeoul 冬天 Winter Chocolate Cream"
      },
      {
        "source": "youtube",
        "vid": "xTi4q_LInHw",
        "title": "아프리카 TV BJ쏘 헬로비너스   위글위글"
      },
      {
        "source": "youtube",
        "vid": "AB46NUL15mw",
        "title": "[여캠 하이레그]꽃사슴 제로투&롤린&보름달"
      },
      {
        "source": "youtube",
        "vid": "cH-P3adTq2g",
        "title": "BJ서아 韩国女主播徐雅  KoreanBJ"
      },
      {
        "source": "youtube",
        "vid": "NbJ0I0Jfu1Y",
        "title": "BJ尤妮娜231021"
      },
      {
        "source": "youtube",
        "vid": "c5QboTDfMzg",
        "title": "BJ黑珍231109 2"
      },
      {
        "source": "youtube",
        "vid": "mN1pbMzNYbQ",
        "title": "🍒 190111 BJ아리샤 Alisya - Ma Babe"
      },
      {
        "source": "youtube",
        "vid": "AqoEArnY1po",
        "title": "19 BJ  阿丽莎骑马摇抖奶"
      },
      {
        "source": "youtube",
        "vid": "1Ldu0Axa1Gs",
        "title": "afreecaTV BJ아리샤 阿丽莎"
      },
      {
        "source": "youtube",
        "vid": "6xX9bYeMhfE",
        "title": "BJ冬天"
      },
      {
        "source": "youtube",
        "vid": "ctGmRbdXTDY",
        "title": "BJ冬天"
      },
      {
        "source": "youtube",
        "vid": "fT-bo41LMds",
        "title": "BJ冬天  抖抖抖"
      },
      {
        "source": "youtube",
        "vid": "YJ1gZEzhpVQ",
        "title": "韩国BJ 冬天"
      },
      {
        "source": "youtube",
        "vid": "kGAi1VCk3_o",
        "title": "韩国BJ 冬天"
      },
      {
        "source": "youtube",
        "vid": "SHdaHWvXdCU",
        "title": "冬天（BJ winter)"
      },
      {
        "source": "youtube",
        "vid": "TTvdVa3nuvg",
        "title": "BJ冬天   Red temptation"
      },
      {
        "source": "youtube",
        "vid": "HgZyfLggZlo",
        "title": "优尚舞姿夏夏"
      },
      {
        "source": "youtube",
        "vid": "kdrLGx1izlc",
        "title": "🍒 190501 BJ안젤라 Angela 趙世熙 - Lip & Hip"
      },
      {
        "source": "youtube",
        "vid": "K9048MRJcbo",
        "title": "BJ娜拉"
      },
      {
        "source": "youtube",
        "vid": "pelQPLqB61I",
        "title": "jinricp 第二季 S2 第一期 韩宝贝 진리컴퍼니 안녕난예서 裸舞表演 4月29日"
      },
      {
        "source": "youtube",
        "vid": "Y16qgK-1cPY",
        "title": "BJ햄찡"
      },
      {
        "source": "youtube",
        "vid": "pp3Tuz5ZGdU",
        "title": "网易cc 奶尤 2"
      },
      {
        "source": "youtube",
        "vid": "xWXshwMVxvA",
        "title": "小韩妮 哈喽摩托"
      },
      {
        "source": "youtube",
        "vid": "pMF4lADDFo4",
        "title": "妮妮宝 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "wvfuKTl6X0w",
        "title": "小韩妮 大摆锤"
      },
      {
        "source": "youtube",
        "vid": "NZXxBMcIj2g",
        "title": "kbj 摩托摇 #Short"
      },
      {
        "source": "youtube",
        "vid": "xKad4czQKn4",
        "title": "BJ쏘님 Korea Ssonim Afreecatv 尹素婉 自制修复 精选合集 2015(1)"
      },
      {
        "source": "youtube",
        "vid": "7yl0osQtEt0",
        "title": "🍒 190730 BJ소은 Soeun 朴素恩 - Heart Attack"
      },
      {
        "source": "youtube",
        "vid": "iQCNUWuO9Nk",
        "title": "BJ쏘님 Korea Ssonim Afreecatv/SOOP 尹素婉 2025-1-18 精华版 有跳舞"
      },
      {
        "source": "youtube",
        "vid": "sKPkRmS8hYA",
        "title": "BJ韩璐"
      },
      {
        "source": "youtube",
        "vid": "NOf_YVKuBJg",
        "title": "BJ 韩璐 하루S2 ONE"
      },
      {
        "source": "youtube",
        "vid": "xdCXqmRUbdA",
        "title": "BJ韩璐 Hip skirt"
      },
      {
        "source": "youtube",
        "vid": "McnOXHv0Rms",
        "title": "虎牙大鱼金米米"
      },
      {
        "source": "youtube",
        "vid": "BWjeYO92-OE",
        "title": "BJ쏘님 Korea Ssonim Afreecatv 尹素婉 聚焦 胸部 特写"
      },
      {
        "source": "youtube",
        "vid": "IefIgxOgUt8",
        "title": "BJ쏘님 Korea Ssonim Afreecatv 尹素婉 调色版 粉色睡衣 Full On https://space.bilibili.com/3493263937899004"
      },
      {
        "source": "youtube",
        "vid": "3UXMQEM7Prs",
        "title": "VW Touran 2, BJ2019 – App-Connect activation - vključitev App-Connect povezave"
      },
      {
        "source": "youtube",
        "vid": "jdSCtFohRAc",
        "title": "BJ智媛지삐Jeehyeoun Bounce"
      },
      {
        "source": "youtube",
        "vid": "lLHDGMaJI_k",
        "title": "Afreeca Freecs Kiin Montage"
      },
      {
        "source": "youtube",
        "vid": "RQJ3Idu5Lss",
        "title": "150723 Afreeca TV Hello Venus UP E01"
      },
      {
        "source": "youtube",
        "vid": "-TWkFVFYhkY",
        "title": "Afreeca The Future | Official Visualizer"
      },
      {
        "source": "youtube",
        "vid": "WlKMYdkoIhU",
        "title": "[리니지m/Afreeca]19.11.12 AfreecaTv Full Version (Feat.음소거)"
      },
      {
        "source": "youtube",
        "vid": "wj_d60uPUm4",
        "title": "Afreeca's Exhaust Guide!"
      },
      {
        "source": "youtube",
        "vid": "Zl6g6wgqCqM",
        "title": "afreecatv bj이슬이 211104 01"
      },
      {
        "source": "youtube",
        "vid": "BYkok90xppU",
        "title": "Afreeca Duos - $10,000 AOE IV 2v2 Event! Chung kết"
      },
      {
        "source": "youtube",
        "vid": "qarhCrgeovs",
        "title": "afreeca 娛樂室 S2-EP09"
      },
      {
        "source": "youtube",
        "vid": "iI3cLhEGUcE",
        "title": "AfreecaTV KBJ 백하♥ | @mj0128"
      },
      {
        "source": "youtube",
        "vid": "pxhpGmxFU34",
        "title": "두둠칫 두둠칫 춤신춤왕 드레드🕺｜AF Dread&Spirit&Jelly｜Afreeca Freecs Stream Highlights"
      },
      {
        "source": "youtube",
        "vid": "t36CGttYFLw",
        "title": "Afreeca Freecs Theme Song｜Black Knight - Break Me Down"
      },
      {
        "source": "youtube",
        "vid": "eHQindhWLB4",
        "title": "BJ고라니율-golaniyule0-20240512-3"
      },
      {
        "source": "youtube",
        "vid": "K4hpnQ8NO1c",
        "title": "BJ고라니율-golaniyule0_20231227-8"
      },
      {
        "source": "youtube",
        "vid": "ATNaLX8S7zQ",
        "title": "고라니율 golaniyule0 2026-01-18"
      },
      {
        "source": "youtube",
        "vid": "m5u_BeDdH5c",
        "title": "BJ열매 afreeca tv 1"
      },
      {
        "source": "youtube",
        "vid": "PChi_WQU1jI",
        "title": "BJ 지삐 Afreeca TV  230315"
      },
      {
        "source": "youtube",
        "vid": "5MZBkFs6YP8",
        "title": "#BJ햄찡 #gusdk2362 #黑珍 #afreecatv"
      },
      {
        "source": "youtube",
        "vid": "FuE4VB3MBfE",
        "title": "AfreecaTV KBJ BJ햄찡 | @gusdk2362"
      },
      {
        "source": "youtube",
        "vid": "a3JO5mgi14A",
        "title": "AfreecaTV KBJ BJ햄찡 | @gusdk2362 『Aalow Aalow (아로아로)』"
      },
      {
        "source": "youtube",
        "vid": "uPETGA2LdpQ",
        "title": "#BJ햄찡 #gusdk2362 #黑珍 #afreecatv"
      },
      {
        "source": "youtube",
        "vid": "SJdmlydnPtA",
        "title": "【1080P超清】gusdk2362 韓國女神黑珍  BJ햄찡Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "7l2jF3GqmbU",
        "title": "AfreecaTV KBJ 그릴래영 eunyoung1238"
      },
      {
        "source": "youtube",
        "vid": "J4hTKJ79Ovg",
        "title": "afreeca韩国女主播韩晶 摩托摇"
      },
      {
        "source": "youtube",
        "vid": "FqD9gjnGY1g",
        "title": "AFREECA SPIRIT - Reworked Nunu and Willump Jungle"
      },
      {
        "source": "youtube",
        "vid": "yXQDIaUHDsE",
        "title": "지혜가 선보이는 꿀잼각 리액션!! [afreecaTV]"
      },
      {
        "source": "youtube",
        "vid": "DwFZJBkKBTk",
        "title": "\"Afreeca\", clip d'animation par Oscar Aubry"
      },
      {
        "source": "youtube",
        "vid": "Qg3JQgu0KS8",
        "title": "afreeca小姐姐 9"
      },
      {
        "source": "youtube",
        "vid": "zcNLNRhmmNI",
        "title": "#afreecatv #afreeca 🔥🔥大🐻🔥➕🔥全身抹油🔥➕🔥白内🔥🔥🔥"
      },
      {
        "source": "youtube",
        "vid": "JnC_0Jy1bTk",
        "title": "#afreecatv #afreeca #서안     🔥서안🔥  🔥性感内衣🔥➕🔥白衬衫🔥➕🔥抖🐻好白啊🔥"
      },
      {
        "source": "youtube",
        "vid": "TcYn94ohFx0",
        "title": "BJ열매 afreeca tv 9"
      },
      {
        "source": "youtube",
        "vid": "ZkHfGE13eg0",
        "title": "afreeca小姐姐 8"
      },
      {
        "source": "youtube",
        "vid": "zGr4UdUIVcw",
        "title": "Korean BJ[아리샤][阿丽莎][feel0100]라이브 클립210104428706"
      },
      {
        "source": "youtube",
        "vid": "QhV4mHo-WbQ",
        "title": "BJ겨울@rlrlvkvk123BJ WinterBJ 冬天From 아프리카TVAfreecaTV♥"
      },
      {
        "source": "youtube",
        "vid": "G3wuvpCJ56U",
        "title": "BJ 겨우디(rlrlvkvk123) (冬天) winter 🔥 sooplive - AfreecaTV KoreanBj Fable"
      },
      {
        "source": "youtube",
        "vid": "2uZqLRdisTA",
        "title": "afreeca韩国女主播ahrum0912"
      },
      {
        "source": "youtube",
        "vid": "avgCh84AN70",
        "title": "BJ열매 afreeca tv 10"
      },
      {
        "source": "youtube",
        "vid": "GIibVHYTris",
        "title": "Afreeca 大摆锤2"
      },
      {
        "source": "youtube",
        "vid": "65guwsuHWCs",
        "title": "LCK 2021 Quarter-Final - Nongshim RedForce vs Afreeca Freecs Highlights"
      },
      {
        "source": "youtube",
        "vid": "spW5nuVnsAA",
        "title": "Scanna - Afreeca !"
      },
      {
        "source": "youtube",
        "vid": "rkV_LICfFcI",
        "title": "afreeca19클립ㅗㅜㅑ이거지"
      },
      {
        "source": "youtube",
        "vid": "6di4FEg_yV0",
        "title": "afreeca tv 유디直播跳「phut hon」2"
      },
      {
        "source": "youtube",
        "vid": "4GbdNjnRIIA",
        "title": "Afreeca TV | be your cat 꾹꾹이"
      },
      {
        "source": "youtube",
        "vid": "iNwQNzcOuOs",
        "title": "Afreeca - Gear up Couz (Original Mix)"
      },
      {
        "source": "youtube",
        "vid": "5afG3KA9cVk",
        "title": "AfreecaTV BJ徐雅"
      },
      {
        "source": "youtube",
        "vid": "srPZIV0L1j8",
        "title": "Afreeca TV 노래하는코트 더크로스 김경현 초대편"
      },
      {
        "source": "youtube",
        "vid": "jCRsU87MdRI",
        "title": "afreeca小姐姐 7"
      },
      {
        "source": "youtube",
        "vid": "VUvsBUCtYuE",
        "title": "afreeca tv  朵拉 도라미"
      },
      {
        "source": "youtube",
        "vid": "QswdHBwaTjo",
        "title": "[플라이 솔랭 매드무비] Afreeca Freecs Fly KR Solo-Rank Montage"
      },
      {
        "source": "youtube",
        "vid": "usWYc3NJTQ8",
        "title": "afreeca 娛樂室 - EP07"
      },
      {
        "source": "youtube",
        "vid": "KLIubczBwyI",
        "title": "Afreeca TV - BJ ssonim"
      },
      {
        "source": "youtube",
        "vid": "ON2GNnPKHw0",
        "title": "Afreeca Freecs Ben - Support: Sett vs Braum - KDA 3/0/16"
      },
      {
        "source": "youtube",
        "vid": "PFWSFbn2r6o",
        "title": "요리 보겸] 파오후 라면 : 스팸+계란+떡국+만두(아프리카TV)"
      },
      {
        "source": "youtube",
        "vid": "9KG6OrQTpoU",
        "title": "BJ 하루 Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "Q2csHGzpt4M",
        "title": "Afreeca vs T1 - HQ Highlights - LCK Summer 2020 Playoffs"
      },
      {
        "source": "youtube",
        "vid": "eJjB8B-HppQ",
        "title": "플레이오프 ROX vs Afreeca Freecs [2020 SKT JUMP 카트라이더 리그 시즌1]"
      },
      {
        "source": "youtube",
        "vid": "X4IF59La9X4",
        "title": "afreecatv"
      },
      {
        "source": "youtube",
        "vid": "pEGR4zFV-hM",
        "title": "카++ 라이브 8회차 (Afreeca Freecs 장건)"
      },
      {
        "source": "youtube",
        "vid": "aduN4xTRby8",
        "title": "Afreeca Crab Guide !"
      },
      {
        "source": "youtube",
        "vid": "rardXv0PvkY",
        "title": "150724 Afreeca TV Hello Venus UP E02"
      },
      {
        "source": "youtube",
        "vid": "NhrEwfKvmNI",
        "title": "afreeca ballad1 시범"
      },
      {
        "source": "youtube",
        "vid": "Y88A2c_H-D0",
        "title": "Afreeca - No Vocals Allowed (Original Mix)"
      },
      {
        "source": "youtube",
        "vid": "BCJh_-pBdnY",
        "title": "afreeca娛樂室S2 EP13 精華影片 Part1(來賓:@annie72127)"
      },
      {
        "source": "youtube",
        "vid": "601ddtKYtFk",
        "title": "afreecatv이로아"
      },
      {
        "source": "youtube",
        "vid": "juJmBbKtSeY",
        "title": "One-to-two fighting guide for eel underwater❤ Sokcho Hackpandi❤ Afreeca Part 3"
      },
      {
        "source": "youtube",
        "vid": "iUM7qtf-IP4",
        "title": "AFREECA SPIRIT - Gragas Jungle"
      },
      {
        "source": "youtube",
        "vid": "VwTFmowP2ws",
        "title": "AFREECA SPIRIT - Rumble Jungle"
      },
      {
        "source": "youtube",
        "vid": "M6o3gR3_Zko",
        "title": "[S-VOD Review] Afreeca vs G2 Worlds Day 1"
      },
      {
        "source": "youtube",
        "vid": "eQ-WMtjkdrw",
        "title": "AFREECA SPIRIT - Graves Jungle"
      },
      {
        "source": "youtube",
        "vid": "9r3F_1_Ku74",
        "title": "Afreeca"
      },
      {
        "source": "youtube",
        "vid": "GInLv6lqtQ8",
        "title": "afreeca tv"
      },
      {
        "source": "youtube",
        "vid": "cxzx-ao90sI",
        "title": "afreeca 娛樂室 - EP05"
      },
      {
        "source": "youtube",
        "vid": "m_2LYFMS8SA",
        "title": "Korean BJ afreeca tv Dustj199 #6"
      },
      {
        "source": "youtube",
        "vid": "NSil6Dhn-g8",
        "title": "🎁첫 QnA를 영어로! First QnA in English!💖[ Auddk_77]"
      },
      {
        "source": "youtube",
        "vid": "2xrXFjigEyk",
        "title": "AFREECA SPIRIT - Evelynn Jungle"
      },
      {
        "source": "youtube",
        "vid": "r1be3Whl3b8",
        "title": "Liquid v T1 Map 3 Ascent Afreeca"
      },
      {
        "source": "youtube",
        "vid": "jhLKTaWbpaI",
        "title": "하루S2 Haru - 넘버나인 (Club Version) T-ara"
      },
      {
        "source": "youtube",
        "vid": "3SQHEVDKG_I",
        "title": "Afreeca TV  BJ 하루S2 Just Blow | Phut Hon | Who's your mama"
      },
      {
        "source": "youtube",
        "vid": "nEVXofZEY9E",
        "title": "💥류지아 노템 몸매💥   아프리카TV - Afreeca"
      },
      {
        "source": "youtube",
        "vid": "rVGpGDCgyHQ",
        "title": "언더더씨메이크업/Afreeca TV"
      },
      {
        "source": "youtube",
        "vid": "W8cTsGPy_Sc",
        "title": "AFREECA SPIRIT - Udyr Jungle"
      },
      {
        "source": "youtube",
        "vid": "0KETOVfg5AE",
        "title": "IWD Reviews C9 VS Afreeca Freecs (All 3 matches)!"
      },
      {
        "source": "youtube",
        "vid": "u2-Py0FC3B4",
        "title": "Afreeca Freecs ( AFs ) vs Cloud9 ( C9 ) 3.Maç | Worlds 2018 Çeyrek Final"
      },
      {
        "source": "youtube",
        "vid": "DAIh6_E2sZk",
        "title": "Afreeca - Acid Chaos [Psychedelic Visuals]"
      },
      {
        "source": "youtube",
        "vid": "Z_4eLzehNiw",
        "title": "AFREECA UCAL - Vladimir Mid Lane"
      },
      {
        "source": "youtube",
        "vid": "zd0ryyleVog",
        "title": "AFREECA SPIRIT - Lulu Jungle"
      },
      {
        "source": "youtube",
        "vid": "J4rw1F1HiMI",
        "title": "Baisic by Hanny27(Geometry Dash 2.2)"
      },
      {
        "source": "youtube",
        "vid": "JlamRv_wfSM",
        "title": "??? by Hanny27 (me) - layout"
      },
      {
        "source": "youtube",
        "vid": "cAwu6i0APvs",
        "title": "AFs vs. HLE Игра 1 | Week 1 LCK 2019 | Чемпионат Кореи | Afreeca Freecs против Hanwha Life"
      },
      {
        "source": "youtube",
        "vid": "9gVkznG7wuY",
        "title": "아프리카 쌈닭 코트? 남순이? 철구? 그때는 그랬지.."
      },
      {
        "source": "youtube",
        "vid": "yeKvC_B5j1M",
        "title": "SB vs. AFs Игра 1 Must See | Week 6 LCK 2019 | Чемпионат Кореи | Sandbox Gaming Afreeca Freecs"
      },
      {
        "source": "youtube",
        "vid": "3DD6o91VpcU",
        "title": "개그우먼 김지민 이 쿤티비에?! 대망의 여캠MC서바이벌 최종7인 결승전 FT. 성승헌 허준 김지민 [사전방송] 181214 [1] - KoonTV"
      },
      {
        "source": "youtube",
        "vid": "x1zPfwX3brA",
        "title": "[Vietsub] Tham quan gaming house Afreeca Freecs cùng Marin"
      },
      {
        "source": "youtube",
        "vid": "5t2ngA0vb_M",
        "title": "Afreeca Freecs  아프리카 프릭스 EJ Montage#1"
      },
      {
        "source": "youtube",
        "vid": "H-SineDmqp8",
        "title": "아프리카TV] 아 좀! 빼라니까! 미니샷건!"
      },
      {
        "source": "youtube",
        "vid": "Nf4OD0wo8y4",
        "title": "BJ 효카 Afreeca TV   230129"
      },
      {
        "source": "youtube",
        "vid": "IBwQfOXrnCo",
        "title": "Afreeca Freecs vs KT Rolster - Mapa 2 - LCK Spring Spring 2016 - Español"
      },
      {
        "source": "youtube",
        "vid": "qP-jfcS1xhM",
        "title": "AfreecaTV KBJ 19🚫고혜지-ㅅ-|  @dpqls718 『2 Phút Hơn (KAIZ Remix)』"
      },
      {
        "source": "youtube",
        "vid": "Zg8UFiOSHdk",
        "title": "#afreecatv #afreeca #서안     🔥서안🔥  🔥性感内衣🔥➕🔥白衬衫🔥➕🔥抖🐻好白啊🔥爱死了～"
      },
      {
        "source": "youtube",
        "vid": "Xmm7vKTWMEc",
        "title": "【afreeca】韩国主播合集8"
      },
      {
        "source": "youtube",
        "vid": "GTv1AVRoHBQ",
        "title": "[AfreecaTV] [하루S2/sol3712] - Alone"
      },
      {
        "source": "youtube",
        "vid": "ta9MTXIMdLA",
        "title": "[AfreecaTV] [하루S2/sol3712] - Hold up"
      },
      {
        "source": "youtube",
        "vid": "LiUn8AvWUsE",
        "title": "[AfreecaTV] [하루S2/sol3712] - Kokain"
      },
      {
        "source": "youtube",
        "vid": "N_WWJtWFTSk",
        "title": "[AfreecaTV] [하루S2/sol3712] - LSD"
      },
      {
        "source": "youtube",
        "vid": "RkGmB8jZLWM",
        "title": "[AfreecaTV] [하루S2/sol3712] - Daisuki"
      },
      {
        "source": "youtube",
        "vid": "Nietz5qgoWU",
        "title": "[AfreecaTV] [하루S2/sol3712] - Be Your Cat"
      },
      {
        "source": "youtube",
        "vid": "rk4TPX00DSw",
        "title": "[AfreecaTV] [하루S2/sol3712] - LSD"
      },
      {
        "source": "youtube",
        "vid": "CCn9HLEyTNk",
        "title": "[AfreecaTV] [하루S2/sol3712] - Ahegao"
      },
      {
        "source": "youtube",
        "vid": "LTxGkprbXmw",
        "title": "AfreecaTV KBJ 하루S2 | @sol3712"
      },
      {
        "source": "youtube",
        "vid": "RPZhs43oFSI",
        "title": "[AfreecaTV] [하루S2/sol3712] - Be Your Cat"
      },
      {
        "source": "youtube",
        "vid": "DJsfMm_xaRc",
        "title": "ting ting tang tang  BJ김빵귤 | @flower1023 #shorts"
      },
      {
        "source": "youtube",
        "vid": "pm5dWbifIqM",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "f4mF-48lo90",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "XumI6PynS-Q",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "j4_ouSlr9r0",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "A7fBraTE7Qw",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "srQHT_5oKf4",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "dCxe_audFTg",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "axXfvv8StA4",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "Yx5NeVzbB5Y",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "6VQc71r0glY",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "2SDFIuhDWoY",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "31s0O3IZWA4",
        "title": "AfreecaTV KBJ BJ김빵귤 | @flower1023"
      },
      {
        "source": "youtube",
        "vid": "VQGJUFDeymo",
        "title": "afreeca娛樂室S2 EP09 精華影片 Part2(來賓: @yulihong22  )"
      },
      {
        "source": "youtube",
        "vid": "ZL2wSWxc3wY",
        "title": "KZ vs. AFs Игра 1 | Week 9 LCK 2019 | Чемпионат Кореи | King-Zone DragonX против Afreeca Freecs"
      },
      {
        "source": "youtube",
        "vid": "fVjLD0Ytemw",
        "title": "💋 181106 BJ소은 Soeun 朴素恩 - 콩나물 Bean"
      },
      {
        "source": "youtube",
        "vid": "1w8fm0v40G8",
        "title": "Afreeca World Invitational #29 - PvZ - MC vs SortOf"
      }
    ],
    "dates": []
  },
{
  "id": "小恩雅",
  "name": "小恩雅",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/7yhL5EonyXc/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "7yhL5EonyXc",
      "title": "ASMR 小恩雅a 骚话连篇 面部表情太精彩 剧情演绎"
    },
    {
      "source": "youtube",
      "vid": "icLWJ6cvZ7Q",
      "title": "ASMR 小恩雅a 性感辣舞 骚话连篇 颜面崩塌太精彩 2026-01-08"
    },
    {
      "source": "youtube",
      "vid": "tpetE0WQWPg",
      "title": "网易CC小恩雅"
    },
    {
      "source": "youtube",
      "vid": "1lyaNjRIZ1w",
      "title": "网易cc女主播，小恩雅，模拟口x，太有感觉了"
    },
    {
      "source": "youtube",
      "vid": "FeZg2X1HTeE",
      "title": "网易cc女主播，小恩雅，模拟口x，超短裙，太骚了"
    },
    {
      "source": "youtube",
      "vid": "0x7TwiOwITI",
      "title": "【小恩雅 】颜艺全程高能  阿黑颜 下流高潮脸 真的是个纯欲母狗| 网易CC直播热舞"
    },
    {
      "source": "youtube",
      "vid": "doYKoOzrhzI",
      "title": "ENYA Full Album 2026 | Best Songs and Timeless Celtic Music for Relaxation and Inner Serenity"
    },
    {
      "source": "youtube",
      "vid": "Zhkyw_U2fgo",
      "title": "【小恩雅】1"
    },
    {
      "source": "youtube",
      "vid": "p4qaaT55d5c",
      "title": "🎼 Enya – Nightingale of Ireland | Ethereal Celtic Dreamscape"
    },
    {
      "source": "youtube",
      "vid": "6q33IVeAtfE",
      "title": "【小恩雅】老资料，1分58秒顶顶顶！！！！！！慢慢顶"
    },
    {
      "source": "youtube",
      "vid": "57-9jx6Cg4w",
      "title": "网易cc女主播，小恩雅，妈妈和儿子剧情！"
    },
    {
      "source": "youtube",
      "vid": "7ngysXQ4yk0",
      "title": "网易cc女主播，小恩雅，看封面就受不了了，太骚了"
    },
    {
      "source": "youtube",
      "vid": "5QhqayLtwQU",
      "title": "【舞蹈综合】斗鱼直播  小恩雅a 2026-08-10"
    },
    {
      "source": "youtube",
      "vid": "96AZyUXUM0w",
      "title": "【斗魚直播】小恩雅｜開局下猛藥0:35高強度阿黑顏｜小表情+顫抖 太絕了｜邪媚一哈血槽瞬空"
    },
    {
      "source": "youtube",
      "vid": "hRK_xGs6Mho",
      "title": "#小恩雅"
    },
    {
      "source": "youtube",
      "vid": "YmLYmYRTyz4",
      "title": "小恩雅,china bj dance, live gril sexy dance, 斗鱼福利,虎牙福利,CC直播福利"
    },
    {
      "source": "youtube",
      "vid": "VlUWaz_akSQ",
      "title": "Orinoco Flow 2020 - Enya -  (Trance Remix)"
    },
    {
      "source": "youtube",
      "vid": "U--ISC_JhLA",
      "title": "2023 07 22 23 22 52小恩雅户外直播ing"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "小恩雅",
    "斗鱼"
  ]
},
{
  "id": "依然乖乖",
  "name": "依然乖乖",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/4qEMiGUzg8Q/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "4qEMiGUzg8Q",
      "title": "(最新)依然乖乖🛰️日光白抹胸，白月光脸容！│斗鱼舞蹈"
    },
    {
      "source": "youtube",
      "vid": "3pqa_tqmIt0",
      "title": "20180908 豪雨天，圓仔依然乖乖上課 The Giant Panda Yuan Zai"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "依然乖乖",
    "斗鱼"
  ]
},
{
  "id": "夏喵娜Kinana",
  "name": "夏喵娜Kinana",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/ibr2NrOVcTo/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "ibr2NrOVcTo",
      "title": "夏喵娜Kina 吊带袜高跟鞋小姐姐为你舔耳哄睡"
    },
    {
      "source": "youtube",
      "vid": "4Qu7XzdF39Q",
      "title": "夏喵娜私人定制，兔女郎，舔丝袜，足"
    },
    {
      "source": "youtube",
      "vid": "UuvudsgFELI",
      "title": "夏喵娜Kina 高跟鞋 掏耳朵 加速揉耳"
    },
    {
      "source": "youtube",
      "vid": "CgfmmYiMWQM",
      "title": "夏喵娜KINA酱 20200501 斗鱼直播/douyu【Hot dance】"
    },
    {
      "source": "youtube",
      "vid": "Qxxv4uhO0zQ",
      "title": "夏喵娜KINA酱 20200309 斗鱼直播/douyu【Hot dance】"
    },
    {
      "source": "youtube",
      "vid": "_Mn7XcAlWPs",
      "title": "夏喵娜Kinana 2026 07 27 234334 01"
    },
    {
      "source": "youtube",
      "vid": "PqpSO74tZuo",
      "title": "夏喵娜"
    },
    {
      "source": "youtube",
      "vid": "lP9FXUqPa4Q",
      "title": "夏喵娜Kina 轻语 掏耳朵 黑丝"
    },
    {
      "source": "youtube",
      "vid": "tld5L_y7NH0",
      "title": "海豚TV［夏喵娜   KINA］BULU BULU 韓都衣舍  裂帛"
    },
    {
      "source": "youtube",
      "vid": "_bYFJlsX_rM",
      "title": "新征途【夏喵娜  KINA】喵喵醬  納米核芯 + 冰糖心151113"
    },
    {
      "source": "youtube",
      "vid": "Ht80xqDF29U",
      "title": "夏喵娜Kina 水滴之声"
    },
    {
      "source": "youtube",
      "vid": "rFtTnlqc6N0",
      "title": "海豚TV［夏喵娜   KINA］青春的告白  裂帛"
    },
    {
      "source": "youtube",
      "vid": "cUL4ajrN5H0",
      "title": "夏喵娜KINA酱 20200311 斗鱼直播/douyu【Hot dance】"
    },
    {
      "source": "youtube",
      "vid": "2Z05J-811io",
      "title": "夏喵娜Kina  绝对领域 钵盂 舔耳 跳跳糖 毛巾"
    },
    {
      "source": "youtube",
      "vid": "ZIbKnUrjE0Y",
      "title": "2026 04 14 21 46 34夏喵娜Kinana她的吻这么香么"
    },
    {
      "source": "youtube",
      "vid": "TA8bMDs6Z58",
      "title": "夏喵娜Kina - Bahari - Savage"
    },
    {
      "source": "youtube",
      "vid": "5T8j7YGnqUg",
      "title": "夏喵娜Kinana⛈️紫纱裙​，多角度背镜！│斗鱼舞蹈"
    },
    {
      "source": "youtube",
      "vid": "P4jLoVxxf4U",
      "title": "夏喵娜Kina - 智妍 - 1분 1초"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "夏喵娜Kinana",
    "斗鱼"
  ]
},
{
  "id": "米娜Minana",
  "name": "米娜Minana",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/93ygUgF2kfg/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "93ygUgF2kfg",
      "title": "Minana呀2025 08 08T20 02 33"
    },
    {
      "source": "youtube",
      "vid": "5yi-kEtQHwE",
      "title": "Merry Christmas For You[Minana呀] |美女|热舞|"
    },
    {
      "source": "youtube",
      "vid": "8Lo6lHpClrU",
      "title": "Minana呀2025 07 21T20 13 52"
    },
    {
      "source": "youtube",
      "vid": "aPvpOPiiHeM",
      "title": "Minana呀2026 01 26T20 17 31"
    },
    {
      "source": "youtube",
      "vid": "h-UpCcGQ874",
      "title": "Minana呀2025 07 26T03 08 41"
    },
    {
      "source": "youtube",
      "vid": "kEj9xxBjByk",
      "title": "Minana呀2025 07 29T20 21 08"
    },
    {
      "source": "youtube",
      "vid": "tAJ-vksuztw",
      "title": "Minana呀2026 08 06T20 46 42"
    },
    {
      "source": "youtube",
      "vid": "G4k_AWQggWM",
      "title": "Minana呀2025 12 11T20 38 58"
    },
    {
      "source": "youtube",
      "vid": "0cmzNsuGNBo",
      "title": "20230406-2059-Minana呀-一个字辣~~~~~~~~~"
    },
    {
      "source": "youtube",
      "vid": "o-fgMuA59tw",
      "title": "Minana呀_20261009_201817_宝宝晚上好呀.mp4"
    },
    {
      "source": "youtube",
      "vid": "ILjsMJVSfco",
      "title": "女主播Minana呀 2023 03 26-梦的开始，斗鱼舞蹈区最后的疯狂-豹纹的结束"
    },
    {
      "source": "youtube",
      "vid": "TxDpnoDmNtw",
      "title": "Minana呀_20261125_203912_宝宝晚上好呀～22619.mp4"
    },
    {
      "source": "youtube",
      "vid": "YNigt9gQUdk",
      "title": "Minana呀2026 09 27T20 46 41"
    },
    {
      "source": "youtube",
      "vid": "HC39kBzRE1Q",
      "title": "Minana呀 video stuttering and low bitrate (stream 2026-12-14)"
    },
    {
      "source": "youtube",
      "vid": "YQQ9ldCmGes",
      "title": "【直播回放】Minana呀米娜 2026年04月02日P1 20时30分 宝宝 晚上好呀~"
    },
    {
      "source": "youtube",
      "vid": "PwQufywspJE",
      "title": "【Minana呀】【 2025-11-05】【20-21】"
    },
    {
      "source": "youtube",
      "vid": "AEMTW_xO9LM",
      "title": "斗鱼douyu Minana呀 20230411"
    },
    {
      "source": "youtube",
      "vid": "b4L56vyw1EA",
      "title": "Minana呀_20261229_201716_宝宝晚上好呀～～.flv"
    },
    {
      "source": "youtube",
      "vid": "ZrYwxZtICY4",
      "title": "女主播Minana呀 2023 03 27-梦的开始，斗鱼舞蹈区最后的疯狂-粉红色战袍3"
    },
    {
      "source": "youtube",
      "vid": "qRRebmBUDvM",
      "title": "斗鱼Minana呀米娜 舞蹈、女主播跳舞热舞热辣舞蹈|"
    },
    {
      "source": "youtube",
      "vid": "yyaOZLeaZR4",
      "title": "斗鱼虎牙cc女主播米娜 热舞泰山 性感皮衣热舞展示"
    },
    {
      "source": "youtube",
      "vid": "PxW_thZVX8s",
      "title": "【斗鱼主播】Minana呀丨米娜 直播热舞合集！0 9 new"
    },
    {
      "source": "youtube",
      "vid": "_u38yCeAhoM",
      "title": "斗鱼米娜热舞"
    },
    {
      "source": "youtube",
      "vid": "fP-E9-Nxlfg",
      "title": "【斗鱼主播】Minana呀丨米娜 直播热舞合集！0 2"
    },
    {
      "source": "youtube",
      "vid": "s_dnSTQiQPE",
      "title": "斗鱼主播 米娜 喝可乐 热舞"
    },
    {
      "source": "youtube",
      "vid": "doZEN2FFZwA",
      "title": "斗鱼  米娜 性感热舞"
    },
    {
      "source": "youtube",
      "vid": "sMxpyR9GaIQ",
      "title": "斗鱼 米娜 开火车动感热舞"
    },
    {
      "source": "youtube",
      "vid": "gh8bMdl_VSM",
      "title": "斗鱼米娜热舞2022/02/20"
    },
    {
      "source": "youtube",
      "vid": "NJwkKlt7vHA",
      "title": "美女主播米娜《新宝岛》热舞公开，谁没看过这个可爱的老婆我都会遗憾"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "米娜Minana",
    "斗鱼"
  ]
},
{
  "id": "苏恩Olivia",
  "name": "苏恩Olivia",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/ZNxDFx3Pa4E/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "ZNxDFx3Pa4E",
      "title": "斗鱼主播苏恩Olivia直播热舞"
    },
    {
      "source": "youtube",
      "vid": "MVbnh_Wr0QA",
      "title": "斗鱼主播苏恩Olivia直播热舞"
    },
    {
      "source": "youtube",
      "vid": "Jp2DlzRlT7I",
      "title": "苏恩Olivia 私人定制 御姐女仆诱人 040开始高潮 125震奶神功有点东西   斗鱼女主播热舞"
    },
    {
      "source": "youtube",
      "vid": "NDPHBKK0CRs",
      "title": "斗鱼主播苏恩Olivia直播热舞 更多主播私人订制视频 点击频道简介链接"
    },
    {
      "source": "youtube",
      "vid": "RC4gDRiefNc",
      "title": "斗鱼 苏恩Olivia vip定制热舞 更多视频电报搜@orzboy"
    },
    {
      "source": "youtube",
      "vid": "kx9o8dkTudo",
      "title": "【性感熱舞】斗鱼  苏恩Olivia  2019 09 09 1"
    },
    {
      "source": "youtube",
      "vid": "Uz0YNrkxg1w",
      "title": "(推介)苏恩Olivia💃上下皆白，热舞热舞和热舞！│斗鱼舞蹈│电报有最新合集│@1IVEDIG │接全平台代录"
    },
    {
      "source": "youtube",
      "vid": "DLncUfgJrps",
      "title": "[4K][修复][横屏]斗鱼 苏恩Olivia 20190417"
    },
    {
      "source": "youtube",
      "vid": "dSRVjj0pyEg",
      "title": "斗鱼douyu 苏恩Olivia 20210830"
    },
    {
      "source": "youtube",
      "vid": "-3MQRfkwpnc",
      "title": "【性感熱舞】斗鱼  苏恩Olivia 2019 08 29 1"
    },
    {
      "source": "youtube",
      "vid": "AbepkEpKTy4",
      "title": "【性感熱舞】斗鱼  苏恩Olivia  2019 09 12 4"
    },
    {
      "source": "youtube",
      "vid": "tAUhjP1Fs5A",
      "title": "China苏恩Olivia斗鱼直播|DOUYU HOT Dance0319"
    },
    {
      "source": "youtube",
      "vid": "NBUhrU5FY_k",
      "title": "【性感熱舞】斗鱼  苏恩Olivia 2019 08 23 3"
    },
    {
      "source": "youtube",
      "vid": "eJ3L8bO4oAc",
      "title": "【性感熱舞】斗鱼  苏恩Olivia  2019 09 04 9"
    },
    {
      "source": "youtube",
      "vid": "LkeWHDEYsYs",
      "title": "Sue Olivia Douyu Video | 苏恩Olivia 斗鱼douyu25 斗鱼视频"
    },
    {
      "source": "youtube",
      "vid": "qPbp906nNDw",
      "title": "斗鱼 | 苏恩Olivia | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "KwqSZsp8q-U",
      "title": "【性感熱舞】斗鱼  苏恩Olivia  2019 09 04 10"
    },
    {
      "source": "youtube",
      "vid": "CMrJB-jHCJI",
      "title": "Sue Olivia Douyu Video | 苏恩Olivia 斗鱼douyu4 斗鱼视频 2"
    },
    {
      "source": "youtube",
      "vid": "n0MjqzKZhFE",
      "title": "【性感熱舞】斗鱼  苏恩Olivia 2019 08 29 6"
    },
    {
      "source": "youtube",
      "vid": "iR70P12hRao",
      "title": "苏恩Olivia 20200609 斗鱼直播/douyu【Hot dance】"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "苏恩Olivia",
    "斗鱼"
  ]
},
{
  "id": "王雨檬",
  "name": "王雨檬",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/W4qc_FkGb50/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "W4qc_FkGb50",
      "title": "斗鱼女主播 王雨檬 直播热舞"
    },
    {
      "source": "youtube",
      "vid": "DVCUGqwYhW4",
      "title": "斗鱼 王雨檬呀 2022 04 03 热舞合集"
    },
    {
      "source": "youtube",
      "vid": "Dh08WoWqee4",
      "title": "10月25日王雨檬 热舞"
    },
    {
      "source": "youtube",
      "vid": "4NCsgU7cIV4",
      "title": "【王雨檬|4k60】这是我能免费看的吗，王指导太慷慨了 20230427-20230502"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "王雨檬",
    "斗鱼"
  ]
},
{
  "id": "坏空空",
  "name": "坏空空",
  "platform": "虎牙",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/NC9TZ3dulUU/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "NC9TZ3dulUU",
      "title": "虎牙 坏空空丿陈子甜【强徒】20220927"
    },
    {
      "source": "youtube",
      "vid": "AqtdwNPdkOY",
      "title": "【#虎牙】【#坏空空】2"
    },
    {
      "source": "youtube",
      "vid": "W_IGlefyPsI",
      "title": "【坏空空】黑悟空 古典舞？现代舞？|虎牙女主播热舞"
    },
    {
      "source": "youtube",
      "vid": "c7FB2KisW8I",
      "title": "虎牙坏空空陈子甜 体验跳蛋的快乐"
    },
    {
      "source": "youtube",
      "vid": "q44cqBgaLdc",
      "title": "【虎牙 坏空空】"
    },
    {
      "source": "youtube",
      "vid": "9CfkfQl95rk",
      "title": "虎牙 坏空空 cos金克斯 经典动感热舞"
    },
    {
      "source": "youtube",
      "vid": "WtymLTkeTgc",
      "title": "虎牙坏空空"
    },
    {
      "source": "youtube",
      "vid": "nk9u2Lp5rXY",
      "title": "#坏空空 #虎牙 #主播"
    },
    {
      "source": "youtube",
      "vid": "n1LLHJxNd7g",
      "title": "虎牙坏空空 高开叉吊带一字马 多次被超管警告 上传失败素材见简介 大摆锤钢管舞"
    },
    {
      "source": "youtube",
      "vid": "uiXz8tstLpI",
      "title": "Huya Huai Kong Kong 30230526 | 虎牙坏空空30230526"
    },
    {
      "source": "youtube",
      "vid": "Pl3fvRkff1k",
      "title": "虎牙坏空空2023年4月份热舞合集 5 【www.wmpfl.com】妩魅派福利!热舞,coser,写真,等各种图片,视频稀缺资源分享平台!"
    },
    {
      "source": "youtube",
      "vid": "kqxkRzGfvoQ",
      "title": "坏空空 虎牙女主播 性感热舞精彩片段"
    },
    {
      "source": "youtube",
      "vid": "gMPEtcPRKJ0",
      "title": "虎牙 坏空空  短腿黑丝动感热舞"
    },
    {
      "source": "youtube",
      "vid": "lL7nALMFvQA",
      "title": "虎牙主播坏空空摩托摇热舞～黑丝豹纹、最后被B类～"
    },
    {
      "source": "youtube",
      "vid": "Ri14-kw5abo",
      "title": "虎牙坏空空 包臀裙OL高跟大长腿大摆锤舞蹈连跳 近期直播剪辑"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "坏空空",
    "虎牙"
  ]
},
{
  "id": "奶优米",
  "name": "奶优米",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/ayJiLJ89e94/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "ayJiLJ89e94",
      "title": "【New鬥魚TV直播】奶优米呀"
    },
    {
      "source": "youtube",
      "vid": "RmC5XVNVeRY",
      "title": "【奶优米呀】黑色半透警官姐姐来了! 太顶了! 丝毫不逊色于晴小兔呢!  | 斗鱼直播热舞大摆锤"
    },
    {
      "source": "youtube",
      "vid": "KR2mBkKvJ5A",
      "title": "斗鱼-奶优米   表情不错"
    },
    {
      "source": "youtube",
      "vid": "cas1kOhe9q8",
      "title": "斗鱼-奶优米"
    },
    {
      "source": "youtube",
      "vid": "kE8ftiHjWTs",
      "title": "【奶优米】4K+60帧修复舞蹈（155）"
    },
    {
      "source": "youtube",
      "vid": "wnu-MQEYbEQ",
      "title": "斗鱼 奶优米呀 （现在抖音 姜妍妍）粉色包臀裙动感光波抖胸抖臀撅臀摆跨扭臀舞"
    },
    {
      "source": "youtube",
      "vid": "6UTTUMhdrLo",
      "title": "😍奶优米呀 丨黑色充满着诱惑💕丨斗鱼主播热舞丨美女热舞丨showgirl丨hotsextdance"
    },
    {
      "source": "youtube",
      "vid": "kX6TnABHCa4",
      "title": "奶优米呀"
    },
    {
      "source": "youtube",
      "vid": "pPKfdKbaAos",
      "title": "抖音douyin 奶优米 20230120"
    },
    {
      "source": "youtube",
      "vid": "GrDDW-T_NeE",
      "title": "斗鱼奶优米呀动感光波"
    },
    {
      "source": "youtube",
      "vid": "3eSZvZksa0Y",
      "title": "斗鱼-奶优米"
    },
    {
      "source": "youtube",
      "vid": "15qdV51GcCo",
      "title": "斗鱼奶优米呀现（抖音姜妍妍）紧身瑜伽裤骆驼趾道具痛苦面具摆臀抖胸表情舞"
    },
    {
      "source": "youtube",
      "vid": "cxjfrBEqrDU",
      "title": "奶优米呀🍫好学不学学宽宽，这次真哭了？！│斗鱼舞蹈"
    },
    {
      "source": "youtube",
      "vid": "4GgAc3f2Qsw",
      "title": "抖音douyin 奶优米呀 20221011"
    },
    {
      "source": "youtube",
      "vid": "uXhLwIWQN3k",
      "title": "斗鱼女主播，奶优米，定制版舞蹈，太骚了"
    },
    {
      "source": "youtube",
      "vid": "NMEhc56uzKk",
      "title": "【奶优米】4K60帧舞蹈(304)(大威天龙)"
    },
    {
      "source": "youtube",
      "vid": "8u7do4fBymI",
      "title": "【奶优米】4K+60帧修复舞蹈（97）"
    },
    {
      "source": "youtube",
      "vid": "xkB5JFmDe-g",
      "title": "斗鱼奶优米白衬衫动感光波"
    },
    {
      "source": "youtube",
      "vid": "7Kww2nhi4Rg",
      "title": "奶优米呀热舞"
    },
    {
      "source": "youtube",
      "vid": "3bTJLoknylg",
      "title": "斗鱼douyu 奶优米土豪定制（20220401）看顶级定制Q2643657426"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "奶优米",
    "斗鱼"
  ]
},
{
  "id": "晴小兔",
  "name": "晴小兔",
  "platform": "虎牙",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/PEyyLdmenqY/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "PEyyLdmenqY",
      "title": "【環星晴子 晴小兔呢】衣服怎麼還不掉？01 27令人期待，04 27那兩片要命   電報群看合集"
    },
    {
      "source": "youtube",
      "vid": "ultdQ2LZa3g",
      "title": "虎牙 晴小兔"
    },
    {
      "source": "youtube",
      "vid": "LfIt8PJ0jxc",
      "title": "晴小兔呢 #艾特你的兄弟 #这谁顶得住啊 #极品身材 #刷到我你的号算是练成了"
    },
    {
      "source": "youtube",
      "vid": "Fwq3yBjd39Y",
      "title": "晴小兔呢 不是色舞#晴小兔 #气质美女"
    },
    {
      "source": "youtube",
      "vid": "Bnc85CkG8hs",
      "title": "虎牙huya 晴小兔呢  20221106"
    },
    {
      "source": "youtube",
      "vid": "mYRIY6prXJo",
      "title": "虎牙 晴小兔呢   20220825222044"
    },
    {
      "source": "youtube",
      "vid": "IvkpSlH1O14",
      "title": "20230306-2355-晴小兔呢-哈喽-录播"
    },
    {
      "source": "youtube",
      "vid": "udlwpJ718hs",
      "title": "虎牙huya 晴小兔呢 20220819"
    },
    {
      "source": "youtube",
      "vid": "tkPrZEh7-cU",
      "title": "#抖音 晴小兔呢 比从前身材好了呢 舞蹈步伐以前的姿色"
    },
    {
      "source": "youtube",
      "vid": "J14Uz8v5X4U",
      "title": "【環星晴子 晴小兔呢】JK裙子超短齊B，01 06一直重播想看神秘三角地帶，01 42高清步兵   電報群看合集"
    },
    {
      "source": "youtube",
      "vid": "0awcOuYkCRg",
      "title": "晴小兔/環星晴子/晴小兔呢/勇敢的大野狼"
    },
    {
      "source": "youtube",
      "vid": "aM7DI5Th-rU",
      "title": "虎牙huya 晴小兔呢  20221109"
    },
    {
      "source": "youtube",
      "vid": "LfmpYz3ndKU",
      "title": "虎牙huya 晴小兔呢  20221201"
    },
    {
      "source": "youtube",
      "vid": "kXumqE58z-0",
      "title": "虎牙huya 晴小兔呢 20220821"
    },
    {
      "source": "youtube",
      "vid": "p4UFGVPmfIs",
      "title": "虎牙huya 晴小兔呢 20220810"
    },
    {
      "source": "youtube",
      "vid": "L1u1sM2lDp4",
      "title": "虎牙huya 晴小兔呢 20220825"
    },
    {
      "source": "youtube",
      "vid": "veHyePf9ljw",
      "title": "20230131-2049-晴小兔呢-哈喽-回放"
    },
    {
      "source": "youtube",
      "vid": "Lpw4BR7DQg8",
      "title": "晴小兔呢#晴子兔 #这谁顶得住啊 #完美身材"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "晴小兔",
    "虎牙"
  ]
},
{
  "id": "小美佳呀",
  "name": "小美佳呀",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/cXfa5n8_sJY/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "cXfa5n8_sJY",
      "title": "斗鱼美女主播 小美佳 性感舞蹈"
    },
    {
      "source": "youtube",
      "vid": "hRQp4x0-BhQ",
      "title": "斗鱼美女主播 小美佳 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "pyAqu3wgRjY",
      "title": "斗鱼美女主播 小美佳呀 性感舞蹈"
    },
    {
      "source": "youtube",
      "vid": "AMfCX38nyUE",
      "title": "斗鱼美女主播 小美佳 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "ZhBSZ2ZPfb8",
      "title": "斗鱼美女主播 小美佳 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "6PcwrBJJ3Mo",
      "title": "斗鱼美女主播 小美佳 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "5Cv8-lIeodQ",
      "title": "小美佳呀  2026 10 04 23 09 12 149  斗鱼"
    },
    {
      "source": "youtube",
      "vid": "KnIdheXmRFg",
      "title": "【斗鱼、小美佳】堪比定制，小美佳无视超管，巨乳呼之欲出。"
    },
    {
      "source": "youtube",
      "vid": "XRzLLBcnpx8",
      "title": "斗鱼 #斗鱼 小美佳 #小美佳 20261112整理1 1"
    },
    {
      "source": "youtube",
      "vid": "XwoQLBwzPJo",
      "title": "【小美佳】斗鱼 | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "bfIiZ3S-XP0",
      "title": "斗鱼 #斗鱼 小美佳 #小美佳 最新剪辑 紅亼车队 VIP定制 20260923整理2"
    },
    {
      "source": "youtube",
      "vid": "MbSb6P51CZY",
      "title": "斗鱼  小美佳呀  #小美佳呀  丨  最新剪辑 丨紅亼车队  VIP定制  【紅亼會馆有记忆：每个主播都有合集】原画舞蹈2026 06 20整理 3"
    },
    {
      "source": "youtube",
      "vid": "xWbUyhwRPmA",
      "title": "斗鱼小美佳！小号开大"
    },
    {
      "source": "youtube",
      "vid": "i0SP60dV0yI",
      "title": "斗鱼美女主播 小美佳 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "qcyNcPXXJmQ",
      "title": "小美佳呀  2026 10 14 02 52 04 553  斗鱼"
    },
    {
      "source": "youtube",
      "vid": "eWqFh_zL8JE",
      "title": "斗鱼—小美佳 10.14舞蹈"
    },
    {
      "source": "youtube",
      "vid": "lWOEVcFNeLg",
      "title": "斗鱼美女主播 小美佳呀 性感舞蹈"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "小美佳呀",
    "斗鱼"
  ]
},
{
  "id": "Lucky饭饭",
  "name": "Lucky饭饭",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/ozgTpJ0m4c0/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "ozgTpJ0m4c0",
      "title": "Lucky饭饭a 2025 12 18 180525"
    },
    {
      "source": "youtube",
      "vid": "4_Ec9thqd-s",
      "title": "斗鱼美女主播 Lucky饭饭a 性感舞蹈 骚舞"
    },
    {
      "source": "youtube",
      "vid": "2UnrqIpCzDQ",
      "title": "斗鱼 Lucky饭饭a 2025 12 11 1"
    },
    {
      "source": "youtube",
      "vid": "zYjGkgnnsSA",
      "title": "舞蹈主播 米饭饭 20260811 #抖音直播 #抖音舞蹈"
    },
    {
      "source": "youtube",
      "vid": "d4K_LCeWxYw",
      "title": "舞蹈主播 米饭饭 20260805 #抖音直播 #抖音舞蹈"
    },
    {
      "source": "youtube",
      "vid": "R3mw9d45i2s",
      "title": "舞蹈主播 米饭饭 20260813 #抖音直播 #抖音舞蹈"
    },
    {
      "source": "youtube",
      "vid": "Y4FbAwrU-MI",
      "title": "舞蹈主播 米饭饭 20260731 #抖音直播"
    },
    {
      "source": "youtube",
      "vid": "zNakQvsHhqY",
      "title": "饭饭🍚🔥不开心一定要进来哦～💕2026 06 12 22 50 01🎬"
    },
    {
      "source": "youtube",
      "vid": "lBgHzAeKwuM",
      "title": "舞蹈主播 米饭饭 20260730 #抖音直播"
    },
    {
      "source": "youtube",
      "vid": "LdV5g-dqG7M",
      "title": "饭饭🍚🔥不开心一定要进来哦～💕2026 06 12 23 20 01🎬"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "Lucky饭饭",
    "斗鱼"
  ]
},
{
  "id": "南妹儿",
  "name": "南妹儿",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/xxvddeQ5UD0/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "xxvddeQ5UD0",
      "title": "【强推】斗鱼尤物主播南妹儿定制诱惑热舞～疯狂抖胸～表情舞 #南妹儿 #斗鱼 #定制 "
    },
    {
      "source": "youtube",
      "vid": "IhjvoFpaD4E",
      "title": "斗鱼tv 南妹儿 直播热舞 2024/04/07"
    },
    {
      "source": "youtube",
      "vid": "Xjw3BAW6Z_c",
      "title": "斗鱼南妹儿，热舞"
    },
    {
      "source": "youtube",
      "vid": "DOaxdQvnvyg",
      "title": "斗鱼南妹儿性感迷人热舞 hot beauty dance"
    },
    {
      "source": "youtube",
      "vid": "B1YhqwxpLEY",
      "title": "南妹儿最新OL热舞！虎牙斗鱼TIKTOK性感美女主播南妹儿！"
    },
    {
      "source": "youtube",
      "vid": "YAVqfEA3w2Y",
      "title": "【南妹儿呀】超管不管吗？1:09开始烧的无法无天了 | 斗鱼直播热舞大摆锤"
    },
    {
      "source": "youtube",
      "vid": "n6vsC3oSrnA",
      "title": "斗鱼 南妹儿 性感热舞"
    },
    {
      "source": "youtube",
      "vid": "q1R49Syb5SA",
      "title": "南妹儿 一石二鸟 一箭双雕  一举两得   斗鱼直播热舞大摆锤"
    },
    {
      "source": "youtube",
      "vid": "Yok7-cdoTXw",
      "title": "[斗鱼女主播]猫耳南妹儿吊带裙妩媚热舞"
    },
    {
      "source": "youtube",
      "vid": "Wlvd83g6JFY",
      "title": "斗鱼南妹儿，热舞"
    },
    {
      "source": "youtube",
      "vid": "-T7v3IkFANc",
      "title": "斗鱼主播 南妹儿呀、动感热舞肩带都跳断了 最近热舞剪辑动感光波+野摩托"
    },
    {
      "source": "youtube",
      "vid": "yNqMz5tKNlQ",
      "title": "斗鱼 南妹儿 妩媚热舞"
    },
    {
      "source": "youtube",
      "vid": "lqVay2ga8Vo",
      "title": "斗鱼  南妹儿  热舞  抖胸  主页简介电报群"
    },
    {
      "source": "youtube",
      "vid": "7MXlEdC75ys",
      "title": "南妹儿斗鱼-南妹儿呀热舞。"
    },
    {
      "source": "youtube",
      "vid": "N_C3mnN_O_s",
      "title": "斗鱼南妹儿，热舞，抖抖抖，又白又大"
    },
    {
      "source": "youtube",
      "vid": "pJibhkKsGvY",
      "title": "斗鱼主播 南妹儿呀 26-02-17 直播录屏性感热舞"
    },
    {
      "source": "youtube",
      "vid": "DpZ-Jworqqo",
      "title": "斗鱼 南妹儿 动感热舞 虎牙斗鱼福利主播私人订制"
    },
    {
      "source": "youtube",
      "vid": "hHJc9m9y6yY",
      "title": "南妹儿呀 性感热舞 斗鱼热搜"
    },
    {
      "source": "youtube",
      "vid": "ZU_uJpeCuog",
      "title": "斗鱼女主播 南妹儿 直播热舞"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "南妹儿",
    "斗鱼"
  ]
},
{
  "id": "秀秀呢",
  "name": "秀秀呢",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/oIwtrp32j3s/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "oIwtrp32j3s",
      "title": "斗鱼直播-秀秀呢 2019-11-17 #6"
    },
    {
      "source": "youtube",
      "vid": "H5xt08qpK5g",
      "title": "斗鱼douyu 秀秀呢 舞蹈合集（3）"
    },
    {
      "source": "youtube",
      "vid": "Ut9x2E2nKUo",
      "title": "斗鱼douyu 秀秀呢 20210927"
    },
    {
      "source": "youtube",
      "vid": "S3_DOawGui8",
      "title": "斗鱼douyu 秀秀呢 20200510"
    },
    {
      "source": "youtube",
      "vid": "z8OgiF8AUSw",
      "title": "斗鱼douyu 秀秀呢  20200416"
    },
    {
      "source": "youtube",
      "vid": "M0SAsDf2Fes",
      "title": "斗鱼douyu 秀秀呢 20210411"
    },
    {
      "source": "youtube",
      "vid": "InZdObk9g3k",
      "title": "斗鱼douyu 秀秀呢 20210708"
    },
    {
      "source": "youtube",
      "vid": "woX6oRoLMqE",
      "title": "斗鱼 秀秀呢"
    },
    {
      "source": "youtube",
      "vid": "vsNZ_--VePc",
      "title": "斗鱼douyu 秀秀呢 20210813"
    },
    {
      "source": "youtube",
      "vid": "iDDxUJsVDEI",
      "title": "斗鱼直播-秀秀呢2019-12-17 #3"
    },
    {
      "source": "youtube",
      "vid": "nzBQa5pkoxw",
      "title": "斗鱼douyu 秀秀呢 20200620"
    },
    {
      "source": "youtube",
      "vid": "FtTfNXMaTmw",
      "title": "斗鱼douyu 秀秀呢 20200326"
    },
    {
      "source": "youtube",
      "vid": "dTPcFn63V_M",
      "title": "斗鱼douyu 秀秀呢 20210303"
    },
    {
      "source": "youtube",
      "vid": "-YSoODYd4YA",
      "title": "斗鱼douyu 秀秀呢 20210114"
    },
    {
      "source": "youtube",
      "vid": "ZIsS3T3uicA",
      "title": "斗鱼douyu 秀秀呢 20210220"
    },
    {
      "source": "youtube",
      "vid": "4KqBBgIFi4c",
      "title": "斗鱼douyu 秀秀呢 20211024"
    },
    {
      "source": "youtube",
      "vid": "O3oSAxzaGpo",
      "title": "斗鱼douyu 秀秀呢 20210221"
    },
    {
      "source": "youtube",
      "vid": "kV9-ceqWa4A",
      "title": "斗鱼douyu 秀秀呢 20211126"
    },
    {
      "source": "youtube",
      "vid": "oQseojLRC5Q",
      "title": "斗鱼douyu 秀秀呢 20200331"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "秀秀呢",
    "斗鱼"
  ]
},
{
  "id": "Chance喵",
  "name": "Chance喵",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/32PdCrddPfk/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "32PdCrddPfk",
      "title": "斗鱼 Chance喵 2022 04 04 摩托摇"
    },
    {
      "source": "youtube",
      "vid": "Rp9PvjN67FQ",
      "title": "搬运 | 斗鱼 | Chance喵 | 舞蹈 |"
    },
    {
      "source": "youtube",
      "vid": "cTXh6Ak5YUQ",
      "title": "斗鱼Chance喵"
    },
    {
      "source": "youtube",
      "vid": "tE8S5F5rn_M",
      "title": "ф國紅亼【斗鱼 Chance喵】精彩热舞 2019 09 14 10 50 00 440"
    },
    {
      "source": "youtube",
      "vid": "dU5F2iywr5s",
      "title": "ф國紅亼【斗鱼 Chance喵】精彩热舞 2019 09 14 10 35 20 607"
    },
    {
      "source": "youtube",
      "vid": "qORaNsmJs9w",
      "title": "【直播跳舞】【Chance喵】【表情x誘惑x性感x慢搖x背心x短褲】【斗鱼】- China    Sexy Dancing Live"
    },
    {
      "source": "youtube",
      "vid": "l9v5FytYQ9g",
      "title": "【修復聲畫同步】【直播跳舞】【Chance喵】【片尾高能】【表情x舌頭xQ彈x秀腿x性感x動感光波x刷玻璃】【斗鱼】- China    Sexy Dancing Live"
    },
    {
      "source": "youtube",
      "vid": "DyfQvCV-Q2k",
      "title": "Chance喵🐈崁上小尾巴，乖乖喵就不看了？！│斗鱼舞蹈│电报有最新合集"
    },
    {
      "source": "youtube",
      "vid": "jpzVh5bX8aw",
      "title": "ф國紅亼【斗鱼 Chance喵】精彩热舞 2019 09 14 10 40 37 279"
    },
    {
      "source": "youtube",
      "vid": "mOVTGCfmJYc",
      "title": "斗鱼douyu Chance喵 20200913"
    },
    {
      "source": "youtube",
      "vid": "OsRO_YVZCDY",
      "title": "斗鱼douyu Chance喵 20200515"
    },
    {
      "source": "youtube",
      "vid": "ee_Zrn9oLos",
      "title": "斗鱼 Chance喵"
    },
    {
      "source": "youtube",
      "vid": "AHj8CZgSFRI",
      "title": "斗鱼douyu Chance喵 20200823"
    },
    {
      "source": "youtube",
      "vid": "AhrhFdaGeYI",
      "title": "斗鱼douyu Chance喵 20210603"
    },
    {
      "source": "youtube",
      "vid": "SVKAqXwY9l4",
      "title": "斗鱼douyu Chance喵 20200506"
    },
    {
      "source": "youtube",
      "vid": "YFXk9mI9d4I",
      "title": "斗鱼 Chance喵 二宝很Q弹谢谢~ 20210909 Trim1"
    },
    {
      "source": "youtube",
      "vid": "NQMM8yADH2w",
      "title": "斗鱼douyu Chance喵 20200520"
    },
    {
      "source": "youtube",
      "vid": "LhGjdBYPFCw",
      "title": "斗鱼douyu Chance喵 20200707"
    },
    {
      "source": "youtube",
      "vid": "p63x2dyIGfI",
      "title": "斗鱼douyu Chance喵 20200429"
    },
    {
      "source": "youtube",
      "vid": "fDPIRfqACmc",
      "title": "斗鱼douyu Chance喵 20220701"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "Chance喵",
    "斗鱼"
  ]
},
{
  "id": "vivi小小酥",
  "name": "vivi小小酥",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/sqOkra3rIhw/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "sqOkra3rIhw",
      "title": "20230505-2309-vivi小小酥-十点多见～～"
    },
    {
      "source": "youtube",
      "vid": "DQSd0TKwIWo",
      "title": "斗鱼douyu vivi小小酥 20240509"
    },
    {
      "source": "youtube",
      "vid": "6ZjNDHzQCzE",
      "title": "斗鱼douyu VIVI小小酥 20220616"
    },
    {
      "source": "youtube",
      "vid": "5kwrEjb1QFk",
      "title": "斗鱼VIVI小小酥开叉旗袍痛苦面具韩国表情舞"
    },
    {
      "source": "youtube",
      "vid": "mNpVBLxisfM",
      "title": "斗鱼 vivi小小酥 2025 03 03 180453"
    },
    {
      "source": "youtube",
      "vid": "eYrOtmPogfQ",
      "title": "斗鱼douyu VIVI小小酥 20221117"
    },
    {
      "source": "youtube",
      "vid": "ltBbiC93B44",
      "title": "斗鱼douyu VIVI小小酥 20230420"
    },
    {
      "source": "youtube",
      "vid": "-o8P9sVhVKE",
      "title": "斗鱼douyu VIVI小小酥 20200302"
    },
    {
      "source": "youtube",
      "vid": "dJIoD0UNpKQ",
      "title": "斗鱼douyu VIVI小小酥 20211227"
    },
    {
      "source": "youtube",
      "vid": "7oxUOSf1NAI",
      "title": "斗鱼douyu VIVI小小酥 20200305"
    },
    {
      "source": "youtube",
      "vid": "6FBrjU3-skU",
      "title": "斗鱼douyu vivi小小酥 20240502"
    },
    {
      "source": "youtube",
      "vid": "76iESxQfBsE",
      "title": "斗鱼douyu VIVI小小酥 20221215"
    },
    {
      "source": "youtube",
      "vid": "gMaigdNvOww",
      "title": "斗鱼douyu VIVI小小酥 20230529"
    },
    {
      "source": "youtube",
      "vid": "FswdhxeTslk",
      "title": "斗鱼douyu VIVI小小酥 20220609"
    },
    {
      "source": "youtube",
      "vid": "M50-Pbdlipg",
      "title": "斗鱼douyu VIVI小小酥 20230224"
    },
    {
      "source": "youtube",
      "vid": "PlXb29IsbJE",
      "title": "斗鱼douyu VIVI小小酥 20230310"
    },
    {
      "source": "youtube",
      "vid": "l9Zd0robFtg",
      "title": "斗鱼douyu VIVI小小酥 20220918"
    },
    {
      "source": "youtube",
      "vid": "KyoffFqPQ_w",
      "title": "斗鱼douyu VIVI小小酥 202303126"
    },
    {
      "source": "youtube",
      "vid": "1dHJSYC7R20",
      "title": "斗鱼douyu VIVI小小酥 20220914"
    },
    {
      "source": "youtube",
      "vid": "baUOqc__6n4",
      "title": "斗鱼douyu VIVI小小酥 20220706"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "vivi小小酥",
    "斗鱼"
  ]
},
{
  "id": "小酒窝翁馨",
  "name": "小酒窝翁馨",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/CyrEkfLHWCY/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "CyrEkfLHWCY",
      "title": "【虎牙、小酒窝翁馨】无视超管，抖胸，娇喘，舔话筒，要素拉满了。"
    },
    {
      "source": "youtube",
      "vid": "dId9Fg8VTTc",
      "title": "虎牙 小酒窝翁馨 小号开大"
    },
    {
      "source": "youtube",
      "vid": "Xk8TeeE0dRk",
      "title": "虎牙 小酒窝翁馨  肥臀巨乳 丁字裤骚舞"
    },
    {
      "source": "youtube",
      "vid": "Nqy3BhXQhmk",
      "title": "【虎牙、小酒窝翁馨】波涛汹涌，男友视角，捧起巨乳给你看。"
    },
    {
      "source": "youtube",
      "vid": "i7SICkldAWQ",
      "title": "小酒窝翁馨（飞机群t.me/my_channel_2003）"
    },
    {
      "source": "youtube",
      "vid": "eYx2Va0_hlU",
      "title": "【虎牙、小酒窝翁馨】男友视角，捧起巨乳给你看。"
    },
    {
      "source": "youtube",
      "vid": "mwk6sYlALfU",
      "title": "小酒窝翁馨"
    },
    {
      "source": "youtube",
      "vid": "C10csIrD2H8",
      "title": "斗鱼小酒窝翁馨—AG杯舞蹈"
    },
    {
      "source": "youtube",
      "vid": "lKFz6CXnPDM",
      "title": "虎牙  小酒窝翁馨 性感热舞"
    },
    {
      "source": "youtube",
      "vid": "y-j5MVvbJ7g",
      "title": "小酒窝翁馨（飞机群t.me/my_channel_2003）"
    },
    {
      "source": "youtube",
      "vid": "pPd6qDzkVeU",
      "title": "【虎牙、小酒窝翁馨】娇喘呻吟，小酒窝翁馨：看我这副骚样。"
    },
    {
      "source": "youtube",
      "vid": "gUdPzdotrSg",
      "title": "小酒窝翁馨（飞机群t.me/my_channel_2003）"
    },
    {
      "source": "youtube",
      "vid": "FkK1nduR9TE",
      "title": "虎牙 小酒窝翁馨 感谢大雄永远的神 202612242142"
    },
    {
      "source": "youtube",
      "vid": "vH_Mksl-TGw",
      "title": "20230720-2147-小酒窝翁馨-好好健身，好好生活"
    },
    {
      "source": "youtube",
      "vid": "KoJIl3ev0OE",
      "title": "虎牙 小酒窝翁馨 完整版电报频道@qiqisvip77"
    },
    {
      "source": "youtube",
      "vid": "x1GWRmoS8-s",
      "title": "斗鱼 小酒窝翁馨 完整版电报频道@qiqisvip77"
    },
    {
      "source": "youtube",
      "vid": "qpLvLHi9e60",
      "title": "虎牙 小酒窝翁馨 健身丶游戏丶舞蹈 202610122111"
    },
    {
      "source": "youtube",
      "vid": "3__kIPYXEaE",
      "title": "直播 蓝光8M 小酒窝翁馨 156843 马上就来 2026 12 04 21 52 20261204215330 02"
    },
    {
      "source": "youtube",
      "vid": "THP6MJ2UNpc",
      "title": "小酒窝翁馨 2026 07 23 23 26 91 5min 7"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "小酒窝翁馨",
    "斗鱼"
  ]
},
{
  "id": "惹妹Libra",
  "name": "惹妹Libra",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/E86rPk57ulY/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "E86rPk57ulY",
      "title": "惹妹Libra 黑红交织的暗夜魅惑"
    },
    {
      "source": "youtube",
      "vid": "GBHX_pApkA8",
      "title": "惹妹Libra 2026 03 07 054110 002"
    },
    {
      "source": "youtube",
      "vid": "P4LF_elr6oU",
      "title": "惹妹Libra 2026 11 12 105839 00 00 25 324 00 06 40 560"
    },
    {
      "source": "youtube",
      "vid": "TqUi7vPgeWQ",
      "title": "惹妹Libra——Putcha"
    },
    {
      "source": "youtube",
      "vid": "c9w9PZasXoQ",
      "title": "惹妹Libra 03 天秤 唱跳主播~ 20251008085231 01 01 05 37 289"
    },
    {
      "source": "youtube",
      "vid": "y_ibHfRi6hM",
      "title": "惹妹Libra 2025 11 16 124152 003"
    },
    {
      "source": "youtube",
      "vid": "9VN9WRlgS80",
      "title": "惹妹Libra 从锁骨到大腿"
    },
    {
      "source": "youtube",
      "vid": "UOUrhJWur4M",
      "title": "斗鱼 惹妹Libra抹油"
    },
    {
      "source": "youtube",
      "vid": "7S8F03-HPO8",
      "title": "[惹妹Libra] |美女|热舞|20261230"
    },
    {
      "source": "youtube",
      "vid": "yXJ67LwGCE0",
      "title": "惹妹Libra 2026 09 24 051008 002"
    },
    {
      "source": "youtube",
      "vid": "ctmYbtM292U",
      "title": "Sexy Love——惹妹Libra"
    },
    {
      "source": "youtube",
      "vid": "HfMAIzmMJ4E",
      "title": "惹妹Libra 2026 12 25 100330 002"
    },
    {
      "source": "youtube",
      "vid": "Riimo1TI4fI",
      "title": "小号[惹妹Libra] |美女|热舞|20261229"
    },
    {
      "source": "youtube",
      "vid": "C0-Rs5xo4bM",
      "title": "惹妹Libra——大威天龙"
    },
    {
      "source": "youtube",
      "vid": "nP4VEcRaxdk",
      "title": "惹妹Libra"
    },
    {
      "source": "youtube",
      "vid": "3y5iKqqOSe8",
      "title": "Yamete Kudasai +大威天龙——惹妹Libra"
    },
    {
      "source": "youtube",
      "vid": "1lspYZdTaTA",
      "title": "惹妹Libra——Aliens"
    },
    {
      "source": "youtube",
      "vid": "JujU3KudFVA",
      "title": "惹妹Libra——Show It 2 Me"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "惹妹Libra",
    "斗鱼"
  ]
},
{
  "id": "十二Fairy",
  "name": "十二Fairy",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/ZvYC0l02yVg/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "ZvYC0l02yVg",
      "title": "#斗鱼 #十二Fairy 2"
    },
    {
      "source": "youtube",
      "vid": "dlGsLNm9Qwg",
      "title": "十二Fairy 2026 08 18 19 34 35斗鱼没有爱看跳舞的嘛？斗鱼"
    },
    {
      "source": "youtube",
      "vid": "xdxnDeut9e4",
      "title": "#斗鱼 #十二Fairy 20260926 22 0005"
    },
    {
      "source": "youtube",
      "vid": "li31G433Auk",
      "title": "【奶心】斗鱼 十二Fairy  2025-12-29  #主播  #斗鱼  #sexy  #dance"
    },
    {
      "source": "youtube",
      "vid": "gAFq9UWo9-w",
      "title": "#斗鱼 #十二Fairy 30"
    },
    {
      "source": "youtube",
      "vid": "9HxHoVYWiKA",
      "title": "十二Fairy 25年5月 22"
    },
    {
      "source": "youtube",
      "vid": "7kCDXLA9Qy4",
      "title": "十二Fairy 2026 08 15 21 26 32 斗鱼没有爱看跳舞的嘛？ 5144740"
    },
    {
      "source": "youtube",
      "vid": "wAwjucdurF8",
      "title": "2025 05 09 22 58 27十二Fairy斗鱼必看榜单~5144740"
    },
    {
      "source": "youtube",
      "vid": "kuRBrQLS1kg",
      "title": "十二Fairy 25年8月 4"
    },
    {
      "source": "youtube",
      "vid": "t_hwL1PgYdg",
      "title": "Flowing Light Fairy Glow Umbrella&Frost Crystal Fa #pvz #休闲游戏 #plantsvszombies"
    },
    {
      "source": "youtube",
      "vid": "f6ASN0_9zUY",
      "title": "20261221更新说明 所有斗鱼主播舞蹈视频下载 看置顶说明或者评论 十二Fairy"
    },
    {
      "source": "youtube",
      "vid": "64k5AXq8DIk",
      "title": "Xiao Yan meets the little medical fairy again~#fightsbreaksphere # #玄幻小说 #斗破苍穹#萧炎~#萧炎#btth  #玄幻小说"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "十二Fairy",
    "斗鱼"
  ]
},
{
  "id": "仙呗",
  "name": "仙呗",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/1MNvUV7NH1I/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "1MNvUV7NH1I",
      "title": "20260929更新说明 所有斗鱼主播舞蹈视频下载 看置顶说明或者评论    仙呗呗丶"
    },
    {
      "source": "youtube",
      "vid": "TPLORZfwKIc",
      "title": "#斗鱼 #仙呗 @jururewu 20261102 20 0002"
    },
    {
      "source": "youtube",
      "vid": "iKDCwl6bhyk",
      "title": "仙呗 精选舞蹈合集2 7"
    },
    {
      "source": "youtube",
      "vid": "cZnnhFrQ3SA",
      "title": "仙呗 精选舞蹈合集！ 28"
    },
    {
      "source": "youtube",
      "vid": "66CH7oiHsY8",
      "title": "仙呗 精选舞蹈合集！ 30"
    },
    {
      "source": "youtube",
      "vid": "mGK_HomQ1fs",
      "title": "仙呗 精选舞蹈合集2 8"
    },
    {
      "source": "youtube",
      "vid": "u1bovO3bOFo",
      "title": "仙呗 精选舞蹈合集3 21"
    },
    {
      "source": "youtube",
      "vid": "l3s0bBV2_sg",
      "title": "仙呗 精选舞蹈合集2 36"
    },
    {
      "source": "youtube",
      "vid": "IF5SYRCqGUw",
      "title": "仙呗 精选舞蹈合集！ 29"
    },
    {
      "source": "youtube",
      "vid": "QlQsMOOIEak",
      "title": "仙呗 精选舞蹈合集！ 25"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "仙呗",
    "斗鱼"
  ]
},
{
  "id": "徐宅宅",
  "name": "徐宅宅",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/oc-RJ7gLhkg/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "oc-RJ7gLhkg",
      "title": "斗鱼douyu 徐宅宅L 20240206"
    },
    {
      "source": "youtube",
      "vid": "VgR6yKsJPg0",
      "title": "【互动  上手】斗鱼  徐宅宅L  2025-11-09   #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "S3QL20nhq10",
      "title": "【有点震】斗鱼  徐宅宅L  2025-07-09 【完整互动可私】   #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "lAk7dK1VlBA",
      "title": "【和服 duang】斗鱼 徐宅宅L  2025-10-27 【完整互动可私】 #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "Ul-sSk5kZ8U",
      "title": "[4K][修复][横屏]斗鱼 徐宅宅 250719"
    },
    {
      "source": "youtube",
      "vid": "99Ic4QRKd-o",
      "title": "【互动  duang】斗鱼  徐宅宅L  2025-11-07 【完整互动可私】   #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "rldNWA9QUSg",
      "title": "【好看】斗鱼  徐宅宅L  2025-12-05 【完整互动可私】 #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "W4YDuSF96AE",
      "title": "斗鱼 徐宅宅 1080p"
    },
    {
      "source": "youtube",
      "vid": "uYKepfO8hro",
      "title": "【热舞 和服】斗鱼 徐宅宅L  2025-10-27 【完整舞蹈共7v可私】 #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "B5mPNmsk_AU",
      "title": "【软软】斗鱼  徐宅宅L  2025-07-10 【完整互动可私】   #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "W0iyY74h2xw",
      "title": "斗鱼douyu 徐宅宅L 20230509"
    },
    {
      "source": "youtube",
      "vid": "79y2Y7ewVXk",
      "title": "斗鱼douyu 徐宅宅L 20230803"
    },
    {
      "source": "youtube",
      "vid": "L4fBdQpVdng",
      "title": "【和服 展示】斗鱼 徐宅宅L  2025-10-27 【完整互动可私】 #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "wWeUpM6mA7Y",
      "title": "【热舞 和服】斗鱼 徐宅宅L  2025-10-27 【完整舞蹈共7v可私】 #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "K4Ogbn0KE0g",
      "title": "【徐宅宅】 斗鱼tv 直播热舞 2024/04/07"
    },
    {
      "source": "youtube",
      "vid": "DKhWeQOfvT0",
      "title": "斗鱼 | 徐宅宅 | 舞蹈 | 混剪"
    },
    {
      "source": "youtube",
      "vid": "t5Esg9Z7y9g",
      "title": "Dance // BJ 徐宅宅 斗鱼 sexy dance remix // Sexy dance 200"
    },
    {
      "source": "youtube",
      "vid": "Z6WPbjBRPWU",
      "title": "【好展示】斗鱼  徐宅宅L  2025-07-24 【想看更多可私】   #主播  #斗鱼  #sexy  #徐宅宅"
    },
    {
      "source": "youtube",
      "vid": "LDjpZDLunfI",
      "title": "斗鱼douyu 徐宅宅L 20240313"
    },
    {
      "source": "youtube",
      "vid": "5oPc95b3Tho",
      "title": "每日更新-斗鱼徐宅宅20251209"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "徐宅宅",
    "斗鱼"
  ]
},
{
  "id": "小冉冉y",
  "name": "小冉冉y",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/Nh1WJ7p7kfE/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "Nh1WJ7p7kfE",
      "title": "斗鱼 小冉冉y 2025-10-24"
    },
    {
      "source": "youtube",
      "vid": "RgLUX4MxUSg",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪"
    },
    {
      "source": "youtube",
      "vid": "wQu1BhIVAsQ",
      "title": "小冉冉y 2026 08 20 01 41 05 斗鱼"
    },
    {
      "source": "youtube",
      "vid": "2SEazzeWmB4",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪"
    },
    {
      "source": "youtube",
      "vid": "YgzShJ8OqG4",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪"
    },
    {
      "source": "youtube",
      "vid": "QJU6cDwNx2U",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "f_B12E0CLXU",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "Uo8nKkHUSC8",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "kMNqTfqrJoc",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "N6iWZWrqyqA",
      "title": "斗鱼 小冉冉y 2026 01 27 173719 001"
    },
    {
      "source": "youtube",
      "vid": "It_GjHa9sqc",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "eSA9pnIN0_A",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "IcLsdbcIffU",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "XhtGQLm-FO0",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "JtgDKUCyoGc",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "l6qDt8O7ioI",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "cwKmpq_samU",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "XLmGzYNPPgA",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "f4egY2EalIo",
      "title": "斗鱼 | 小冉冉y | 舞蹈 | 混剪 | 直播"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "小冉冉y",
    "斗鱼"
  ]
},
{
  "id": "呆谜兔",
  "name": "呆谜兔",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/u758jSHXYqw/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "u758jSHXYqw",
      "title": "呆谜兔 2025 10 27 00 51 20 在东北卖萌被打掉门牙"
    },
    {
      "source": "youtube",
      "vid": "Ou7hAiEQ18M",
      "title": "呆谜兔 2026 08 20 150054 002"
    },
    {
      "source": "youtube",
      "vid": "p9SAX9hWN5s",
      "title": "斗鱼 呆谜兔 2025 11 29 212639 001"
    },
    {
      "source": "youtube",
      "vid": "j7EgJFhK6uk",
      "title": "斗鱼 呆谜兔 2026 02 20 141901"
    },
    {
      "source": "youtube",
      "vid": "DzanyItVL1k",
      "title": "斗鱼 呆谜兔 2025 12 25 222254"
    },
    {
      "source": "youtube",
      "vid": "pdwP466Xnfw",
      "title": "斗鱼 呆谜兔 251027 性感热舞"
    },
    {
      "source": "youtube",
      "vid": "EY525TMSZZk",
      "title": "呆谜兔 2026 09 20 19 49 25 斗鱼"
    },
    {
      "source": "youtube",
      "vid": "BsByzN_s10c",
      "title": "【呆谜兔】斗鱼 | 舞蹈 | 混剪 | 直播"
    },
    {
      "source": "youtube",
      "vid": "QTlrbsxPJ0E",
      "title": "呆谜兔 斗鱼 2025 10 24"
    },
    {
      "source": "youtube",
      "vid": "zTKGqMaGLd4",
      "title": "2025 10 29 21 46 28呆谜兔在东北卖萌被打掉门牙"
    },
    {
      "source": "youtube",
      "vid": "JttOAKSSScU",
      "title": "[2026.12.04] 斗鱼: 呆谜兔 Tool"
    },
    {
      "source": "youtube",
      "vid": "l1HA_VJX1MA",
      "title": "20261108更新说明 所有斗鱼主播舞蹈视频下载 看置顶说明或者评论 呆谜兔"
    },
    {
      "source": "youtube",
      "vid": "xtWD1rFg_8c",
      "title": "呆谜兔 2026 05 13 153646 002"
    },
    {
      "source": "youtube",
      "vid": "rm252JLse48",
      "title": "呆谜兔 2026 08 12 21 12 32会有一个人为找我而来 斗鱼"
    },
    {
      "source": "youtube",
      "vid": "gKqvvpVUl14",
      "title": "[2026.11.01] 斗鱼: 呆谜兔 Where's Billy?"
    },
    {
      "source": "youtube",
      "vid": "wmzyU9hnfws",
      "title": "[2026.08.12] 斗鱼: 呆谜兔 Love Options"
    },
    {
      "source": "youtube",
      "vid": "yJtL7MGLiJs",
      "title": "呆谜兔 2025 12 08 153646 001"
    },
    {
      "source": "youtube",
      "vid": "Er7l65lfYck",
      "title": "[2026.08.12] 斗鱼: 呆谜兔 Gentleman"
    },
    {
      "source": "youtube",
      "vid": "TZIMxf-HXUw",
      "title": "斗鱼呆谜兔 20251029223421 001"
    },
    {
      "source": "youtube",
      "vid": "IoOHYazlL_M",
      "title": "[2025.03.05] 斗鱼: 呆谜兔 Zero Two (So Kawaiina)"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "呆谜兔",
    "斗鱼"
  ]
},
{
  "id": "小悦光",
  "name": "小悦光",
  "platform": "斗鱼",
  "archives": 0,
  "avatar": "https://i.ytimg.com/vi/FA5QcEdRdEA/hqdefault.jpg",
  "clips": [
    {
      "source": "youtube",
      "vid": "FA5QcEdRdEA",
      "title": "斗鱼 小悦光 20260531 小号未剪辑完整版"
    },
    {
      "source": "youtube",
      "vid": "ybw_dOFZ-Ko",
      "title": "斗鱼小悦光-小号"
    },
    {
      "source": "youtube",
      "vid": "quXqBLlNPDs",
      "title": "斗鱼 小悦光 20260531 大号小号跳舞剪辑版合集"
    },
    {
      "source": "youtube",
      "vid": "YUAaKTkg5Pc",
      "title": "每日更新-斗鱼 小悦光-20261015"
    },
    {
      "source": "youtube",
      "vid": "umY2-dGJUpI",
      "title": "斗鱼 小悦光 20260316 未剪辑版"
    },
    {
      "source": "youtube",
      "vid": "lH8MvtXaptI",
      "title": "斗鱼 小悦光 20260111"
    },
    {
      "source": "youtube",
      "vid": "ljv2hrUpHvo",
      "title": "【斗鱼、小悦光】无视超管，小悦光性感热舞动感光波。"
    },
    {
      "source": "youtube",
      "vid": "smzOwpYbF5k",
      "title": "斗鱼 小悦光 20260322 未剪辑版"
    },
    {
      "source": "youtube",
      "vid": "eHH7U1EceJA",
      "title": "斗鱼美女主播小悦光韩舞热舞Fire，小悦光的身材太棒了！"
    },
    {
      "source": "youtube",
      "vid": "gjTgB7uLKsM",
      "title": "斗鱼 小悦光 20260317 完整版"
    },
    {
      "source": "youtube",
      "vid": "EwP78kt2Bxk",
      "title": "斗鱼 小悦光 20260519 未剪辑完整版"
    },
    {
      "source": "youtube",
      "vid": "Rx4Jv97WGTo",
      "title": "【斗鱼】小悦光 性感热裤，极限骚舞！"
    },
    {
      "source": "youtube",
      "vid": "3bpGEdB6vkM",
      "title": "斗鱼 小悦光 20260409 Part4"
    },
    {
      "source": "youtube",
      "vid": "Ibeq5_3Y0j4",
      "title": "斗鱼 小悦光 20260301 未剪辑版"
    },
    {
      "source": "youtube",
      "vid": "qEgnPMXL2as",
      "title": "斗鱼 小悦光 20260319 跳舞剪辑版"
    },
    {
      "source": "youtube",
      "vid": "mAKsWtfeisg",
      "title": "斗鱼 小悦光 20260320 未剪辑完整版"
    },
    {
      "source": "youtube",
      "vid": "k5vfCu8xNyM",
      "title": "斗鱼谁的小棉袄，小悦光  20240607"
    },
    {
      "source": "youtube",
      "vid": "vRjlOlyLbDo",
      "title": "斗鱼 小悦光 20260219"
    },
    {
      "source": "youtube",
      "vid": "cPg0Ud8C4AI",
      "title": "斗鱼 小悦光 20260224 未剪辑版"
    }
  ],
  "dates": [],
  "tags": [
    "BJ",
    "国产",
    "小悦光",
    "斗鱼"
  ]
}
];

/** 电报公开频道卡片：频道关了公开预览、无法内嵌播放，只做卡片跳转 t.me，不抓取不转存内容 */
export interface TgChannel {
  name: string;
  subs: string;
  url: string;
  tag: 'BJ';
}

export const TG_CHANNELS: TgChannel[] = [
  { name: 'GirlTV - BJ Korean Dance', subs: '2246', url: 'https://t.me/girltv1', tag: 'BJ' },
  { name: '韩国bj主播直播抖音裸舞', subs: '197488', url: 'https://t.me/bjvip', tag: 'BJ' },
  { name: '韩舞裸舞 Pandatv Sooptv', subs: '13792', url: 'https://t.me/kbjcut1', tag: 'BJ' },
  { name: '韩国BJ直播/国产热舞/模特福利', subs: '126216', url: 'https://t.me/kbjshow', tag: 'BJ' },
  { name: 'Fade BJ', subs: '4891', url: 'https://t.me/Fade1339', tag: 'BJ' },
  { name: '韩国主播 Fade-BJ(1)', subs: '14058', url: 'https://t.me/Fade1099', tag: 'BJ' },
  { name: '韩国直播 Korean BJ', subs: '51191', url: 'https://t.me/koreanbjclip', tag: 'BJ' },
  { name: 'Love舞社', subs: '45155', url: 'https://t.me/Lovewu1', tag: 'BJ' },
  { name: '直播錄製 KBJ dance', subs: '19832', url: 'https://t.me/kbj1024', tag: 'BJ' },
];
