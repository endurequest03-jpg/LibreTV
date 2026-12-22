/**
 * BJ 切片数据：主播名单来自 kkakd.com 韩舞归档（ID / 中文名 / 平台 / 日期档）。
 * 切片全部站内内嵌播放，来源 bilibili / youtube / soop 官网 VOD，
 * 页面不留任何外站跳转链接。avatar 为主播本人照片（SOOP 官方头像等），
 * 空字符串时页面用首字母占位。更新方法：改 BJ_STREAMERS 数组后重新部署。
 */

export interface BjClip {
  source: 'bilibili' | 'youtube' | 'soop';
  /** bilibili=BV号，youtube=视频ID，soop=VOD数字ID */
  vid: string;
  title: string;
}

export interface BjStreamer {
  id: string;
  name: string;
  platform: 'SOOP' | 'PandaTV' | 'Twitch';
  archives: number;
  avatar: string;
  clips: BjClip[];
  dates: string[];
}

export const BJ_STREAMERS: BjStreamer[] = [
  {
    "id": "bks1004",
    "name": "巴卡斯",
    "platform": "SOOP",
    "archives": 15,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1b1vhBdEaw",
        "title": "BJ巴卡斯 bks1004 【可甜可咸】"
      },
      {
        "source": "bilibili",
        "vid": "BV1UN856cE4D",
        "title": "soop bks1004 바카스 巴卡斯 0818 44min"
      },
      {
        "source": "bilibili",
        "vid": "BV1sejg6mExh",
        "title": "BJ巴卡斯 bks1004 021"
      },
      {
        "source": "bilibili",
        "vid": "BV1VqvhBwEEZ",
        "title": "BJ巴卡斯 bks1004 017"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/bk/bks1004/bks1004.jpg"
  },
  {
    "id": "20000song",
    "name": "百万颂",
    "platform": "SOOP",
    "archives": 13,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1N9K16xEUK",
        "title": "【20000song -白万颂】粉"
      },
      {
        "source": "bilibili",
        "vid": "BV1ZGCQB7EoJ",
        "title": "女主播(20000song)紧身牛仔裤热舞"
      },
      {
        "source": "bilibili",
        "vid": "BV1qM4m1d7Ng",
        "title": "2024.05.08李文松 20000song"
      },
      {
        "source": "bilibili",
        "vid": "BV1Ci421X7rr",
        "title": "2024.05.13李文松 20000song"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/20/20000song/20000song.jpg"
  },
  {
    "id": "dbstmf3497",
    "name": "徐允瑟",
    "platform": "SOOP",
    "archives": 13,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1wm1FBnE4W",
        "title": "尹瑟 dbstmf3497"
      },
      {
        "source": "bilibili",
        "vid": "BV1wX6ZBeEuj",
        "title": "dbstmf3497 尹瑟 2026-01-06 纯舞蹈剪辑"
      },
      {
        "source": "bilibili",
        "vid": "BV1xCYQ66Eer",
        "title": "dbstmf3497 260806"
      },
      {
        "source": "bilibili",
        "vid": "BV1mBC9BMEhe",
        "title": "dbstmf3497 尹瑟 2025-11-15"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/db/dbstmf3497/dbstmf3497.jpg"
  },
  {
    "id": "m0m099",
    "name": "世妍",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1N8hk6rEvm",
        "title": "【m0m099 -世妍】Q弹 0921 19min"
      },
      {
        "source": "bilibili",
        "vid": "BV1EjaLzzE5n",
        "title": "【Korean BJ】m0m099_世妍 과즙세연 若隐若现的朦胧美"
      },
      {
        "source": "bilibili",
        "vid": "BV1ZYTd6kEqq",
        "title": "【m0m099-世妍】黑丝大长腿"
      },
      {
        "source": "bilibili",
        "vid": "BV1xrpGzpEFa",
        "title": "【非完整片段】果汁世妍(m0m099) - 250908"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/m0/m0m099/m0m099.jpg"
  },
  {
    "id": "mj0128",
    "name": "白河",
    "platform": "SOOP",
    "archives": 12,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1tJwKzDEfu",
        "title": "白河_mj0128"
      },
      {
        "source": "bilibili",
        "vid": "BV13QoNBGEhX",
        "title": "【性感热裤】白河(mj0128) - 25年12月29日【非完整剪辑片段】"
      },
      {
        "source": "bilibili",
        "vid": "BV1f4v9BTEaY",
        "title": "mj0128"
      },
      {
        "source": "bilibili",
        "vid": "BV16aUQBAEsH",
        "title": "SOOP 白河 백하♥-mj0128_2025-11-23-02"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/mj/mj0128/mj0128.jpg"
  },
  {
    "id": "dleh0824",
    "name": "塔妮",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1gw4m1q7cp",
        "title": "BJ塔妮2403077"
      },
      {
        "source": "bilibili",
        "vid": "BV14m42157oz",
        "title": "BJ塔妮24022710"
      },
      {
        "source": "bilibili",
        "vid": "BV1aZ421p7Di",
        "title": "BJ塔妮2403071"
      },
      {
        "source": "bilibili",
        "vid": "BV1i6p2erE5S",
        "title": "BJ塔妮5"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/dl/dleh0824/dleh0824.jpg"
  },
  {
    "id": "golaniyule0",
    "name": "狗兰",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV17oHs6oEvm",
        "title": "【性感可爱】狗兰(golaniyule0) - 26年10月03日（剪辑片段）"
      },
      {
        "source": "bilibili",
        "vid": "BV1WzvCBEEyK",
        "title": "韩舞BJ golaniyule0 狗兰qxr16(1)"
      },
      {
        "source": "bilibili",
        "vid": "BV114Vg6rEj2",
        "title": "【可爱】 狗兰(golaniyule0) - 26年06月03日"
      },
      {
        "source": "bilibili",
        "vid": "BV1xhER6LEoB",
        "title": "golaniyule0狗兰 610"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/go/golaniyule0/golaniyule0.jpg"
  },
  {
    "id": "youji5luv",
    "name": "柳智敏",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV158Yy6TEs1",
        "title": "韩国女主播유지민©SOOP🐰🐰youji5luv（最新）"
      },
      {
        "source": "bilibili",
        "vid": "BV1RpkVBAEap",
        "title": "youji5luv 2025-01-22"
      },
      {
        "source": "bilibili",
        "vid": "BV1H2c6zTEUE",
        "title": "youji5luv 2025-01-23"
      },
      {
        "source": "bilibili",
        "vid": "BV1u3iEBsEE2",
        "title": "youji5luv 2024-12-23"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/yo/youji5luv/youji5luv.jpg"
  },
  {
    "id": "gusdk2362",
    "name": "黑珍",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1iEduB4EY9",
        "title": "[AfreevaTV Live] BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "bilibili",
        "vid": "BV18juB6EELN",
        "title": "[AfreevaTV Live] SOOP BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "bilibili",
        "vid": "BV12S9ZBkEir",
        "title": "[AfreevaTV Live] BJ햄찡 黑珍 (gusdk2362) Bj Dance"
      },
      {
        "source": "bilibili",
        "vid": "BV1WEovBjEBm",
        "title": "[AfreevaTV Live] BJ햄찡 黑珍 (gusdk2362) Bj Dance 3"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gu/gusdk2362/gusdk2362.jpg"
  },
  {
    "id": "smmms2002",
    "name": "乐雅",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1iRjc6GEYU",
        "title": "【smmms2002-乐雅】摩托摇"
      },
      {
        "source": "bilibili",
        "vid": "BV1igjg6PE9Z",
        "title": "【smmms2002-乐雅】诱人 20min"
      },
      {
        "source": "bilibili",
        "vid": "BV1wn1bBaEu6",
        "title": "乐儿 smmms2002 2025-04-13 纯舞蹈剪辑"
      },
      {
        "source": "bilibili",
        "vid": "BV1bXH5zfESx",
        "title": "乐儿 smmms2002 2025-09-16_00-09"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/sm/smmms2002/smmms2002.jpg"
  },
  {
    "id": "eunyoung1238",
    "name": "雷颖",
    "platform": "SOOP",
    "archives": 18,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV137SrBdEp8",
        "title": "Lei Ying eunyoung1238 black lace"
      },
      {
        "source": "bilibili",
        "vid": "BV1h3Jw6GEZe",
        "title": "【eunyoung1238-雷颖】这也太涩了吧"
      },
      {
        "source": "bilibili",
        "vid": "BV1ugCEBrEhF",
        "title": "主播雷颖直播热舞"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/eu/eunyoung1238/eunyoung1238.jpg"
  },
  {
    "id": "eli05021212",
    "name": "艾莉",
    "platform": "PandaTV",
    "archives": 3,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1Xs421A7L5",
        "title": "韩宝贝jinricp第二季第一期艾琳ELi个人直播秀"
      },
      {
        "source": "bilibili",
        "vid": "BV1va4y1Q7j1",
        "title": "活泼的主播dnfdjssl2548 eli05021212"
      },
      {
        "source": "bilibili",
        "vid": "BV1fC4y127bw",
        "title": "好漂亮啊dnfdjssl2548 eli05021212-20230630"
      }
    ],
    "dates": [
      "2026-12-11",
      "2026-12-07",
      "2026-12-02"
    ],
    "avatar": ""
  },
  {
    "id": "mooyoo",
    "name": "金牛奶",
    "platform": "Twitch",
    "archives": 10,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1YV21BPEXf",
        "title": "13（김우유mooyoo）韩国BJ热舞直播4k修复"
      },
      {
        "source": "bilibili",
        "vid": "BV1j5yqByEmJ",
        "title": "김우유mooyoo(milkkim123) 直播片段"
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
    "avatar": ""
  },
  {
    "id": "dlswldus107",
    "name": "乔智妍",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1v5BtBcEvp",
        "title": "dlswldus107 智妍 20251217 开火车"
      },
      {
        "source": "bilibili",
        "vid": "BV1CBgx6BEw4",
        "title": "dlswldus107 260722"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/dl/dlswldus107/dlswldus107.jpg"
  },
  {
    "id": "crazycatsss",
    "name": "在熙",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1FK5R6ZEwo",
        "title": "crazycatsss"
      },
      {
        "source": "bilibili",
        "vid": "BV1Rfk1BZEZ9",
        "title": "在熙 crazycatsss 2025-11-10"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/cr/crazycatsss/crazycatsss.jpg"
  },
  {
    "id": "feel0100",
    "name": "阿丽莎",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV16x4y1W7z1",
        "title": "2024.05.14艾丽莎 feel0100"
      },
      {
        "source": "bilibili",
        "vid": "BV1BenMz9Eqi",
        "title": "아리샤-feel0100"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/fe/feel0100/feel0100.jpg"
  },
  {
    "id": "rlrlvkvk123",
    "name": "冬天",
    "platform": "SOOP",
    "archives": 8,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1WXSkBDEBL",
        "title": "【rlrlvkvk123 冬天】高质量韩国女主播 bj 热舞"
      },
      {
        "source": "bilibili",
        "vid": "BV1NxQuYBEJv",
        "title": "冬天 kyul365 20250127"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/rl/rlrlvkvk123/rlrlvkvk123.jpg"
  },
  {
    "id": "yuriyuri413",
    "name": "夏律",
    "platform": "PandaTV",
    "archives": 15,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1yvLf67ExC",
        "title": "Panda主包 夏悦 yuriyuri413"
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
    "avatar": "https://media.streamarchive.io/liverecorder-pandalive/pandalive/yuriyuri413/2026-08-18_00-02-34/preview.jpg"
  },
  {
    "id": "alswl2208",
    "name": "闵智有",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1rVjz6REDJ",
        "title": "闵智有"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/al/alswl2208/alswl2208.jpg"
  },
  {
    "id": "dlsgk1763",
    "name": "尤尼娜",
    "platform": "SOOP",
    "archives": 11,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1vjD7BAEnm",
        "title": "尤妮娜_dlsgk1763"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/dl/dlsgk1763/dlsgk1763.jpg"
  },
  {
    "id": "navi04",
    "name": "朵拉米",
    "platform": "SOOP",
    "archives": 10,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1E1tG6MEkZ",
        "title": "太太，你也不想被你丈夫知道吧 soop navi04 류안 朵拉米 0901 42min"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/na/navi04/navi04.jpg"
  },
  {
    "id": "sunaang",
    "name": "徐娜",
    "platform": "SOOP",
    "archives": 9,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV12LKf6ZEzd",
        "title": "Sunaang-Zone Ankha (Original)"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/su/sunaang/sunaang.jpg"
  },
  {
    "id": "其她-other",
    "name": "其她",
    "platform": "SOOP",
    "archives": 21,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1Z6421g7CN",
        "title": "韩国BJ 雷颖，【热舞剪辑】合集1-8"
      },
      {
        "source": "bilibili",
        "vid": "BV11X59z2Emk",
        "title": "Jeehyeoun (20250324)"
      },
      {
        "source": "bilibili",
        "vid": "BV1jNukzpE5p",
        "title": "[JINRICP Live Stream Highlights] Korean dance group JINRICP"
      },
      {
        "source": "bilibili",
        "vid": "BV1Br421L7aL",
        "title": "【Bobo】韩国主播小姐姐 BoBo热舞"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/cr/crystal85/crystal85.jpg"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/mu/muse77/muse77.jpg"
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
    "avatar": ""
  },
  {
    "id": "hanalove",
    "name": "韩恩瑟",
    "platform": "PandaTV",
    "archives": 13,
    "clips": [],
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
    "avatar": ""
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/vv/vvkk80/vvkk80.jpg"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/li/lindao3o/lindao3o.jpg"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/yu/yunhee1222/yunhee1222.jpg"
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
    "avatar": ""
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
    "avatar": ""
  },
  {
    "id": "kxxm1uu",
    "name": "单荷娜",
    "platform": "SOOP",
    "archives": 11,
    "clips": [],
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/kx/kxxm1uu/kxxm1uu.jpg"
  },
  {
    "id": "gksapdlf",
    "name": "明辉",
    "platform": "SOOP",
    "archives": 10,
    "clips": [],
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gk/gksapdlf/gksapdlf.jpg"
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
    "avatar": "https://www.topkbj.com/uploads/thumbnails/1792731026225-2fnh2a.jpg"
  },
  {
    "id": "hachu87",
    "name": "夏秋",
    "platform": "PandaTV",
    "archives": 9,
    "clips": [],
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
    "avatar": ""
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
    "avatar": ""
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gp/gpgpgpgpgpgp/gpgpgpgpgpgp.jpg"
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
    "avatar": ""
  },
  {
    "id": "tkek55",
    "name": "金裕贞",
    "platform": "SOOP",
    "archives": 7,
    "clips": [],
    "dates": [
      "2026-12-21",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-08",
      "2026-12-05",
      "2026-12-04"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/tk/tkek55/tkek55.jpg"
  },
  {
    "id": "daphnerin",
    "name": "蜜柚",
    "platform": "SOOP",
    "archives": 6,
    "clips": [],
    "dates": [
      "2026-12-16",
      "2026-12-11",
      "2026-12-06",
      "2026-12-04",
      "2026-12-02",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/da/daphnerin/daphnerin.jpg"
  },
  {
    "id": "dbsek28",
    "name": "赛拉",
    "platform": "SOOP",
    "archives": 6,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1HV7V6XEZ1",
        "title": "【dbsek28-赛拉】吊带包臀裙"
      },
      {
        "source": "bilibili",
        "vid": "BV1ECi1B7Ehw",
        "title": "dbsek28 赛拉 20260102"
      },
      {
        "source": "bilibili",
        "vid": "BV1z2E16VEab",
        "title": "【dbsek28-赛拉】蕾丝小吊带"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/db/dbsek28/dbsek28.jpg"
  },
  {
    "id": "rud9281",
    "name": "韩刚",
    "platform": "SOOP",
    "archives": 6,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1JYCRBhEkn",
        "title": "BJ韩刚 rud9281 003"
      },
      {
        "source": "bilibili",
        "vid": "BV198igBuEAK",
        "title": "rud9281-人气女主播 韩刚 2025-12-24舞蹈切片"
      },
      {
        "source": "bilibili",
        "vid": "BV1AmqzB5EfW",
        "title": "BJ韩刚 rud9281 007"
      },
      {
        "source": "bilibili",
        "vid": "BV1z7QEB5Ee6",
        "title": "韩耿 rud9281 2026-04-09"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ru/rud9281/rud9281.jpg"
  },
  {
    "id": "auddk_77",
    "name": "明雅秋",
    "platform": "Twitch",
    "archives": 5,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1ebBiBXEPS",
        "title": "【舞蹈】KBJ-2025-06-06_03-51-12 - auddk_77- - BJ 명아츄"
      }
    ],
    "dates": [
      "2026-12-16",
      "2026-12-13",
      "2026-12-06",
      "2026-12-04",
      "2026-12-01"
    ],
    "avatar": ""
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
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-15",
      "2026-12-08",
      "2026-12-03",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/eu/eukkzzang/eukkzzang.jpg"
  },
  {
    "id": "gpwl4204",
    "name": "慧智",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1Pgi5BzEX2",
        "title": "혜지♥(gpwl4204) 白色吊带裙"
      },
      {
        "source": "bilibili",
        "vid": "BV1gy4ezvECj",
        "title": "gpwl4204 (2)"
      },
      {
        "source": "bilibili",
        "vid": "BV18YmxBkEYG",
        "title": "혜지♥(gpwl4204) 上帝视角"
      }
    ],
    "dates": [
      "2026-12-15",
      "2026-12-12",
      "2026-12-06",
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gp/gpwl4204/gpwl4204.jpg"
  },
  {
    "id": "kkkku96",
    "name": "闵家喻",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1u11TYxE2T",
        "title": "AfreecaTv 闵家喻 #kkkku96 20241026"
      },
      {
        "source": "bilibili",
        "vid": "BV1dvcDzsEDT",
        "title": "韩国BJ（kkkku96）-2026-02-05"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-17",
      "2026-12-14",
      "2026-12-13",
      "2026-12-10"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/kk/kkkku96/kkkku96.jpg"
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
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-18",
      "2026-12-16",
      "2026-12-15",
      "2026-12-11"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/pi/pinktension/pinktension.jpg"
  },
  {
    "id": "tkuramatcha",
    "name": "抹茶",
    "platform": "SOOP",
    "archives": 5,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1fJRtByExZ",
        "title": "tkuramatcha"
      },
      {
        "source": "bilibili",
        "vid": "BV166DiBbE4w",
        "title": "tkuramatcha"
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-15",
      "2026-12-14",
      "2026-12-10",
      "2026-12-02"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/tk/tkuramatcha/tkuramatcha.jpg"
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
      }
    ],
    "dates": [
      "2026-12-17",
      "2026-12-14",
      "2026-12-12",
      "2026-12-06",
      "2026-12-02"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ul/ulsandodud/ulsandodud.jpg"
  },
  {
    "id": "1004ysus",
    "name": "小画家",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1vhUwBSEMh",
        "title": "BJ 1004ysus-1 哥哥跑吧嗡嗡"
      },
      {
        "source": "bilibili",
        "vid": "BV1vhUwBSE1L",
        "title": "BJ 1004ysus-2 哥哥跑吧嗡嗡"
      },
      {
        "source": "bilibili",
        "vid": "BV1e6rKByEuX",
        "title": "BJ大白兔 1004ysus 033"
      },
      {
        "source": "bilibili",
        "vid": "BV1o612B6Eg3",
        "title": "BJ 1004ysus 韩国女主播 (8)"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-18",
      "2026-12-13",
      "2026-12-05"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/10/1004ysus/1004ysus.jpg"
  },
  {
    "id": "2do2do2",
    "name": "朵怡",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1QfvXBxEq2",
        "title": "#朵怡 #도이 #2do2do2 蕾丝吊带裙，身材曼妙"
      }
    ],
    "dates": [
      "2026-12-19",
      "2026-12-11",
      "2026-12-08",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/2d/2do2do2/2do2do2.jpg"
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
      }
    ],
    "dates": [
      "2026-12-12",
      "2026-12-11",
      "2026-12-06",
      "2026-12-03"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ba/babyrimi/babyrimi.jpg"
  },
  {
    "id": "dearhal",
    "name": "韩雅",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1K1q8BRE6M",
        "title": "BJ韩雅 dearhal 006"
      },
      {
        "source": "bilibili",
        "vid": "BV1WHiEBmE2T",
        "title": "dearhal 沈清伊 20251230"
      }
    ],
    "dates": [
      "2026-12-15",
      "2026-12-14",
      "2026-12-05",
      "2026-12-03"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/de/dearhal/dearhal.jpg"
  },
  {
    "id": "hanny27",
    "name": "玫瑰",
    "platform": "SOOP",
    "archives": 4,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1ZrW9z4EUA",
        "title": "Rose Jam♥(hanny27) 2025-10-05 07-03-10_1080p_SOS"
      }
    ],
    "dates": [
      "2026-12-14",
      "2026-12-10",
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ha/hanny27/hanny27.jpg"
  },
  {
    "id": "aidaid00",
    "name": "尤彩琳",
    "platform": "SOOP",
    "archives": 3,
    "clips": [],
    "dates": [
      "2026-12-15",
      "2026-12-14",
      "2026-12-08"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ai/aidaid00/aidaid00.jpg"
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
      }
    ],
    "dates": [
      "2026-12-11",
      "2026-12-10",
      "2026-12-02"
    ],
    "avatar": ""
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
      }
    ],
    "dates": [
      "2026-12-08",
      "2026-12-05",
      "2026-12-02"
    ],
    "avatar": ""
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
      }
    ],
    "dates": [
      "2026-12-16",
      "2026-12-08",
      "2026-12-07"
    ],
    "avatar": "https://kbjus.com/u3/9246ea6cfa70276f37dd72adbcba5674.jpg"
  },
  {
    "id": "bumzi98",
    "name": "哈妮妮",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1rNrjBEE7h",
        "title": "bumzi98 哈妮妮"
      },
      {
        "source": "bilibili",
        "vid": "BV1wYTx6wExM",
        "title": "【bumzi98-哈妮妮】不准打老师"
      },
      {
        "source": "bilibili",
        "vid": "BV1ZeiDBZENt",
        "title": "bumzi98 哈妮妮"
      },
      {
        "source": "bilibili",
        "vid": "BV1oaywB5E4M",
        "title": "哈妮妮 하니니 bumzi98"
      }
    ],
    "dates": [
      "2026-11-18",
      "2026-11-17"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/bu/bumzi98/bumzi98.jpg"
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
      }
    ],
    "dates": [
      "2026-12-20",
      "2026-12-06"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gm/gmlsk7541/gmlsk7541.jpg"
  },
  {
    "id": "hahop123",
    "name": "素恩",
    "platform": "PandaTV",
    "archives": 2,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1GKjP6CEqM",
        "title": "【hahop123-素恩】大姐姐"
      }
    ],
    "dates": [
      "2026-12-05",
      "2026-12-01"
    ],
    "avatar": ""
  },
  {
    "id": "kmj87990",
    "name": "彩景",
    "platform": "SOOP",
    "archives": 2,
    "clips": [],
    "dates": [
      "2026-12-21",
      "2026-12-20"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/km/kmj87990/kmj87990.jpg"
  },
  {
    "id": "ohhanna",
    "name": "吴汉娜",
    "platform": "PandaTV",
    "archives": 2,
    "clips": [],
    "dates": [
      "2026-12-10",
      "2026-12-05"
    ],
    "avatar": ""
  },
  {
    "id": "sol3712",
    "name": "韩璐",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV15kuLzGExp",
        "title": "BJ 韩璐Haru S2 sol3712 - CBZ"
      },
      {
        "source": "bilibili",
        "vid": "BV1gASYBPEoq",
        "title": "BJ 하루S2 (Haru S2) -  New Thang by RedFoo(4K_HD)"
      }
    ],
    "dates": [
      "2026-12-12",
      "2026-12-05"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/so/sol3712/sol3712.jpg"
  },
  {
    "id": "tnwl9630",
    "name": "苏吉",
    "platform": "SOOP",
    "archives": 2,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1Zu411M7jw",
        "title": "【BJ-苏吉】"
      },
      {
        "source": "bilibili",
        "vid": "BV1jw411U7Qh",
        "title": "【BJ-苏吉】苏吉的天空之女5"
      },
      {
        "source": "bilibili",
        "vid": "BV1zN41187kP",
        "title": "【BJ-苏吉】苏吉的蓝精灵舞2"
      },
      {
        "source": "bilibili",
        "vid": "BV1Dj41117Sm",
        "title": "【BJ-苏吉】苏吉的天空之女4"
      }
    ],
    "dates": [
      "2026-12-21",
      "2026-12-01"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/tn/tnwl9630/tnwl9630.jpg"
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
      }
    ],
    "dates": [
      "2026-12-07",
      "2026-12-03"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/yo/youjamjam/youjamjam.jpg"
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
      }
    ],
    "dates": [
      "2026-12-21"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/fl/flower1023/flower1023.jpg"
  },
  {
    "id": "jdabyeol2",
    "name": "郑多星",
    "platform": "SOOP",
    "archives": 1,
    "clips": [],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/jd/jdabyeol2/jdabyeol2.jpg"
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
    "avatar": ""
  },
  {
    "id": "kjjeong0609",
    "name": "韩宥河",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV17BuQzDEZv",
        "title": "迷人眼的BJ主播 kjjeong0609"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/kj/kjjeong0609/kjjeong0609.jpg"
  },
  {
    "id": "namuh0926",
    "name": "蔡诗雅",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1VPTY6NEU9",
        "title": "蔡时雅性感热舞afreeca namuh0926"
      },
      {
        "source": "bilibili",
        "vid": "BV13yRRBVEUB",
        "title": "蔡时雅_namuh0926"
      },
      {
        "source": "bilibili",
        "vid": "BV1asRyBjEGF",
        "title": "蔡时雅_namuh0926"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/na/namuh0926/namuh0926.jpg"
  },
  {
    "id": "tildaaa",
    "name": "蒂尔达",
    "platform": "SOOP",
    "archives": 1,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1NiUTBQEoT",
        "title": "【tildaaa】高质量韩国女主播热舞"
      },
      {
        "source": "bilibili",
        "vid": "BV11c96BpEJJ",
        "title": "【Tildaaa复播】k-pop热舞"
      },
      {
        "source": "bilibili",
        "vid": "BV1HJ1bBwEy4",
        "title": "蒂尔达 tildaaa 2025-09-23 纯舞蹈剪辑（不用充电，可完整观看）"
      }
    ],
    "dates": [
      "2026-12-20"
    ],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/ti/tildaaa/tildaaa.jpg"
  },
  {
    "id": "world1104",
    "name": "世溪",
    "platform": "Twitch",
    "archives": 1,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV15wSNBcEU3",
        "title": "【world1104】高质量韩国女主播 bj 热舞 砸瓦鲁多"
      }
    ],
    "dates": [
      "2026-10-14"
    ],
    "avatar": ""
  },
  {
    "id": "13457457832",
    "name": "云朵",
    "platform": "PandaTV",
    "archives": 0,
    "clips": [],
    "dates": [],
    "avatar": ""
  },
  {
    "id": "beatberry_314",
    "name": "光莓",
    "platform": "Twitch",
    "archives": 0,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1DxEm6vEee",
        "title": "kbj主播_beatberry_314_跳舞"
      },
      {
        "source": "bilibili",
        "vid": "BV13W8gzkEZv",
        "title": "beatberry直播热舞录屏1"
      },
      {
        "source": "bilibili",
        "vid": "BV1ww8gzoET2",
        "title": "beatberry 直播热舞 大摆锤phut hon remix"
      },
      {
        "source": "bilibili",
        "vid": "BV1eVuHzxE25",
        "title": "berry_3.14_offical"
      }
    ],
    "dates": [],
    "avatar": ""
  },
  {
    "id": "glglehddl",
    "name": "塔米米",
    "platform": "SOOP",
    "archives": 0,
    "clips": [
      {
        "source": "bilibili",
        "vid": "BV1xjA6zyEF1",
        "title": "【glglehddl】타미미♥ 塔米米"
      },
      {
        "source": "bilibili",
        "vid": "BV1e7iSBDEsU",
        "title": "glglehddl 塔米米 2024-06-05 纯舞蹈剪辑"
      },
      {
        "source": "bilibili",
        "vid": "BV1NeJM6DE4U",
        "title": "塔米米2025-10-07_glglehddl"
      },
      {
        "source": "bilibili",
        "vid": "BV1m1r1BCEpz",
        "title": "glglehddl 塔米米 20260112"
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/gl/glglehddl/glglehddl.jpg"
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
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/mm/mm3mmm/mm3mmm.jpg"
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
      }
    ],
    "dates": [],
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/nl/nlke0600/nlke0600.jpg"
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
    "avatar": "https://profile.img.sooplive.co.kr/LOGO/se/seosils2/seosils2.jpg"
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
      }
    ],
    "dates": []
  }
];
