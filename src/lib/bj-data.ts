/**
 * BJ 切片数据：主播名单来自 kkakd.com 韩舞归档（ID / 中文名 / 平台 / 日期档）。
 * 切片全部站内内嵌播放，来源 youtube / soop 官网 VOD（B站切片因打码已全部移除），
 * 页面不留任何外站跳转链接。avatar 为主播本人真人照片（kkakd 主播封面等），
 * 空字符串时页面用首字母占位。tags 可覆盖默认标签 ['BJ', 主播名, 平台]，
 * ASMR 合集为独立分类，只带 #ASMR/#合集，不挂在 #BJ 下。
 * 更新方法：改 BJ_STREAMERS 数组后重新部署。
 */

export interface BjClip {
  source: 'youtube' | 'soop';
  /** youtube=视频ID，soop=VOD数字ID */
  vid: string;
  title: string;
}

export interface BjStreamer {
  id: string;
  name: string;
  platform: 'SOOP' | 'PandaTV' | 'Twitch' | '合集';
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
        "vid": "C1YyFWRg6nU",
        "title": "바카스(bks1004) 261125 dance"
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
        "vid": "pAVviimEkas",
        "title": "韩国主播热舞 #巴卡斯 #바카스♥️ #bks1004"
      },
      {
        "source": "youtube",
        "vid": "jCYTs7ppeNg",
        "title": "bks1004 259887424 바카스♥ 20240324200451 1 12 大摆锤"
      },
      {
        "source": "youtube",
        "vid": "xAr9GCDa2IA",
        "title": "Korean BJ Dance BJ bks1004 바카스♥ | AfreecaTV PandaTV | sexy bj dance"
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
        "vid": "6LNVn822YD8",
        "title": "KBJ 20000song"
      },
      {
        "source": "youtube",
        "vid": "ocSo-2KqNJk",
        "title": "2023 09 24 00 02 56   20000song   BJ 이만송   SKBJ"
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
        "vid": "RoN7xKjf8PI",
        "title": "BJ서윤슬@ (dbstmf3497) - Sexy Twerking Dance 트워킹 [1080p HD]"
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
        "vid": "T7ieM1UkmU0",
        "title": "BJ서윤슬@ (dbstmf3497) - Sexy Dance E:ku 이쿠욧"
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
        "vid": "8YoZ34oCCQs",
        "title": "🔥    塔妮  流行舞蹈、青春、活力、韵律#热舞#hotdance#绅士"
      },
      {
        "source": "youtube",
        "vid": "LeOq_z-txrg",
        "title": "塔妮 黑丝 热舞"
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
        "vid": "8oZzmRQj9k4",
        "title": "【北京星舞团】柳智敏 认哥 Bola Rebola原版编舞镜面分解，慢速教学，喜欢的可以一起学起来哦！"
      },
      {
        "source": "youtube",
        "vid": "RPT5aRTVRVU",
        "title": "NANCY甜甜老师💫MV DANCE课堂视频 🎵：KARINA（aespa） - UP#SDT_Dance #舞蹈课堂随拍 #dancecover #柳智敏 #"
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
        "vid": "9ve1nyG7xAs",
        "title": "KBJ BJ햄찡 [gusdk2362] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "iPC-MYavn84",
        "title": "BJ햄찡 (gusdk2362) Dance #27"
      },
      {
        "source": "youtube",
        "vid": "tcdttrn9QSs",
        "title": "KoreanBJ Afreecatv VOD 15 Korean BJ햄찡 gusdk2362 Sexy Dance"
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
        "vid": "LJoaY0aDgVA",
        "title": "Korean BJ햄찡 (gusdk2362) 💗 - 덜덜덜(DDD) Cover"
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
        "vid": "YmN8guRoVdI",
        "title": "啊~BJ gusdk2362 #黑珍"
      },
      {
        "source": "youtube",
        "vid": "UbgCrRnnJgs",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "paDmMpoAz5I",
        "title": "Korean BJ sexy dance | BJ햄찡Haemjjing(gusdk2362)黑珍 (14)"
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
        "vid": "FCLJoVj3D5U",
        "title": "러아(smmms2002) 261208 dance"
      },
      {
        "source": "youtube",
        "vid": "7u8FaM-GGaw",
        "title": "kbj smmms2002-2026-10-21-5"
      },
      {
        "source": "youtube",
        "vid": "cuRvGn5awcU",
        "title": "KBJ BEST - smmms2002 Dance"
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
        "vid": "FX-3LPbRx2E",
        "title": "kbj smmms2002-2026-10-21-4"
      },
      {
        "source": "youtube",
        "vid": "cD0Xmu-pQfE",
        "title": "【smmms2002】 可爱女友的手冲教学 /热舞合集/抖胸合集/afreecatv/bj乐啊"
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
        "vid": "u4LBfMueZps",
        "title": "EUNYOUNG1238 Korean Models' Hot Dance Highlights | Part09"
      },
      {
        "source": "youtube",
        "vid": "fTngAuYbblk",
        "title": "eunyoung1238 07/10/2026 02 0009"
      },
      {
        "source": "youtube",
        "vid": "AfshajnJKTs",
        "title": "그릴래영 (eunyoung1238) Dance Compilation 2026-06-07"
      },
      {
        "source": "youtube",
        "vid": "jCYYdS-kLOg",
        "title": "EUNYOUNG1238 Korean Models Hot 🥵 Dance Highlights | EUNYOUNG1238 Korean Models H"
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
        "vid": "qphc-PRb0K4",
        "title": "그릴래영 (eunyoung1238)"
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
    "name": "艾莉",
    "platform": "PandaTV",
    "archives": 3,
    "clips": [
      {
        "source": "youtube",
        "vid": "Pm1U8KqLzcM",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 09 06 4"
      },
      {
        "source": "youtube",
        "vid": "CJ760a7DZgw",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 09 16 1"
      },
      {
        "source": "youtube",
        "vid": "548MdLEsGYI",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 09 02 1"
      },
      {
        "source": "youtube",
        "vid": "RjExjQIpX5A",
        "title": "【性感熱舞】斗鱼   Alice艾莉思  2019 09 20 6"
      },
      {
        "source": "youtube",
        "vid": "8XIs49PXfEk",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 09 17 3"
      },
      {
        "source": "youtube",
        "vid": "aZERne9qqVE",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 08 30 12"
      },
      {
        "source": "youtube",
        "vid": "OTKZl6rzYKA",
        "title": "艾莉絲-No.146_香肩短裙性感熱舞_超級大頭目_20081230.mp4"
      },
      {
        "source": "youtube",
        "vid": "CoqgPdIK0-M",
        "title": "【性感熱舞】斗鱼  Alice艾莉思  2019 09 18 4"
      },
      {
        "source": "youtube",
        "vid": "Ka0yNnSHHUw",
        "title": "090711 週日大精采 － 艾莉絲熱舞  一刀未剪"
      },
      {
        "source": "youtube",
        "vid": "kJqH-eQ2J9w",
        "title": "20120606 第16屆世新熱舞期末舞展【艾莉絲夢遊之境】- Hiphop老人+陳涵舞"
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
        "vid": "AHS_-xcnBEU",
        "title": "mooyoo"
      },
      {
        "source": "youtube",
        "vid": "U_1wpXfKqoI",
        "title": "Mooyoo MilkKim — Whistle Dance"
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
        "vid": "BGOMMlK8Ijc",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 9 15  알려줄게 feat  설지안〉"
      },
      {
        "source": "youtube",
        "vid": "3ZMfuX1_9gI",
        "title": "dlswldus107 26.11.11"
      },
      {
        "source": "youtube",
        "vid": "6aNB9fMuHYI",
        "title": "《4K》  KBJ dlswldus107 인지연JYEON dance   〈Live Date 2026 8 19  SUN OR SUCK〉"
      },
      {
        "source": "youtube",
        "vid": "DqROiuAc0L8",
        "title": "【色狗嗅韓妞】KBJ｜防禦力全面歸零！dlswldus107 火辣高腰丹寧短褲配吊帶，重力壓迫炸裂！極致視角直擊魅力暴走瞬間！ #SOOPTV #KBJ #so"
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
        "vid": "m2QU_3rlnLw",
        "title": "KBJ Dance crazycatsss #01 | what took you so long (STAGE)"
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
        "vid": "u7xhh5hbPwA",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 3"
      },
      {
        "source": "youtube",
        "vid": "62SJtgeHleo",
        "title": "kbj feel0100 - l1nk in b1o"
      },
      {
        "source": "youtube",
        "vid": "ux9To9DNgtM",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 6"
      },
      {
        "source": "youtube",
        "vid": "t5-Z5gVCbyE",
        "title": "feel0100  海量主播录屏 请看简介，会员裙尺度更大更多，韩国主播都有录屏更新，"
      },
      {
        "source": "youtube",
        "vid": "ZkVZv_8ebjw",
        "title": "Korean BJ sexy dance | BJ아리샤阿丽莎Arisha(feel0100) 22"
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
        "vid": "fJu4aRrJaGo",
        "title": "BJ 겨우디 (rlrlvkvk123) - Booty Bounce Twerking 트워킹"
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
        "vid": "nwYs5-0bCVI",
        "title": "rlrlvkvk123  Winter kyul365 冬天 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ "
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
        "vid": "-uyX01kyM-g",
        "title": "kbj 민지유 alswl2208 sexydance"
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
        "vid": "y5lPlr3qC-0",
        "title": "KBJ  도라미   navi04  朵拉米    Sexy bandeau dresst 吊带短裙巨乳诱惑 260324"
      },
      {
        "source": "youtube",
        "vid": "aXZWKxOLbZo",
        "title": "류안(navi04) 261115 dance"
      },
      {
        "source": "youtube",
        "vid": "sFVyYp0SVxY",
        "title": "navi04"
      },
      {
        "source": "youtube",
        "vid": "B7LXAqWGRVg",
        "title": "【도라미/混剪】Superstar (ANAKIN Bootleg) ~｜Dolami navi04 朵拉 也拉米｜韩国BJ AfreecaTV｜性感热舞 Se"
      },
      {
        "source": "youtube",
        "vid": "53KH5FARGaw",
        "title": "Korean BJ Navi04 BJ 朵拉 Dancing in White Shorts UnderB0b"
      },
      {
        "source": "youtube",
        "vid": "RUIsyxV63s0",
        "title": "【도라미/混剪】跳个科目三~｜一笑江湖｜Dolami navi04 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy Dance｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "sFn1wz4xAXU",
        "title": "【도라미/混剪】Gambare Gambare Senpai ~｜Dolami navi04 朵拉 也拉米｜韩国BJ AfreecaTV｜性感热舞 Sexy D"
      },
      {
        "source": "youtube",
        "vid": "-muHVMi0iZY",
        "title": "navi04 普拉米 ·  五木花叢 [ soop - twitch - Dance - AfreecTV - KBJ ]"
      },
      {
        "source": "youtube",
        "vid": "gBAJLhaSKR0",
        "title": "AfreecaTV KBJ 도라미♥ | @navi04"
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
        "vid": "NRkeD0IYXPs",
        "title": "Korean Dance Compilation sunaang"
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
        "vid": "f95yj2T17H8",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 6"
      },
      {
        "source": "youtube",
        "vid": "3dPGwpDbUy0",
        "title": "SOOP 서나앙 sunaang dance 하이라이트 4"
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
        "vid": "nxyrc5JqY6k",
        "title": "sjy454562 2026 04 13 4"
      },
      {
        "source": "youtube",
        "vid": "BIHz3G5DJHI",
        "title": "[BJ KR] @sjy454562 예냥이 Motor Motor Hot Dance🔥 "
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
        "vid": "fkWcjd9GWrI",
        "title": "KBJ-lindao3o - 서하빈 Dance (2026.11.07)"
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
        "vid": "qtpDY58-N6I",
        "title": "sooplive 🎵 金艺瑟💗yunhee1222💗깅예솔 🎵 理想型身材 | 跳的真好看 🌟情趣短裙🌟黑丝露臀"
      },
      {
        "source": "youtube",
        "vid": "QpSYd7xDgpM",
        "title": "【깅예솔】Booty Bounce、몸매 Mommae、Redlight #yunhee1222 #yes_top"
      },
      {
        "source": "youtube",
        "vid": "vTlPcpuL2Yw",
        "title": "깅예솔 yunhee1222 20261207 dance2"
      },
      {
        "source": "youtube",
        "vid": "txFE2xIxT5M",
        "title": "KBJ 깅예솔 261017 [yunhee1222]"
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
        "vid": "4lONX21RoOU",
        "title": "깅예솔(yunhee1222) - Superstar [2025.09.06]"
      },
      {
        "source": "youtube",
        "vid": "IKjazTCt6gk",
        "title": "Gye-sol Gung yunhee1222 11/12/2026 dance1"
      },
      {
        "source": "youtube",
        "vid": "gHcVwGVBRwA",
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
        "vid": "uNd8wouPKp0",
        "title": "새봄 (dbzala) 261115 dance"
      },
      {
        "source": "youtube",
        "vid": "XL6g2uV7K5A",
        "title": "Dbzala no music"
      },
      {
        "source": "youtube",
        "vid": "ysW5oKTFJmM",
        "title": "【KBJ】 dbzala♡ #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodcas"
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
        "vid": "7zDo8SXnamY",
        "title": "【KBJ】 dbzala♡  #pandalive   #korean   #dance   #pandaclass  #jcrew  #mscrewpodca"
      },
      {
        "source": "youtube",
        "vid": "ngnwVA3w7Dg",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 深色系高張力舞蹈剪裁！地心引力大挑戰！鏡頭鎖定每一個高能爆發點！ #SOOPTV #KBJ #sooplive #BJ #s"
      },
      {
        "source": "youtube",
        "vid": "Jy5BJbgYSyQ",
        "title": "【KoreanBJ】♡dbzala #pandalive #korean #dance #pandaclass #jcrew #mscrewpodcast"
      },
      {
        "source": "youtube",
        "vid": "dMPz3se7rak",
        "title": "【色狗嗅韓妞】KBJ｜dbzala 金屬鍊比基尼極限高衩！側腰全空防禦力直接歸零 #SOOPTV #KBJ #sooplive #BJ #soop #soopk"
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
        "vid": "KUH71GgzpJ4",
        "title": "BJ단하나 (kxxm1uu) - Sexy Twerking Dance 트워킹"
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
        "vid": "HeM_lg1LFrY",
        "title": "sexy korean bj 한빛 gksapdlf 25 04 25"
      },
      {
        "source": "youtube",
        "vid": "Mf3v3LdLPmQ",
        "title": "한빛이♥   킥드럼베이스 AfreecaTV Kpop Girls ♥한빛 (gksapdlf)"
      },
      {
        "source": "youtube",
        "vid": "wNBPZJbgc3o",
        "title": "홀드업 AfreecaTV BJ Korean Girl ♥한빛 (gksapdlf) Sexy Cover"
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
        "vid": "Vvma2KtPFBc",
        "title": "하음파 (haumpah) #14  (Gambare Gambare Senpai)"
      },
      {
        "source": "youtube",
        "vid": "ta5KQdX8iLM",
        "title": "BJ 하음파 (haumpah) Dance #1"
      },
      {
        "source": "youtube",
        "vid": "2hvuxhel9xQ",
        "title": "KBJ haumpah"
      },
      {
        "source": "youtube",
        "vid": "ME9stsX-jAg",
        "title": "Haumpa  #korean #dance #sexy    20260816"
      },
      {
        "source": "youtube",
        "vid": "-oMuwabkHUw",
        "title": "하음파    Twitch  Haumpah #dance #korea #bikini 2026  09 13"
      },
      {
        "source": "youtube",
        "vid": "C69Qy4tYuq4",
        "title": "Haumpa 20260328"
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
        "vid": "LH8Z99Vh8X4",
        "title": "Haumpa #dance #twitch  20260703"
      },
      {
        "source": "youtube",
        "vid": "nhvpDCAuat0",
        "title": "Haumpa  #korean #dance #sexy    20260816"
      },
      {
        "source": "youtube",
        "vid": "8Ef8YsOpUzw",
        "title": "KBJ | BJ 하음파_ haumpah | Ep. 66"
      },
      {
        "source": "youtube",
        "vid": "Z9X7tjF3x7Q",
        "title": "하음파(haumpah) dance 2026 10 30 #9"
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
        "vid": "VO7kgMR_4SY",
        "title": "【Kim Yoo Jung High School Graduation Photos】金裕贞高中毕业照"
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
        "vid": "h8NAMUSGPUg",
        "title": "dbsek28 3"
      },
      {
        "source": "youtube",
        "vid": "aSaRaiOrMUw",
        "title": "混剪 | BJ 塞拉 새라 dbsek28 Saera afreecatv sexy dance | Neo, Jeiff – Hold Up | Extend"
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
        "vid": "KxIts15f65k",
        "title": "새라 dbsek28 20260702 dance"
      },
      {
        "source": "youtube",
        "vid": "CYQcTE5SR9A",
        "title": "BJ새라 (dbsek28) Sexy Dance [1080p HD]"
      },
      {
        "source": "youtube",
        "vid": "8VQRHO4Y4cY",
        "title": "KBJ 새라 dbsek28 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "FIfnwRGkWXQ",
        "title": "Give Me L.S.D BJ새라 (dbsek28) - Korea BJ dance - 赛拉 热舞 韩国女主播 直播录制"
      },
      {
        "source": "youtube",
        "vid": "kHLEf9BqV8U",
        "title": "KBJToday - KBJ dance afreecatv - (CUTE BJ새라 dbsek28) KOREAN BJ DANCE"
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
        "vid": "-R-ASOD2O74",
        "title": "Korean BJ Sexy Dance - Like U | BJ 명아츄 (auddk_77)"
      },
      {
        "source": "youtube",
        "vid": "THEiBv0cLGs",
        "title": "명아츄 (auddk_77) Dance Compilation 2026-09-20"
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
        "vid": "PoHJXXDJ-5M",
        "title": "[BJ KR] @gpwl4204 Sexy Dance🔥"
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
        "vid": "fMZQvdeJF-Y",
        "title": "KBJ 혜지 gpwl4204 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "Umc34C3XD-A",
        "title": "SOOP 혜지 gpwl4204 dance 7"
      },
      {
        "source": "youtube",
        "vid": "aQSf633NeRY",
        "title": "gpwl4204 20260314"
      },
      {
        "source": "youtube",
        "vid": "_8jwdEdt42k",
        "title": "[BJ KR] @gpwl4204 Sexy Hot Dance🔥"
      },
      {
        "source": "youtube",
        "vid": "ycrm6ee6MqQ",
        "title": "혜지(gpwl4204) 261122 dance"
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
        "vid": "VMWXYxeTZ9w",
        "title": "BJ 핑텐♥ (pinktension) Dance #2"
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
        "vid": "9U-YCEZUsrM",
        "title": "BJ Pinktension {BJ핑텐} ~ Trap Hiphop mix sexy dance"
      },
      {
        "source": "youtube",
        "vid": "-PyA4Jkp1_w",
        "title": "BJ Pinktension {BJ핑텐} ~ Lil John Outta Your Mind + Ty Dolla $ign Ego Death twerk"
      },
      {
        "source": "youtube",
        "vid": "mG6mFi_skPo",
        "title": "BJ 핑텐♥ (pinktension) Dance #6"
      },
      {
        "source": "youtube",
        "vid": "QDch7fskiPA",
        "title": "BJ 핑텐♥(pinktension) 30824"
      },
      {
        "source": "youtube",
        "vid": "wYpfsvx6HZ0",
        "title": "BJ Pinktension {BJ핑텐} ~ Dillon Francis Look At That Butt twerk"
      },
      {
        "source": "youtube",
        "vid": "bNFEws_UnSI",
        "title": "Korean BJ Dance V1 July 2021 - PINKTENSION"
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
        "vid": "vSAWkXvvOMo",
        "title": "PinkTension♥"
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
        "vid": "K8sJHprwzJs",
        "title": "korean bj dance 1004ysus 不小心走光 240323 前輩舞"
      },
      {
        "source": "youtube",
        "vid": "z3gcUXGaijI",
        "title": "【둘기얏/混剪】摩托摇~ 오토바이 RAIDER~｜1004ysus｜韩国BJ｜Twitch｜性感热舞  Korean Dance｜ViewingCat"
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
        "vid": "ZaOcQgbxMOs",
        "title": "1004ysus 2024/03/02 _2"
      },
      {
        "source": "youtube",
        "vid": "ZjnV6teKjvs",
        "title": "둘기얏 1004ysus Daisuki  #1004ysus #twitch #clips #dance #girls #girldance"
      },
      {
        "source": "youtube",
        "vid": "TPgm_wx5ua8",
        "title": "[4K] 둘기얏 (1004ysus) -  Sexy Dance Cover"
      },
      {
        "source": "youtube",
        "vid": "G2ktPIrF14Y",
        "title": "【둘기얏/混剪】Gambare Gambare Senpai~ ｜1004ysus｜韩国｜Twitch｜性感热舞  Korean BJ｜ViewingCat"
      },
      {
        "source": "youtube",
        "vid": "Lx-B5nsyPRs",
        "title": "AFREECATV 둘기얏  1004YSUS"
      },
      {
        "source": "youtube",
        "vid": "yl2atHmUM_I",
        "title": "귀여운 춤추는 소녀 - 1004ysus #twitch #clips #dance #girls#girldance"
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
        "vid": "gG9_BIi_cM8",
        "title": "Kbj Korean bj babyrimi dance"
      },
      {
        "source": "youtube",
        "vid": "7o1axVdmU88",
        "title": "Korean BJ 여우림 babyrimi"
      },
      {
        "source": "youtube",
        "vid": "WptqBvn6YhE",
        "title": "KBJ  여우림  babyrimi  约林   pick dress sexy aseductive 巨乳极致性感诱惑 260323"
      },
      {
        "source": "youtube",
        "vid": "z0pXG3Fk9mU",
        "title": "babyrimi split00"
      },
      {
        "source": "youtube",
        "vid": "z5CRV-jXHA4",
        "title": "babyrimi sooptv 🔥😍"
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
        "vid": "7RM-M25KOFQ",
        "title": "性感舞蹈 sexy dance 여우림 babyrimi 27 07 22 2"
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
        "vid": "zez2pDcSpl4",
        "title": "babyrimi 20260314 split01"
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
        "vid": "tH-_zR77viA",
        "title": "【KBJ】 aidaid00  유채린_ 20240612   BGM：엉덩이가 큰 그녀  TG交流群@Dawang_K"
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
        "vid": "P2mnBBkO3V4",
        "title": "【KBJ】 aidaid00  유채린_ 20240610   BGM：엉덩이가 큰 그녀  TG交流群@Dawang_K"
      },
      {
        "source": "youtube",
        "vid": "qPKOkoLwnqw",
        "title": "Korean BJ sexy dance | bj유채린aidaid00"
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
        "vid": "5NYGxiB11kI",
        "title": "BJ 하니니 (bumzi98) Dance Highlight | SOOP"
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
        "vid": "NDA785eEMLQ",
        "title": "하니니  bumzi98 20260918 dance"
      },
      {
        "source": "youtube",
        "vid": "4vLqnKkBKpA",
        "title": "KBJ 하니니 bumzi98 여캠 Highlight"
      },
      {
        "source": "youtube",
        "vid": "7CZGcHHGRM0",
        "title": "Korean bj bumzi98 kbj dance #kpop #dance #korean #asia #japan #korea #asiantv #r"
      },
      {
        "source": "youtube",
        "vid": "3Ibb3SVJA6E",
        "title": "bumzi98 20260723"
      },
      {
        "source": "youtube",
        "vid": "Vzd5noj8R3o",
        "title": "하니니 (bumzi98) 261022 dance highlight"
      },
      {
        "source": "youtube",
        "vid": "ZC_2YmvZzpY",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "nQQTGmFkAgg",
        "title": "Sweet Vibe Dance Smooth Moves ❤️ 하니니 (bumzi98) ❤️ Korean"
      },
      {
        "source": "youtube",
        "vid": "w4zmj50y5U0",
        "title": "KBJ bumzi98"
      },
      {
        "source": "youtube",
        "vid": "U_zCR3KbFHY",
        "title": "하니니  bumzi98 20260728 dance"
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
        "source": "soop",
        "vid": "61178310",
        "title": "BJ히또 섹시댄스 (현아 - 어때?)"
      },
      {
        "source": "youtube",
        "vid": "7UtvXXAz1kQ",
        "title": "그냥히또 gmlsk7541 20260405"
      },
      {
        "source": "youtube",
        "vid": "kwQymnhYB3Q",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy costume Dance 러말즈 (Leellamarz), TOIL - 엉덩이가 큰 그녀"
      },
      {
        "source": "youtube",
        "vid": "YZG_NYNSCFY",
        "title": "그냥히또(gmlsk7541) - Superstar [2025.10.24]"
      },
      {
        "source": "youtube",
        "vid": "h7Vlm3RAoKg",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy latex costume  Dance 간바레 센빠이"
      },
      {
        "source": "youtube",
        "vid": "_hw2Y4CsFXQ",
        "title": "그냥히또(gmlsk7541) - Hentai [2025.10.19]"
      },
      {
        "source": "youtube",
        "vid": "-eV_PmSN5YU",
        "title": "KBJ 히또 (gmlsk7541) 이쿠욧 댄스 4K sexy costume Dance fanvod"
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
        "vid": "CMtw0Z4cvCI",
        "title": "KBJ BJ히또 (gmlsk7541) 4K sexy costume Dance"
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
        "vid": "URgplPfPupM",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 27 07 22 1"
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
        "vid": "mmo4YRYJuRc",
        "title": "性感舞蹈 sexy dance 채경 kmj87990 11 07 22 8"
      },
      {
        "source": "youtube",
        "vid": "nZQQhOMJ-oA",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞"
      },
      {
        "source": "youtube",
        "vid": "EW2tLZBMgn4",
        "title": "kmj87990 20260329"
      },
      {
        "source": "youtube",
        "vid": "Vmak-yrgDFU",
        "title": "Korean BJ kmj87990 韩国性感女主播大尺度热舞 10"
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
        "vid": "IuwKWMK9hxE",
        "title": "吴汉娜 紧身瑜伽裤 热舞"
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
        "vid": "tUD0hInKMGE",
        "title": "A Party Worth Staying In For  | 4K Dance sol3712"
      },
      {
        "source": "youtube",
        "vid": "dOJU4cSdKWM",
        "title": "BJ  sexy 하루S2 (Haru S2)(sol3712) No.32 ( [4K ENHANCED"
      },
      {
        "source": "youtube",
        "vid": "aqB8WvkoZ5A",
        "title": "Kbj korean bj sol3712 dance #kpop #asia  #korean #japan #dance #shortvideo #reel"
      },
      {
        "source": "youtube",
        "vid": "kwdGXahfrjo",
        "title": "【色狗嗅韓妞】KBJ｜防禦力全面歸零！sol3712 透膚蕾絲拼接極限短裙，溢出感太犯規！近距離捕捉心跳加速的精彩瞬間！ #SOOPTV #KBJ #soopl"
      },
      {
        "source": "youtube",
        "vid": "3v-mvhCoOko",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 korean sexy dance 20250311"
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
        "vid": "vyiMf8SqKVQ",
        "title": "[4K]BJ HARU S2 하루S2 sol3712 韩璐 sexy dance—Push Up"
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
        "vid": "_2qsA2Npv4E",
        "title": "BJ지아(tnwl9630) - RAIDER - Korea BJ dance afreecatv - 秀吉 性感热舞"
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
        "vid": "Gt9cXH-EfO4",
        "title": "BJ지아 (tnwl9630) - Rollin' - KBJ dance afreecatv - 秀吉 性感热舞 韩国女主播"
      },
      {
        "source": "youtube",
        "vid": "BB1M0lW8stU",
        "title": "Denim & Attitude 🤍 | 4K Dance tnwl9630"
      },
      {
        "source": "youtube",
        "vid": "6RcaaWVKFX8",
        "title": "tnwl9630 / ruri930209 / 쑤지 / SSUZI ~ Sooplive ~ korean bj sexy dance"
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
        "vid": "uxWc4t_uDLg",
        "title": "SOOP Streamer 김빵귤 (flower1023) Best ZeroTwo Dance Highlights"
      },
      {
        "source": "youtube",
        "vid": "sQjpHT4hsxU",
        "title": "Kbj Flower1023"
      },
      {
        "source": "youtube",
        "vid": "tjbA1X-6HRA",
        "title": "kbj flower1023 dance"
      },
      {
        "source": "youtube",
        "vid": "S4XaALn24pA",
        "title": "Korea BJ - Flower1023 #sexydance"
      },
      {
        "source": "youtube",
        "vid": "tIRO1kgHG6U",
        "title": "4K60 BJ 김빵귤 flower1023   TWERK BaDinga!"
      },
      {
        "source": "youtube",
        "vid": "6Rz1GVVBwow",
        "title": "4K60BJ김빵귤flower1023 sexydance"
      },
      {
        "source": "youtube",
        "vid": "VMJMH9nvv7Y",
        "title": "김빵귤(flower1023) 261124 dance"
      },
      {
        "source": "youtube",
        "vid": "aNpLAjQgmn0",
        "title": "Korean Streamer Goes CRAZY on Dance Medley | 김빱귤 (flower1023) SOOP Clip 🔥"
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
        "vid": "Xkyqfo7gXHw",
        "title": "KBJ | Korean BJ Dance | BJ 정다별이 jdabyeol2 鯊魚比基尼 shark bikini"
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
        "vid": "BgZp0RLEOgU",
        "title": "20250117 kjjeong0609 #kbj #pandalive  #korean  #dance  #pandaclass #jcrew"
      },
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
        "vid": "KWsW9LiGRtU",
        "title": "KBJ namuh0926 KOREAN DANCE"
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
        "vid": "7r3-zIba2UQ",
        "title": "kbj namuh0926 2025/07/04  #pandalive   #korean   #dance   #pandaclass  #jcrew  #"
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
        "vid": "uWqAMWeHHxU",
        "title": "KBJ Korean PandaLive Best Dance Compilation #jinricp"
      },
      {
        "source": "youtube",
        "vid": "P0UxzBBnRoU",
        "title": "JINRICP PandaClass 热舞"
      },
      {
        "source": "youtube",
        "vid": "IrzqLi8ueW0",
        "title": "Korean BJ jinricp dance"
      },
      {
        "source": "youtube",
        "vid": "NqmkfJa8xxc",
        "title": "Jinricp PandaLive PandaClass Sexy Dance 熊猫班 韩宝贝 韩国女团 女主播热舞 直播骚舞裸舞"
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
        "vid": "dq-IImPXvsg",
        "title": "PandaLive Jinricp PandaClass Sexy Dance 熊猫班 韩宝贝 韩国女团 女主播热舞 直播"
      },
      {
        "source": "youtube",
        "vid": "f_etUHO9bo8",
        "title": "jinricp pandaclass kbj dance pandalive 熊猫班 韩国女团 热舞 女主播"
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
        "vid": "V4XZ7jZ-a44",
        "title": "The Camera Gets This Dance 🌸| 4K Dance | kkok7816"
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
        "vid": "8XhalajYdMM",
        "title": "Korean BJ【aesoon_96】KBJ Dance - Sexy Dance collection 2023.08.11"
      },
      {
        "source": "youtube",
        "vid": "6ez2vMgYEp8",
        "title": "#aesoon_96 #afreecatv #섹시 댄스 #sexy dance #여성 생방송 #섹시한 #Korea #BJ"
      },
      {
        "source": "youtube",
        "vid": "PUMrx3niyd0",
        "title": "애순이  (aesoon_96) - 285"
      },
      {
        "source": "youtube",
        "vid": "-oMoYap2BfI",
        "title": "KBJ aesoon_96 (애순이) |  Sexy BJ Dance"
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
        "vid": "UdTkGpT9yXI",
        "title": "KBJ aesoon_96 (애순이) | Sexy BJ Dance"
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
        "vid": "VmkJoNBTujY",
        "title": "Soeun askl12349 20251115 dance"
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
        "vid": "pIy2fHjt94I",
        "title": "KBJ Dance | BJ 소은-askl12349 그릴래영"
      },
      {
        "source": "youtube",
        "vid": "8sVRhS_zvWA",
        "title": "【色狗嗅韓妞】KBJ｜askl12349 深色系高張力舞蹈剪裁！誠意滿滿！舞蹈節奏與畫面張力同步飆破極限！ #SOOPTV #KBJ #sooplive #BJ"
      },
      {
        "source": "youtube",
        "vid": "S-8f3AyijmQ",
        "title": "소은 askl12349 20251127 dance"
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
        "vid": "sWlJIL5dD8I",
        "title": "Black Lace & Neon Dreams | 4K Dance | uheeeee"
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
        "vid": "xR6_FGQQ_CE",
        "title": "wk3220 2026 04 20"
      },
      {
        "source": "youtube",
        "vid": "bDEjyKIIi6E",
        "title": "Korean Dance wk3220 Compilation "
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
        "vid": "w7PuCtbEpCg",
        "title": "wk3220 20230319"
      },
      {
        "source": "youtube",
        "vid": "1ifPoS6Z7KE",
        "title": "afreecatv wk3220 2026-06-11 07-29-01 #shorts 0012"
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
        "vid": "j8G8iKtGypA",
        "title": "seoi1016 Stream"
      },
      {
        "source": "youtube",
        "vid": "y3PZcDQaBAg",
        "title": "정서이 seoi1016  後面的想像空間很大 #danceclips #koreanbj #乳牛裝 #熱舞 🇰🇷"
      },
      {
        "source": "youtube",
        "vid": "IrpEgC62L2Y",
        "title": "seoi1016 Stream "
      },
      {
        "source": "youtube",
        "vid": "0YLamsHeVIE",
        "title": "정서이_ seoi1016 dance"
      },
      {
        "source": "youtube",
        "vid": "Wd7fXERuu5k",
        "title": "정서이_  seoi1016 bikini stream"
      },
      {
        "source": "youtube",
        "vid": "W14K9iMpydI",
        "title": "정서이    Twitch seoi1016  2026 10 06"
      },
      {
        "source": "youtube",
        "vid": "CHSvu9Q5lLI",
        "title": "정서이 seoi1016 一個好扭😵‍💫 #danceclips #koreanbj  #熱舞 🇰🇷"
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
        "vid": "DJ5y7N8c6AA",
        "title": "seoi1016 Twerk"
      },
      {
        "source": "youtube",
        "vid": "h86yeX4ljYY",
        "title": "Twitch 정서이 seoi1016 Twerking 7"
      }
    ],
    "dates": []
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
        "vid": "zNysHbmXQcc",
        "title": "Big Boobs Hot 💦 Girl Dance | Hot BJ Live Stream Full Compilation Clips"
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
        "vid": "f3oJhjpsVoE",
        "title": "20 Korean BJ Dance- Sexy Korean GirlDancing AfreecaTV"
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
        "vid": "cN0BrBIQT7w",
        "title": "Sexy Dance - Korean BJ Hot Girl Dancing #193"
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
        "vid": "OgcqGQrhYGw",
        "title": "Korean BJ Arisha Shorts Sexy Dance"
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
        "vid": "ODCRJHrX4ps",
        "title": "KOREAN HOT BJ DANCE"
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
        "vid": "PAKR9deSwHw",
        "title": "Korean BJ 하루tv Sexy Yoga Pants Dance"
      },
      {
        "source": "youtube",
        "vid": "6Wc6ud8iC8U",
        "title": "Korean BJ Dance Cover [BJ제이] 아이오아이 - 잠시만 (갑자기) 커버 댄스 리액션 💖"
      },
      {
        "source": "youtube",
        "vid": "3KtIvbS4ouI",
        "title": "BJ Haru (하루S2) - 2023 10 05 Daisuki - Sexy Korean Girl Dancing AfreecaTV"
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
        "vid": "A7LD3MN1Dhg",
        "title": "Live sexy korean BJ dance part 3"
      },
      {
        "source": "youtube",
        "vid": "4a4aZuI2pAs",
        "title": "Korean BJ Dance Cover 🔥  Fancam 260326"
      },
      {
        "source": "youtube",
        "vid": "HVRNANgKWTc",
        "title": "Korean Hot BJ Dance Cover 🔥 Full Cam 260724"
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
        "vid": "q8nos2aTk3w",
        "title": "여캠댄스 sexy dance!  춤 연습 했다."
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
        "vid": "ax8eKH_KooM",
        "title": "🐛벌레 맛집에 잘 못 와버렸다!! 🐛댄스 여캠ㅣ Dance girl BJㅣ#신지#핑크리아#합방#굼벵이#"
      },
      {
        "source": "youtube",
        "vid": "N_47r67lCDc",
        "title": "韩国女主播热舞 直播 舞蹈 Korean BJ Sexy Dance SOOP Afreecatv"
      },
      {
        "source": "youtube",
        "vid": "X4CBzSSDD1o",
        "title": "[AfreevaTV Live] SOOP Bj Dance"
      },
      {
        "source": "youtube",
        "vid": "LcDRu3i-uNw",
        "title": "SOOP Korean BJ dance 韩国女主播热舞 更多优质内容在电报@funeyes123"
      },
      {
        "source": "youtube",
        "vid": "UnfM125iATU",
        "title": "서하빈♡ E.D.M SOOP KBJ Live Highlight"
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
        "vid": "3wd8ZqYnfqI",
        "title": "서하빈♡ Booty Bounce SOOP KBJ Live Highlight"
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
        "vid": "uTaTrf7m26U",
        "title": "SOOP Korean BJ dance 韩国女主播热舞 更多优质内容在电报@funeyes123"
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
        "vid": "VoPTpxTteFM",
        "title": "KBJ 온온 [wotndi12] • [AfreecaTV | SOOP] • korean bj sexy dance"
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
        "vid": "Q82OGesbWyg",
        "title": "Korean Streamer Dancing To Cocaine Song"
      },
      {
        "source": "youtube",
        "vid": "35nsXeum_ng",
        "title": "Korean Streamer Dance"
      },
      {
        "source": "youtube",
        "vid": "5AndiHblqaQ",
        "title": "#Korean bj  韩国女主播热舞"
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
        "vid": "QnDem5HjEqI",
        "title": "KBJ韩国美女直播性感热舞片段2026.9.5-10 KBJ 한국 미녀 BJ의 선정적 핫댄스 방송 하이라이트 KBJの刺激的なホットダンスの放送ハイライト＃kbj#korean bj＃性感热舞"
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
        "vid": "-zKz1QIDk5M",
        "title": "【第七期】韩国女主播热舞BJ这个我是真喜欢"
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
        "vid": "K_UGJbsLqyM",
        "title": "韩国女主播热舞 KBJ dance KoreanBJ 抖奶热舞"
      },
      {
        "source": "youtube",
        "vid": "aSAGuj24GrU",
        "title": "4K Korean BJ dance / Cute Girl / 韩国女主播 / 热舞 / Hot Dance / Sexy dance"
      },
      {
        "source": "youtube",
        "vid": "RWJOVrkGgmQ",
        "title": "韩国美女主播性感热舞 极致的魅力诱惑"
      },
      {
        "source": "youtube",
        "vid": "1Sx9RGmUyKo",
        "title": "韩国女主播  直播热舞 尤娜 KBJ DANCE SOOPTV AFREECA"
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
        "vid": "1pcO0ybgfjU",
        "title": "Korean BJ Dance Sooplive Afreecatv 韩国女主播 热舞 直播"
      },
      {
        "source": "youtube",
        "vid": "Xl2EadiBd_4",
        "title": "韩国女主播热舞"
      },
      {
        "source": "youtube",
        "vid": "2umOk7Jdwh0",
        "title": "KBJ DANCE 韩国女主播  直播热舞 AfreecaTV SOOPTV KBJSVIP"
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
        "vid": "qN41Vzd151A",
        "title": "4K Best Korean BJ Dance / Hot Dance / 韩国女主播热舞 / 主播跳舞 /Sexy dance"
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
        "vid": "oSaxHqKJOmc",
        "title": "Korean BJ Dance Cover 🔥  Full Cam 260412"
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
        "vid": "eetynoppN8c",
        "title": "설링♥   섹시댄스Sexy Dance   18+ Korean BJ Dance #008"
      },
      {
        "source": "youtube",
        "vid": "7AELbSXRWgE",
        "title": "Korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "v-Xgop5Sh64",
        "title": "Korean BJ Dance Energy 🔥  Stage Fancam 260325"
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
        "vid": "kyxIkIMyyR0",
        "title": "BJ - DanceFusion淼淼 || Losing It"
      },
      {
        "source": "youtube",
        "vid": "AjuBoPCIfMw",
        "title": "BJ Haru (하루S2) - 2023 09 06 Ahegao - Sexy Korean Girl Dancing AfreecaTV"
      },
      {
        "source": "youtube",
        "vid": "iYzVsWbf17Y",
        "title": "60 BJ Haru 하루S2   AHEGAO 아헤가오 korean bj dance"
      },
      {
        "source": "youtube",
        "vid": "9y3kYAVwOT4",
        "title": "BJ - DanceFusion淼淼 || Booty Bounce"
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
        "vid": "iCgzB2kwgM0",
        "title": "Watch AfreecaTV Korean BJ Hot Dance !! With Sumin 4K KBJ Dance"
      },
      {
        "source": "youtube",
        "vid": "pWPNbbGQ3lc",
        "title": "afreecatv bj sexy dance ---- 2"
      },
      {
        "source": "youtube",
        "vid": "X1vSy7zPyvA",
        "title": "사랑을 알려주마"
      },
      {
        "source": "youtube",
        "vid": "AxjEcg78OqQ",
        "title": "BJ - DanceFusion淼淼 || 奶昔"
      },
      {
        "source": "youtube",
        "vid": "ji_s0gCxEPc",
        "title": "온온 / wotndi12 ~ Sooplive ~ korean bj sexy dance"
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
        "vid": "wkz56gyOspM",
        "title": "KBJ 개빡친유하 [naxttyy1358 ] • [AfreecaTV | SOOP] • korean bj sexy dance"
      },
      {
        "source": "youtube",
        "vid": "xf_W40UlJo4",
        "title": "Afreeca  Korean BJ Dance"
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
        "source": "youtube",
        "vid": "_H9RfntHMsQ",
        "title": "하루S2 - 섹시댄스 (Sexy dance) - Afreecatv | Hot Korean Girl BJ Sexy Dance"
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
        "vid": "05bxtoo4tcc",
        "title": "❣️Afreecatv Korean BJ 레빈♥  Zero Two Dance"
      },
      {
        "source": "youtube",
        "vid": "MzKOAiq_JnA",
        "title": "BJ김빵귤 VOD Bed Twerk Dance Cut"
      },
      {
        "source": "youtube",
        "vid": "Y0TJNk4-_Os",
        "title": "afreecaTV - BJ나나（NaNa）学生服性感热舞（MOMMAE）  200922                                Sex"
      },
      {
        "source": "youtube",
        "vid": "xo9KlVVNl48",
        "title": "混剪 | BJ 花井 화정 030b1004 Hwajeong Hwajung afreecatv sexy dance |   Mike Candys Go "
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
        "vid": "rZ99SeZHq4c",
        "title": "【K-POP】PandaClass｜BJ#soll0002｜韓国ダンス PANDA LIVE"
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
        "vid": "nCb0EzYNIi8",
        "title": "Korean BJ Dance Cover 🔥 Fancam 260710"
      },
      {
        "source": "youtube",
        "vid": "wtdPfjYfNFg",
        "title": "Korean bj dance kbj jinri cp #kpop #korean #asia #dance #japan #asiantv #koreagi"
      }
    ],
    "dates": []
  },
  {
    "id": "asmr",
    "name": "ASMR",
    "platform": "合集",
    "archives": 0,
    "clips": [
      {
        "source": "youtube",
        "vid": "Ejz54GzI06g",
        "title": "AMSR You Want To Hear।Peaceful ASMR Sounds।Part 8"
      },
      {
        "source": "youtube",
        "vid": "2zg2ZJpLBCU",
        "title": "ASMR what that mouth do??? (Mouth Sounds, Tongue Swirling, Mic Licking)"
      },
      {
        "source": "youtube",
        "vid": "Z6wwXPEXOqs",
        "title": "The NeW ASmr"
      },
      {
        "source": "youtube",
        "vid": "3lRblwGv3UE",
        "title": "ASMR Mouth Sounds 🎧 | Everything You Want To Hear…"
      },
      {
        "source": "youtube",
        "vid": "DIAfjcMD7cg",
        "title": "ASMR | Tongue Sounds (Swirling, Clicking, Fluttering) - 12 Days of Mouth Sounds"
      },
      {
        "source": "youtube",
        "vid": "n9wGlWbHT08",
        "title": "ASMR | Tingly Cupped Mouth Sounds & Ear Nom Noms"
      },
      {
        "source": "youtube",
        "vid": "JHGKwqoO2ss",
        "title": "ASMR: The Girl In Your Dorm Flirts With You Constantly 🤍"
      },
      {
        "source": "youtube",
        "vid": "eW-q2_DmZ5Y",
        "title": "ASMR | Experimenting on You | Attack on Titan [Hange Zoë]"
      },
      {
        "source": "youtube",
        "vid": "LQEKz1oUYLE",
        "title": "ASMR | Private Blackjack and Scotch"
      },
      {
        "source": "youtube",
        "vid": "Zf-2QVsiWtE",
        "title": "[ASMR] Sleep-Inducing Ear Massage | Perfect for Sleep Deprivation🌙 (No Talking)"
      },
      {
        "source": "youtube",
        "vid": "HvZjTvSpN3w",
        "title": "ASMR Mouth Sounds For Relaxation"
      },
      {
        "source": "youtube",
        "vid": "U5-r6SCoV10",
        "title": "ASMR Shy nurse will check your leg"
      },
      {
        "source": "youtube",
        "vid": "odtXAMiwub4",
        "title": "Let Go and be Owned || ASMR Hypnosis 🏝️🪷"
      },
      {
        "source": "youtube",
        "vid": "lThqFkwtwH8",
        "title": "tagalog girl sensual bj asmr | part 1"
      },
      {
        "source": "youtube",
        "vid": "zR_63vB0FbI",
        "title": "ASMR Mouth Sounds That Will Melt Your Brain"
      },
      {
        "source": "youtube",
        "vid": "PjEVZGF2huY",
        "title": "ASMR | British Mommy Catches You Still Awake and Puts You to Bed"
      },
      {
        "source": "youtube",
        "vid": "oMtZY1Frgb8",
        "title": "ASMR Sit and Decompress with ME (shhh lock in it’s time to relax)"
      },
      {
        "source": "youtube",
        "vid": "SYVLydek5Po",
        "title": "Get Ready with Me (ASMR soft spoken)"
      },
      {
        "source": "youtube",
        "vid": "GFTtRAXvy9I",
        "title": "Equilibrium Ginny ASMR - friends with benefits POV - RMT"
      },
      {
        "source": "youtube",
        "vid": "cWBq_9SL4p0",
        "title": "ASMR FAST & AGGRESSIVE MASSAGE"
      },
      {
        "source": "youtube",
        "vid": "Zd3ssBkuiEI",
        "title": "ASMR Mhm's and Daduh's"
      },
      {
        "source": "youtube",
        "vid": "YrrsscAlb6k",
        "title": "Relaxing Dental Hygienist ASMR Roleplay🦷Calming Teeth Cleaning & Whispered Instr"
      },
      {
        "source": "youtube",
        "vid": "SwMDQKwxcxs",
        "title": "ASMR 40min. Blowing Job (Breathing, Shhh sounds, Hocus Pocus)"
      },
      {
        "source": "youtube",
        "vid": "1OkyQYJFEiY",
        "title": "ASMR Teacher (Xev Bellringer)"
      },
      {
        "source": "youtube",
        "vid": "auULh49RKMo",
        "title": "suspicious girl sniffs you... ASMR"
      },
      {
        "source": "youtube",
        "vid": "l36f24zb7uQ",
        "title": "new wife gives you most memorable BJ of your life..    { F4M Girlfriend Asmr Aud"
      },
      {
        "source": "youtube",
        "vid": "G6dzBbdED-o",
        "title": "Bj’s Lucky Magic Scoop HarryPotter Box💝#asmr #smallbusiness #present #mysterybox"
      },
      {
        "source": "youtube",
        "vid": "iGGumcRz4GI",
        "title": "ASMR(Sub) ♠Relaxing Hotel Casino Blackjack Roleplay with Soft Spoken"
      },
      {
        "source": "youtube",
        "vid": "v5aOwheEajE",
        "title": "ASMR I'm OBSESSED With You (Obsession Roleplay)"
      },
      {
        "source": "youtube",
        "vid": "ssaoyaXGsVQ",
        "title": "Girl Next Door has a Nasty Offer | ASMR RP Halloween tingles"
      },
      {
        "source": "youtube",
        "vid": "PyDgY-faKcw",
        "title": "ASMR Mysterious ITCH ❓CLOSE Medical Exam 👩‍⚕️ Doctor Scalp Examination & Hair So"
      },
      {
        "source": "youtube",
        "vid": "vkQrBgxbCoI",
        "title": "ASMR Mhm's"
      },
      {
        "source": "youtube",
        "vid": "4ZSxQ58jjxE",
        "title": "ASMR Elf Hypnotizes You to Sleep | Visual Triggers & Personal Attention 💫"
      },
      {
        "source": "youtube",
        "vid": "8tHp8NC9rXM",
        "title": "real m*mmy asmr 🐾"
      },
      {
        "source": "youtube",
        "vid": "iWFotJ1rKBg",
        "title": "ASMR These Upclose Wet & Dry Mouth Sounds Will Send You Into Deep Sleep 💤"
      },
      {
        "source": "youtube",
        "vid": "GSw43mnYy-M",
        "title": "[ASMR] High Stakes Blackjack"
      },
      {
        "source": "youtube",
        "vid": "NyMc_Uke-MU",
        "title": "ASMR For Immediate Dopamine Release | Fast and Aggressive"
      },
      {
        "source": "youtube",
        "vid": "WKpe92aMcPE",
        "title": "ASMR 'p p p' and 't t t' mouth sounds with lower mic tapping"
      },
      {
        "source": "youtube",
        "vid": "Q9rmYwzpoq4",
        "title": "ASMR | Fast and Aggressive Mouth Sounds"
      },
      {
        "source": "youtube",
        "vid": "BIqmxXxonv4",
        "title": "ASMR I’m BEGGING you to go to sleep"
      },
      {
        "source": "youtube",
        "vid": "_J52XWq2_KM",
        "title": "Frankly Intense Mouth Sounds (Fast ASMR)"
      },
      {
        "source": "youtube",
        "vid": "za5ERr1d8QA",
        "title": "Bj’s Lucky Magic Scoop HarryPotter Box💝#asmr #smallbusiness #present #mysterybox"
      },
      {
        "source": "youtube",
        "vid": "jWaaD4M4sMw",
        "title": "Kissing Your Screen [ASMR] ~ Glass Kisses Effect 💕"
      },
      {
        "source": "youtube",
        "vid": "bJ-PGV5kDZk",
        "title": "ASMR EATING II MUKBANG EATING DIFFERENT TYPES OF FOOD😋🤤🍖🍗🥓🍔🍟🍕🌭🌮🌯🥙🥚🍳🥘🍲🥗🍱🍜🍝🍤🥩🥪🥠🥟🥤"
      },
      {
        "source": "youtube",
        "vid": "0-Xw84l3w0k",
        "title": "ASMR: The Girl in Your Dorm Flirts with You 🤍"
      },
      {
        "source": "youtube",
        "vid": "GKY54IZOWs0",
        "title": "ASMR A-List Airline Experience | First Class Flight Roleplay"
      },
      {
        "source": "youtube",
        "vid": "h7JzFe37yS4",
        "title": "ASMR JOI Roleplay 56"
      },
      {
        "source": "youtube",
        "vid": "Cce_FZzK6vc",
        "title": "Restoring a Heavily Rusted Vintage Sawback Blade to Brand New! | Full ASMR Resto"
      },
      {
        "source": "youtube",
        "vid": "3NjLDsnimO4",
        "title": "AfreecaTV - What is ASMR?"
      },
      {
        "source": "youtube",
        "vid": "iRZHPvBVCAQ",
        "title": "ASMR 한국어 '다양한 소리 in afreecaTV' By Suzevi/ ear cleaning/ shave/ massage"
      },
      {
        "source": "youtube",
        "vid": "GnQcqmCXzco",
        "title": "마지아셰프의 라면 ASMR [아프리카TV 핫동]"
      },
      {
        "source": "youtube",
        "vid": "TBkR1M7EPtw",
        "title": "ASMR l The Mysterious Barber Shop💈"
      },
      {
        "source": "youtube",
        "vid": "aU4oJ7Z_ohI",
        "title": "ASMR fast,unusual mouth sounds #3"
      },
      {
        "source": "youtube",
        "vid": "9Zuh2ZG6y5c",
        "title": "Flo's Meringue Cookie Original Flavor ASMR"
      },
      {
        "source": "youtube",
        "vid": "JJ4XGFrdnFo",
        "title": "FAMOUS KOREAN Mukbangers ASMR Compilation 🤤 | MOST Satisfying BIG BITES Ever!"
      },
      {
        "source": "youtube",
        "vid": "fDq__VLOgDo",
        "title": "Highlight] Purifying your ears! But there’s a bizarre sound during the ASMR... \""
      },
      {
        "source": "youtube",
        "vid": "QklZRXs1FlI",
        "title": "THE Best Black Bean Noodle 🤤⚫Mukbang Asmr Compilation"
      },
      {
        "source": "youtube",
        "vid": "IHEd1hH2uCw",
        "title": "[Korean ASMR] Kanghae - A Younger Man's Confession"
      },
      {
        "source": "youtube",
        "vid": "_jVxvHgMT88",
        "title": "ASMR"
      },
      {
        "source": "youtube",
        "vid": "7oA6AMHoSTA",
        "title": "I recommend you skip this ASMR video"
      },
      {
        "source": "youtube",
        "vid": "WLc6QxzY5t8",
        "title": "[ASMR] I'll put you to sleep in 5 minutes."
      },
      {
        "source": "youtube",
        "vid": "YyinZ3xXhbM",
        "title": "[브베] ASMR - 2016년을 보내는 아쉬운 마음 (2017.09.02)"
      },
      {
        "source": "youtube",
        "vid": "lOD6P0jYW0I",
        "title": "Hot Spicy Noodles Ramyeon Mukbang |ASMR 2x Speed Eating Show"
      },
      {
        "source": "youtube",
        "vid": "wNd3O_olCIk",
        "title": "[BJ여포] 다른 컨텐츠 좀 하라고? 공포? asmr? 근데 카톡으로 사진부터 보내라~~"
      },
      {
        "source": "youtube",
        "vid": "kRBnAVhUe8g",
        "title": "【Roleplay】 Male ASMR 【 What if your cat could talk? 】 ◀ Earphones required role "
      },
      {
        "source": "youtube",
        "vid": "0i2_q-I4i1k",
        "title": "[ASMR] Haircut Scissors - Daedue"
      },
      {
        "source": "youtube",
        "vid": "HeNLEn4tagA",
        "title": "ASMR | Seaweed Soup Eating Sounds and Whisper Reading"
      },
      {
        "source": "youtube",
        "vid": "4nNVOot4w7w",
        "title": "ONE MINUTE ASMR"
      },
      {
        "source": "youtube",
        "vid": "KE9rYTwD3-U",
        "title": "GoDooRim] ASMR for your stories..."
      },
      {
        "source": "youtube",
        "vid": "2qZstVLVpm8",
        "title": "VR Skin Care Shop Roleplay ASMR[VR 180]"
      },
      {
        "source": "youtube",
        "vid": "GGBkAn59npY",
        "title": "ASMR Male - The Yandere Who Visits on a Rainy Day (Roleplay) #ASMR"
      },
      {
        "source": "youtube",
        "vid": "_90fzu6Ltc8",
        "title": "[ASMR] Animation that I watch these days (Whispering, Talking) Korean ASMR | Dar"
      },
      {
        "source": "youtube",
        "vid": "fFVQJx5q74I",
        "title": "ASMR Spicy Ramen Loaded with Pork 🍜 Mom's Homemade Kimchi Mukbang"
      },
      {
        "source": "youtube",
        "vid": "BjtPP8SeMVA",
        "title": "ASMR Male - To My Ex-Girlfriend.. Saying Goodbye.. Roleplay (asmr)"
      },
      {
        "source": "youtube",
        "vid": "kxtE0Zjgpow",
        "title": "#5 ASMR CHINESE MUKBANG | CHINESE FOOD MUKBANG | CHINESE EATING SHOW | SIMEONA M"
      },
      {
        "source": "youtube",
        "vid": "Kp70u4RZr0w",
        "title": "[ASMR]🔥🌙 1 Hour of Peaceful Campfire in the Forest ASMR - Perfect for Deep Sleep"
      },
      {
        "source": "youtube",
        "vid": "HHoGwMiFR90",
        "title": "[ASMR] Korean Snacks Touching/Tapping/Scratching/Rubbing- Daedue"
      },
      {
        "source": "youtube",
        "vid": "12nl0MbVaI8",
        "title": "Roblox Islands ASMR Part 1"
      },
      {
        "source": "youtube",
        "vid": "Lx2wpX5P0dI",
        "title": "[Wangju] Geonu Bedtime Lullaby ASMR"
      },
      {
        "source": "youtube",
        "vid": "png4KaHqRz8",
        "title": "[Go Doo-rim] Story ASMR"
      },
      {
        "source": "youtube",
        "vid": "_Q2t4lgjKlA",
        "title": "Danchu's ASMR Preview"
      },
      {
        "source": "youtube",
        "vid": "Lu9fMeJepQM",
        "title": "ASMR Male - Boyfriend obsessed over by a yandere (Women's perspective roleplay) "
      },
      {
        "source": "youtube",
        "vid": "s7w1fpe1qSw",
        "title": "잠이 오는 다정한 안경점 ASMR👓"
      },
      {
        "source": "youtube",
        "vid": "XmxkDnZif_0",
        "title": "4월부턴 댄스 옥정.. #asmr"
      },
      {
        "source": "youtube",
        "vid": "8QBQlptnDn4",
        "title": "🍕 PIZZA ASMR MUKBANG"
      },
      {
        "source": "youtube",
        "vid": "sBQjgFSenms",
        "title": "[Flowervin Live] First try at 'ASMR' woman that reads..."
      },
      {
        "source": "youtube",
        "vid": "yi9ieGuYsas",
        "title": "Odogaron hunting. Training with Sword & Shield ASMR (No talking)"
      },
      {
        "source": "youtube",
        "vid": "xrcbrBqqLDU",
        "title": "The Man Who Reads Stories◆Viewer Stories, Listening Letters - Episode 1 (ASMR)"
      },
      {
        "source": "youtube",
        "vid": "98VGgp-LGZA",
        "title": "ASMR Man - Having Breakfast with Boyfriend"
      },
      {
        "source": "youtube",
        "vid": "fyrTex2yKgo",
        "title": "[ASMR] Pickled Radish Mukbang Eating Sounds - Daedue"
      },
      {
        "source": "youtube",
        "vid": "7Xj4XskCwYQ",
        "title": "KYOHO GRAPE JELLY MUKBANG ASMR"
      },
      {
        "source": "youtube",
        "vid": "1wWnvbC_zm8",
        "title": "ASMR LG V50 ThinQ Tapping - Daedue"
      },
      {
        "source": "youtube",
        "vid": "BQsIM5OMrZQ",
        "title": "박민정♥ ASMR. TRYING ASMR FOR THE FIRST TIME. Slap Myself, Mouth Sound, crumple, ta"
      },
      {
        "source": "youtube",
        "vid": "fCsAqDrgJLE",
        "title": "your favorite asmr is here baby ♡♡| so amazing | your panda tv"
      },
      {
        "source": "youtube",
        "vid": "LYmAQNhfrDI",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "qA4wj2nYIEE",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "RI7mBj8rr_8",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "enQaWx4qAYM",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "g8ZPT7My0io",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "VvOPRoXaKSg",
        "title": "New Lot's of candies। ASMR"
      },
      {
        "source": "youtube",
        "vid": "Cb0f4wxY19A",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "TPZR7la16VA",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "TcuPXeDxvCs",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "MMySlIMUVEA",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "nXV_yeRl_Zw",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "CZoLqXiWKJ4",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "FYU54IBX7i4",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "bRmR1lV7t5M",
        "title": "Very yummy candy with Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "1rUSXHho-tY",
        "title": "Very Yummy Candy With Fant Flayer ASMR"
      },
      {
        "source": "youtube",
        "vid": "Ad6yaKndMYo",
        "title": "ASMR - Relaxing Foam Massage 😚"
      },
      {
        "source": "youtube",
        "vid": "dd510QNnx5Y",
        "title": "Very Yummy Candy with Fant Flyer, ASMR"
      },
      {
        "source": "youtube",
        "vid": "pXCdk0Opn0g",
        "title": "PINK ASMR forcing herself to eat raw salmon sashimi"
      },
      {
        "source": "youtube",
        "vid": "QfdiRn3ZYOY",
        "title": "Very Yummy Candy with Fant Flyer, ASMR"
      },
      {
        "source": "youtube",
        "vid": "7fU99YUyEII",
        "title": "Very yummy candy with fant flyer ASMR"
      },
      {
        "source": "youtube",
        "vid": "GcyCjZ-YR2A",
        "title": "Very Yummy Candy with Fant Flyer, ASMR"
      },
      {
        "source": "youtube",
        "vid": "S-MT8cXHz30",
        "title": "New lots of candy and sweet । ASMR"
      },
      {
        "source": "youtube",
        "vid": "BwlzFoNw080",
        "title": "Very Yummy Candy with Fant Flyer, ASMR"
      },
      {
        "source": "youtube",
        "vid": "jFXWyfxvFV8",
        "title": "New lots of candy ASMR"
      },
      {
        "source": "youtube",
        "vid": "x3LfwulZK8o",
        "title": "New lots of candy ASMR"
      },
      {
        "source": "youtube",
        "vid": "S9FA_V4fcS8",
        "title": "Very yummy candy with fant flyer ASMR"
      },
      {
        "source": "youtube",
        "vid": "TJQmbn8nrDU",
        "title": "Very yummy candy with fant flyer ASMR"
      },
      {
        "source": "youtube",
        "vid": "rwMgdlby0Es",
        "title": "New lots of Candie's ASMR"
      },
      {
        "source": "youtube",
        "vid": "waKmgH-lDYY",
        "title": "Very Satisfying Videos. Relaxing soap crushing. Chill ASMR"
      },
      {
        "source": "youtube",
        "vid": "xKSlk1ODx1A",
        "title": "New Lot's of candies। ASMR"
      },
      {
        "source": "youtube",
        "vid": "VNvufOTxCM0",
        "title": "Satisfying Video | How to Cutting Rainbow Lollipop Candy and Sweets ASMR with Su"
      },
      {
        "source": "youtube",
        "vid": "KGJRfPvF1TA",
        "title": "New lots of candy ASMR"
      },
      {
        "source": "youtube",
        "vid": "mrwKBeDSB3o",
        "title": "New lots of candy ASMR"
      },
      {
        "source": "youtube",
        "vid": "O8cnelUfYLA",
        "title": "New lots of candy ASMR"
      },
      {
        "source": "youtube",
        "vid": "vQ5NXvlDu0E",
        "title": "Satisfying Video | Unpacking Yummy Rainbow M&M'S Candy From 3 Containers ASMR"
      },
      {
        "source": "youtube",
        "vid": "ci7JYducfOQ",
        "title": "Artistic ASMR – Watch Colors Dance and Blend 🎨💖 #colormixing #asmr #satisfying #"
      },
      {
        "source": "youtube",
        "vid": "bNddDT9mSb8",
        "title": "New Lot's of candies। ASMR"
      },
      {
        "source": "youtube",
        "vid": "iYDB0_W8Jjc",
        "title": "Satisfying Video Making Rainbow Unicorn 🦄Slime ASMR Slime Mixing"
      },
      {
        "source": "youtube",
        "vid": "PUMKbQ7zQkg",
        "title": "New Lot's of candies। Satisfying video ASMR"
      },
      {
        "source": "youtube",
        "vid": "w5MhEdrsUb4",
        "title": "The Best ASMR Food Sound (1)Tổng hợp những thánh ăn"
      },
      {
        "source": "youtube",
        "vid": "yT-AmyCMZak",
        "title": "Disney Princess Toys Unboxing | Aqua Nail Studio | ASMR Ariel Rapunzel Cinderell"
      },
      {
        "source": "youtube",
        "vid": "k2oD_AN8qTo",
        "title": "Soap Carving ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP63"
      },
      {
        "source": "youtube",
        "vid": "7CztsFDCMaY",
        "title": "Soap Carving ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP15"
      },
      {
        "source": "youtube",
        "vid": "1unO-ZrXYT0",
        "title": "Soap Carving ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP25"
      },
      {
        "source": "youtube",
        "vid": "CUglXUYV8Lc",
        "title": "Sand Cutting ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP67"
      },
      {
        "source": "youtube",
        "vid": "QUDRZzgYVVw",
        "title": "Soap Carving ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP58"
      },
      {
        "source": "youtube",
        "vid": "6wLhMW_-ZIA",
        "title": "Soap Carving ASMR ! Relaxing Sounds ! Satisfying ASMR Video | RP62"
      },
      {
        "source": "youtube",
        "vid": "ppI-U0KOHmc",
        "title": "Relaxing Slime ASMR ! Most Satisfying Slime ! Satisfying ASMR Video | RP29"
      },
      {
        "source": "youtube",
        "vid": "WWymLiOIMPg",
        "title": "ASMR MUKBANG 今日食谱：一大锅辣拉面🍜+泡菜 #韩国吃货主播 #妈呀太香了 #好吃到停不下来 #美食分享 #吃货日常"
      },
      {
        "source": "youtube",
        "vid": "PtYa_Yl1rw4",
        "title": "ASMR 👂 韩式传统耳朵清洁店"
      },
      {
        "source": "youtube",
        "vid": "K8x4V2fX9FI",
        "title": "【微變態】韓國人最愛的8種聲音！為什麼韓國人那麼愛聽ASMR？｜愛莉莎莎Alisasa"
      },
      {
        "source": "youtube",
        "vid": "i3DCAnB8mkA",
        "title": "[SUB] Korean Make-up Roleplay asmr"
      },
      {
        "source": "youtube",
        "vid": "4D_1L7gbm54",
        "title": "TWO-TONEZ’s ASMR shop"
      },
      {
        "source": "youtube",
        "vid": "nqtk0sPfcMQ",
        "title": "【ASMR】舒服到暈過去的耳朵按摩+吹氣+掏耳+100%秒睡👂|Ear Whispering & Ear Massage|편안한 귀마사지+귀청소"
      },
      {
        "source": "youtube",
        "vid": "K9_2hDIAQ8c",
        "title": "ASMR 測試你的免疫敏感度Immunity Level Test"
      },
      {
        "source": "youtube",
        "vid": "jd6rKa_lQUQ",
        "title": "【ASMR助眠】温柔店员为你化妆🌸耳边轻语舒缓放松 剧情助眠 情景模拟"
      }
    ],
    "dates": [],
    "avatar": "",
    "tags": [
      "ASMR",
      "合集"
    ]
  }
];

/** 电报公开频道卡片：频道关了公开预览、无法内嵌播放，只做卡片跳转 t.me，不抓取不转存内容 */
export interface TgChannel {
  name: string;
  subs: string;
  url: string;
  tag: 'BJ' | 'ASMR';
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
  { name: '二次元ASMR', subs: '243204', url: 'https://t.me/ASMRultra', tag: 'ASMR' },
  { name: '浮音ASMR', subs: '271464', url: 'https://t.me/ASMRLNGC', tag: 'ASMR' },
  { name: 'ASMR患者', subs: '115405', url: 'https://t.me/ASMRfree666', tag: 'ASMR' },
  { name: '音声谷', subs: '233595', url: 'https://t.me/asmryinshenggu', tag: 'ASMR' },
  { name: 'ASMR/有声小说/音声', subs: '82278', url: 'https://t.me/ysxs6', tag: 'ASMR' },
  { name: 'ASMR分享', subs: '32113', url: 'https://t.me/saoyu111', tag: 'ASMR' },
  { name: 'RE_Studio ASMR圖書館', subs: '338653', url: 'https://t.me/R_E_STUDIO', tag: 'ASMR' },
  { name: '硬是睡不着ASMR分享', subs: '5947', url: 'https://t.me/ASMRsyfx', tag: 'ASMR' },
  { name: 'ASMR免费分享青柠', subs: '', url: 'https://t.me/xiaoningasmr', tag: 'ASMR' },
  { name: 'ASMR_ONE', subs: '106011', url: 'https://t.me/asmr_one_chan', tag: 'ASMR' },
];
