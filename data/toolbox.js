/*
 * 掌上星布谷地 · 工具箱数据
 * ------------------------------------------------------------
 * 数据来源：布谷工具箱（bugu.nsun200512.cc）的 /api/neighbors 与 /api/starsea
 * 收录：10 位友邻 / 3 张星海地图 / 43 个点位 / 181 种物种
 *
 * 图片已本地化到 assets/toolbox/，统一为 WebP。
 * 文本可以在网页右上角的「编辑」模式里直接修改，修改保存在浏览器 localStorage；
 * 点「导出内容」会下载 content-overrides.json，放进 data/ 目录即可对所有访客生效。
 */

window.TOOLBOX_DATA = {
  "neighbors": [
    {
      "name": "云果",
      "portrait": "./assets/toolbox/neighbors/portrait-b8b70bd22c.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-567275a8f2.webp",
      "profile": {
        "origin": "禾夏",
        "originIcon": "./assets/toolbox/neighbors/origin-cdad968054.webp",
        "birthday": "9月19日",
        "job": "种植家",
        "introTitle": "粒粒皆辛苦，蔬果配五谷",
        "introText": "云果趴在田地里，认真检查蔬果作物们，喝饱水了嘛、吃肥料了嘛、被虫咬了嘛？要好好长大结果，让大家吃得丰富多彩。\r\n吓、吓一跳……胆小腼腆的云果又被突然出现的人，吓得双手举高高，害羞到冒烟。",
        "likes": [
          {
            "name": "外婆菜饭",
            "icon": "./assets/toolbox/neighbors/item-547f9cbf7e.webp",
            "detail": "外婆菜饭就是把各种蔬菜，\r\n和香糯的大米，加些些酱油、猪油，\r\n一起炒炒焖焖，能量满满的好吃。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "竹香苹果冰",
            "icon": "./assets/toolbox/neighbors/item-6b54279491.webp",
            "detail": "竹香苹果冰是我会做的东西里，\r\n绝对不会做砸的一个~！\r\n苹果的甜，竹叶的香，最佳配比。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "苹果",
            "icon": "./assets/toolbox/neighbors/item-a584e34933.webp",
            "detail": "苹果的甜味，刚刚好~！\r\n每次去星海，我都要装满满一背包，\r\n有苹果，万事足。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "竹子",
            "icon": "./assets/toolbox/neighbors/item-ee008e6699.webp",
            "detail": "我家周围是一片竹林，所以嘛，\r\n大家都喜欢用竹子做各种东西，\r\n而且风吹竹林的声音，好好听~！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "农牧装饰",
            "icon": "",
            "detail": "我虽然没啥子装修屋子的心得，\r\n但农牧装饰在家里随便摆摆，\r\n就会像田园农场一样好看~！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "绿色",
            "icon": "",
            "detail": "种子发芽的颜色，就是绿色，\r\n也是我长大的那片竹林的颜色，\r\n看到就觉得安逸~！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "红色",
            "icon": "",
            "detail": "红色是太阳的颜色，\r\n也是好多果子成熟的颜色，\r\n看到就觉得温暖、好吃。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "肥料",
            "icon": "",
            "detail": "我们想要身体好，就要吃好喝好营养好。\r\n蔬果作物想要结果好，就要土壤肥力够。\r\n这肥料是它们最最喜欢吃的了~！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "竹制",
            "icon": "",
            "detail": "过去屋里的家具，都是竹制的，\r\n有竹子的清香和韧劲儿，又乖又实用，\r\n摆在家里，就像……我还是住在竹林里。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "黑色",
            "icon": "",
            "detail": "以前看到植物变黑，救不回来了，\r\n就觉得那是无能为力的颜色……\r\n一下子心情就不好了~！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "塑料",
            "icon": "",
            "detail": "从小嘛，周围有塑料的味道我就咳，\r\n姥姥老讲我抵抗力不足，\r\n每天清早拉着我锻炼，我只好告别懒觉了。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "给星球的作物浇水，让作物长得更好。",
            "icon": "",
            "detail": "“人可三日无食，不可一日无水”，\r\n蔬果作物也一样需要充足的水分，\r\n我就帮着你浇浇水，看它们好好长大结果。",
            "ability": "作物浇水",
            "abilityText": "（亲密度达到5级解锁）\r\n云果会帮忙给星球上的作物浇水"
          },
          {
            "name": "在家门口种各种蔬果作物，让大家吃更好。",
            "icon": "",
            "detail": "我家门口的土壤，很有肥力的。\r\n如果你想吃好吃的，又不想自己种蔬果作物……\r\n我就在家门口种些些，你能随时拿去吃。",
            "ability": "蔬果作物园",
            "abilityText": "（亲密度达到8级解锁）\r\n可在星球上布置蔬果作物园， 让云果种植"
          }
        ]
      }
    },
    {
      "name": "伊佐奇",
      "portrait": "./assets/toolbox/neighbors/portrait-92bc0278df.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-0f872682a9.webp",
      "profile": {
        "origin": "禾夏",
        "originIcon": "./assets/toolbox/neighbors/origin-cdad968054.webp",
        "birthday": "7月22日",
        "job": "斗虫训练师",
        "introTitle": "勇气、永不言败——",
        "introText": "咻——甲虫飞过，伊佐奇一头扎入草丛中。\r\n扑通！可惜又一次因为摔倒而和心仪的甲虫失之交臂。\r\n\r\n笑着拍走头上沾着的小草，伊佐奇马上又再奔跑起来——失败没关系，他有不断挑战的勇气。",
        "likes": [
          {
            "name": "独角仙",
            "icon": "./assets/toolbox/neighbors/item-0d76501242.webp",
            "detail": "每一只大兜丸（独角仙）——\r\n长得都有自己的特色，\r\n我、一眼就能认出来~！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "野趣犬屋",
            "icon": "./assets/toolbox/neighbors/item-bdb2fe1147.webp",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "黄金大兜丸雕像",
            "icon": "./assets/toolbox/neighbors/item-d3778c5b2e.webp",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "独角仙米面包",
            "icon": "./assets/toolbox/neighbors/item-26c9f881da.webp",
            "detail": "",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "甲虫",
            "icon": "",
            "detail": "无论什么样子的兜丸（甲虫），\r\n我都会付出10000000分精力去培养、是也！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "黄色",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "街道装饰",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "运动",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "木制",
            "icon": "",
            "detail": "木制家具，\r\n结实、耐用，而且关键的时候——\r\n可以作为有些兜丸的备用粮！\r\n\r\n当——然，我也喜欢——\r\n不是喜欢吃的意思，是、嗯呜……\r\n单纯的喜欢！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "鱼",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "古典",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "亲密度达到8级解锁",
            "icon": "",
            "detail": "",
            "ability": "传奇斗虫对战",
            "abilityText": "（亲密度达到8级解锁）\r\n可与伊佐奇进行斗虫对战"
          }
        ]
      }
    },
    {
      "name": "多杰朗",
      "portrait": "./assets/toolbox/neighbors/portrait-9e5c870a0e.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-644ed61077.webp",
      "profile": {
        "origin": "禾夏",
        "originIcon": "./assets/toolbox/neighbors/origin-cdad968054.webp",
        "birthday": "5月2日",
        "job": "制帽师",
        "introTitle": "将好运做成帽子",
        "introText": "帽子摊位上，魁梧的多杰朗如山稳坐，沉下心编织帽子。\r\n\r\n一顶帽子完成，抬头时无边无际的红霞卷着黄昏而来，今天也是震撼的一天。\r\n\r\n愿这顶帽子，能为那位客人带去好运，吉祥如意。",
        "likes": [
          {
            "name": "冬虫夏草煲",
            "icon": "./assets/toolbox/neighbors/item-e0da9a3cf0.webp",
            "detail": "冬虫夏草煲是老牧民的秘方菜，\r\n吃一锅，壮如牛。\r\n不止美味能形容的震撼。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "牧流云制帽箱",
            "icon": "./assets/toolbox/neighbors/item-43c922279a.webp",
            "detail": "牧流云制帽箱是我设计的，\r\n最耐用的制帽箱，\r\n不管受到多大冲撞，都不坏！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "红色",
            "icon": "",
            "detail": "红色让我感觉，\r\n置身于黄昏的火烧云中……\r\n偶尔也会梦到小时候的天空。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "橙色",
            "icon": "",
            "detail": "以前跟着老牧民们登山，\r\n荒山被阳光照成橙色，\r\n一路望不到头，与天相连。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "浪漫",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "藤草",
            "icon": "",
            "detail": "藤草的家具哼！清爽。\r\n就像草木编的帽子一样，\r\n天然就有旷野的气息，像回到了草原牧场。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含海鲜",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "烧烤",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "头部饰品",
            "icon": "",
            "detail": "嗯哞……我想只要能戴在头上，\r\n肯定都会带来好运，\r\n我收藏了哼！多头部饰品。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "甲虫",
            "icon": "",
            "detail": "以前放牧，牛羊群周围全是飞来吸血的虫，\r\n再厚的皮毛，也防不胜防。\r\n但只要疯跑起来，就不会被虫困住！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "金属",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "希望我做的帽子，能让你每天头顶好运。",
            "icon": "",
            "detail": "我卖的每一顶帽子，都是我手工制作，\r\n哼！期待你每天来找我，\r\n抽选帽子，抽选好运。",
            "ability": "制帽师的好运帽",
            "abilityText": "（亲密度达到2级解锁）\r\n可每天向多杰朗购买一个帽子礼盒\r\n\r\n螃蟹帽子制作成功（亲密度达到4级解锁）\r\n螃蟹帽子加入多杰朗的每日帽子礼盒\r\n\r\n小狗帽子制作成功（亲密度达到6级解锁）\r\n小狗帽子加入多杰朗的每日帽子礼盒"
          }
        ]
      }
    },
    {
      "name": "蛮蛮",
      "portrait": "./assets/toolbox/neighbors/portrait-413e0bfc35.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-6fda0a9c08.webp",
      "profile": {
        "origin": "禾夏",
        "originIcon": "./assets/toolbox/neighbors/origin-cdad968054.webp",
        "birthday": "2月22日",
        "job": "武打演员",
        "introTitle": "咏春，蛮蛮。",
        "introText": "演员试镜会，被例行问到“为什么想要成为一个演员”时，蛮蛮摆出了一个漂亮的“问手”姿势。\r\n\r\n嚯——哈！一招一式，窥见江湖、侠气、义海、豪情……\r\n“不想让最喜欢的东西就此落幕”，她的理由“就係咁简单”。",
        "likes": [
          {
            "name": "桃林侠风木人桩",
            "icon": "./assets/toolbox/neighbors/item-9e4acffe4e.webp",
            "detail": "武打电影的时代标志，\r\n自然是桃林侠风木人桩。\r\n\r\n当然，它对我来说，\r\n不只是一个时代的标志，\r\n还是我喜欢的“朋友”兼“对手”。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "桃林侠风梅花桩",
            "icon": "./assets/toolbox/neighbors/item-b148774295.webp",
            "detail": "桃林侠风梅花桩……\r\n现在的我，需要三步才能跳上去。\r\n而最厉害的武打演员，只需要一步。\r\n\r\n不过，我相信，\r\n抱着对桃林侠风梅花桩的热爱，\r\n终有一日，我会练就“一步登天”之功。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "专业放映机",
            "icon": "./assets/toolbox/neighbors/item-08775696eb.webp",
            "detail": "小时候，最期待就是周末去看露天电影。\r\n每次散场后，我都会站在专业放映机前面，\r\n盯着看很久很久。\r\n\r\n现在长大了，看见专业放映机，\r\n还是喜欢到“舍不得走”。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "白色",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "黑色",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含水果",
            "icon": "",
            "detail": "吃不完，可以用来做甜品。\r\n还可以煲汤。\r\n\r\n阿妈教落，“多食生果身体好”。\r\n含水果的食物，\r\n再多我都可以照单全收。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "拖鞋",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "浅黄循环回收箱",
            "icon": "./assets/toolbox/neighbors/item-55e7810d2a.webp",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "辣椒",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "亲密度达到6级解锁",
            "icon": "",
            "detail": "",
            "ability": "咏春切磋",
            "abilityText": "（亲密度达到6级解锁）\r\n可与蛮蛮进行咏春切磋"
          }
        ]
      }
    },
    {
      "name": "萨飞里",
      "portrait": "./assets/toolbox/neighbors/portrait-750e9c3bdb.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-2950889bad.webp",
      "profile": {
        "origin": "塔法",
        "originIcon": "./assets/toolbox/neighbors/origin-534943a443.webp",
        "birthday": "8月8日",
        "job": "探险向导",
        "introTitle": "我和我的耳朵随时都在。",
        "introText": "总是有计划，永远有办法，旅途中的任何困难都能以最奇妙又不可思议的方式解决。\r\n\r\n要是真碰上什么大难题，那就——转转耳朵，再来一条美味的烤鱼吧！\r\n\r\n放轻松，好点子会像风滚草一样，自己冒出来。",
        "likes": [
          {
            "name": "拾穗麦草垛",
            "icon": "./assets/toolbox/neighbors/item-15d73055cf.webp",
            "detail": "拾穗麦草垛既能作为隐蔽的掩体，\r\n又可以站在上面观察四周，非常实用。\r\n\r\n如果垒得再高一点。\r\n肯定能看得更远——下次一定要试试！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "黄花仙人球盆栽",
            "icon": "./assets/toolbox/neighbors/item-dbddc0c9c2.webp",
            "detail": "显然，球形是仙人掌科的植物里\r\n最完美的形态。\r\n\r\n由此可见，\r\n黄花仙人球盆栽也就是最完美的盆栽！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "手作虎斑猫玩偶",
            "icon": "./assets/toolbox/neighbors/item-6fae302845.webp",
            "detail": "看到这个手作虎斑猫玩偶的时候，\r\n就像看到了我的一个朋友——\r\n他小时候就长这样，圆滚滚的，很有趣。\r\n\r\n但他跑起来特别快，比我快多了，\r\n总是第一个追上猎物的那个。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "骄阳橙运动鞋",
            "icon": "./assets/toolbox/neighbors/item-f9eaf880d0.webp",
            "detail": "经常在野外行走的人都知道，\r\n一双好鞋有多么重要——\r\n毕竟，不是哪里都有平坦的大路的。\r\n\r\n说起来，要是按一起走过的路来论的话，\r\n骄阳橙运动鞋应该是我的生死之交。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "落日原风滚草",
            "icon": "./assets/toolbox/neighbors/item-97795c75a6.webp",
            "detail": "每次向风许愿的时候，\r\n都会期待下一秒睁开眼就能看到——\r\n风滚草。\r\n\r\n只要有落日原风滚草出现，\r\n就代表愿望一定会成真。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "烧烤",
            "icon": "",
            "detail": "哈拉卡 哈拉卡 哈依那 巴拉卡（欲速则不达），\r\n烧烤是最讲究火候和时间配合的烹饪方式。\r\n\r\n秘诀是——“慢，就是快”，\r\n就像在野外探险一样，\r\n付出足够的耐心才能收获真正的宝藏。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "棕色",
            "icon": "",
            "detail": "棕色是无论在哪儿\r\n都不会让人觉得突兀的颜色，\r\n可以说，它就是“安全”的代名词。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "藤草",
            "icon": "",
            "detail": "保持凉爽舒适的居家环境有利于身心健康，\r\n比如在太阳热情地不像话的地方，\r\n轻便透气的藤草类家具总是更受欢迎。\r\n\r\n不过要我说的话，\r\n每个人都该感受一下藤草编织的那种，\r\n属于大自然的粗粝感。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "果蔬沙拉",
            "icon": "./assets/toolbox/neighbors/item-4e9154089b.webp",
            "detail": "这是……果蔬沙拉？！\r\n虽然是很健康的味道，但……\r\n很可惜，我的食谱上没有它。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "浴缸",
            "icon": "",
            "detail": "之前也经常听朋友们感慨，旅途奔波后在浴缸里泡一泡很惬意……\r\n但是，\r\n我从小一泡澡就会感冒，\r\n所以……还是留给更需要它的人吧！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "饮品",
            "icon": "",
            "detail": "不是我不想尝试新事物，\r\n主要是喝太多饮品的话会比较麻烦，\r\n尤其是在野外的时候，咳咳。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "合理的分工，是特别合作探险的第一步。",
            "icon": "",
            "detail": "种星人只需要准备一些物资，\r\n规划路线、外出探险的事，交给我就好。\r\n我已经开始期待更多新发现了！",
            "ability": "特别合作探险",
            "abilityText": "（亲密度达到5级解锁）\r\n可与萨飞里进行探险合作"
          }
        ]
      }
    },
    {
      "name": "哈佩诺",
      "portrait": "./assets/toolbox/neighbors/portrait-dfb1fbe0ee.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-9931df8f2e.webp",
      "profile": {
        "origin": "塔法",
        "originIcon": "./assets/toolbox/neighbors/origin-534943a443.webp",
        "birthday": "12月7日",
        "job": "星海巡查员",
        "introTitle": "交规千万条，安全最重要。",
        "introText": "她的目光是划定交通秩序的量尺，是星海航路的绝对法则。\r\n\r\n但危险之中，也会毫不犹豫地为求助者撕开航路。\r\n\r\n因为秩序，也是为了守护。",
        "likes": [
          {
            "name": "泊光启航氛围灯",
            "icon": "./assets/toolbox/neighbors/item-6e94beb76d.webp",
            "detail": "泊光启航氛围灯能在黑暗中提供一缕光，\r\n与其说它能提供一种氛围感的情绪价值，\r\n倒不如说——\r\n\r\n它更像是一盏生活的信号灯，\r\n看见红灯，提醒自己休息一下；\r\n看见绿灯，那么，放飞一阵未尝不可。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "卡拉红汁炖肉",
            "icon": "./assets/toolbox/neighbors/item-ed3ba76262.webp",
            "detail": "卡拉红汁炖肉的秘诀在于红酒酱汁的用量控制，\r\n千万别手抖放多了，\r\n查酒驾的时候我可不会手软。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "泊光充能书柜",
            "icon": "./assets/toolbox/neighbors/item-d97b2af833.webp",
            "detail": "泊光充能书柜，字面意义上的“充能”，\r\n你明白吗——\r\n给大脑和精神的充能。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "有电充电桩",
            "icon": "./assets/toolbox/neighbors/item-2c3143e60a.webp",
            "detail": "有电充电桩不会像某些八个出口的路口一样。\r\n插上，等着，搞定——\r\n逻辑清晰，值得表扬。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "彩色",
            "icon": "",
            "detail": "彩色是——五彩斑斓的黑？\r\n呵，这个的形容真有意思。\r\n\r\n彩色，能在视网膜上形成强烈刺激，\r\n对于我这种需要时刻保持敏锐的人来说，\r\n算是一种积极的感官训练。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "炖菜",
            "icon": "",
            "detail": "如果有人质疑炖菜，\r\n我只会感觉遗憾，\r\n它的美味超出了单细胞生物狭隘的认知。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "木制",
            "icon": "",
            "detail": "你以为我对木制品的喜欢是为什么？\r\n易塑、温润、有香气——都不是。\r\n危险的时候使用它，比喊破喉咙有用多了。不能指望每个违反星海交规的人都有教养，\r\n除非我的手里握着它。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "眼镜",
            "icon": "",
            "detail": "戴上眼镜，\r\n能帮我看清生物的多样性。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "笔记本电脑",
            "icon": "./assets/toolbox/neighbors/item-e61b5041c8.webp",
            "detail": "笔记本电脑？不——\r\n任何需要我凑近才能看清的内容，\r\n其保密等级都值得怀疑。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "玻璃",
            "icon": "",
            "detail": "如果哪天我要移民外星球，\r\n一定是为了远离这里越来越多的玻璃。\r\n嘶——真刺眼！\r\n这些反光扎眼的东西会影响我的视觉判断，\r\n它让我看起来有八只眼睛！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "交规千万条，安全最重要。",
            "icon": "",
            "detail": "星海交通知识问答——\r\n把交规刻进肌肉记忆，让平安成为本能反应。\r\n交规问答的题库越狠，意外就离你越远。",
            "ability": "趣味交通问答",
            "abilityText": "（亲密度达到6级解锁）\r\n可以和哈佩诺进行趣味交通问答"
          }
        ]
      }
    },
    {
      "name": "缇卡",
      "portrait": "./assets/toolbox/neighbors/portrait-62d8294ed9.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-1e8c6dd22b.webp",
      "profile": {
        "origin": "塔法",
        "originIcon": "./assets/toolbox/neighbors/origin-534943a443.webp",
        "birthday": "8月16日",
        "job": "农学生",
        "introTitle": "今天、更成熟一点点！",
        "introText": "耶一！一起来种八达达吧~！\r\n\r\n不管是会飞的八达达、还是会发光的八达达，大的小的长的扁的缇卡统统都要培育看看！\r\n\r\n说不定哪天，超厉害的八达达就真的成熟结果了嗯嗯！",
        "likes": [
          {
            "name": "牛油果",
            "icon": "./assets/toolbox/neighbors/item-1d44c814e3.webp",
            "detail": "在我还是小孩子的时候，\r\n每天接触牛油果，所以我很喜欢。\r\n可以说它代表了我的童年，嗯嗯。\r\n\r\n每次看到牛油果，我就想起果园里的场景，\r\n哎，不知不觉，离家这么远。\r\n成为大人，就是要承受这些吧，嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "时尚黑猫眼墨镜",
            "icon": "./assets/toolbox/neighbors/item-7c25c49b48.webp",
            "detail": "哼哼，时尚黑猫眼墨镜是我的秘密武器。\r\n戴上之后，眼神就会变得神秘，我很喜欢！\r\n高深莫测……这就是大人气息，嗯嗯！\r\n\r\n而且而且，时尚黑猫眼墨镜是太阳的开关！\r\n戴上去之后，太阳的光就被关小了，\r\n摘果子的时候我也喜欢戴它！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "百果甜甜圈",
            "icon": "./assets/toolbox/neighbors/item-348b0286a5.webp",
            "detail": "百果甜甜圈不是有一百种水果，\r\n是同一种水果，放了一百个！\r\n特——别大！超——级好！嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "果果乐实验箱",
            "icon": "./assets/toolbox/neighbors/item-f4613c03f5.webp",
            "detail": "我喜欢果果乐实验箱。\r\n用实验箱做实验，师哥师姐们都这么做。\r\n站在前面就显得很专业嗯嗯。\r\n\r\n不过，就算是用实验箱，实验也总失败……\r\n失、失败也是大人经常要体会的事，\r\n失败了重新再来就行，嗯嗯。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "毛线",
            "icon": "",
            "detail": "毛线做的东西，软软的，\r\n妈妈经常穿这样软软的披肩。\r\n我很喜欢！\r\n\r\n靠在妈妈的披肩上听她讲故事的场景，\r\n一晃眼已经过去……大概两年！\r\n这就是长大吧，嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "木制",
            "icon": "",
            "detail": "我在老家生活的地方，到处都是果树。\r\n只要摸到木制的物品，\r\n就会有种亲切感。\r\n\r\n我很喜欢木制的物品，\r\n但触摸时也会感受到悲伤，\r\n难道这就是所谓的乡愁，嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "绿色",
            "icon": "",
            "detail": "喜欢绿色！\r\n绿色里能长出五颜六色的水果，\r\n绿色就是很厉害的颜色嗯嗯！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "树生水果",
            "icon": "",
            "detail": "八达达！就是一种树生水果！\r\n我和树生水果更亲近，地上长的我也喜欢。\r\n李子苹果芒果菠萝百香果……好吃嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "农牧装饰",
            "icon": "",
            "detail": "我喜欢农牧装饰，\r\n农牧装饰都很漂亮~！\r\n以前果园里也有这样的装饰。\r\n\r\n等我有一个八达达果园，\r\n我也要放这种装饰嗯嗯。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含水果",
            "icon": "",
            "detail": "含水果的食物，都很好吃！\r\n甜甜的，还有特殊的香味~。\r\n让我想起太阳照着果园的场景，我喜欢！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "学术用品",
            "icon": "",
            "detail": "和学术用品有关的东西，\r\n都很无趣，\r\n拿在手里就想睡觉。\r\n大、大人们难道不这样吗？",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "杂草",
            "icon": "./assets/toolbox/neighbors/item-9dc2a70b4b.webp",
            "detail": "杂草会抢走果树的营养，\r\n让果树不能成为大个子。\r\n要把杂草清理干净——！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "除草，是成为果农的基本功。",
            "icon": "",
            "detail": "杂草会抢走果树的营养，\r\n让果树不能成为大个子，\r\n所以要把杂草清理干净。\r\n\r\n而且昨天拔干净了，第二天又会长出来，\r\n所以每天都要除草嗯嗯。",
            "ability": "除草实践课",
            "abilityText": "（亲密度达到4级解锁）\r\n可以让缇卡帮忙清理星球上的杂草"
          }
        ]
      }
    },
    {
      "name": "热贝尔",
      "portrait": "./assets/toolbox/neighbors/portrait-6d5cc62d1d.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-3b8ad9a47a.webp",
      "profile": {
        "origin": "诺森",
        "originIcon": "./assets/toolbox/neighbors/origin-4f30fd03f4.webp",
        "birthday": "2月9日",
        "job": "宝石小匠",
        "introTitle": "叛逆、自由、还有……炖肉！",
        "introText": "蹲在屋顶，蹲在车顶，是谁喜欢从高处看着那些追捕自己的人？\r\n有着宝石般眼睛的热贝尔，讨厌任何规训。\r\n寻找矿石，踹飞禁令，是她最擅长的两件事。",
        "likes": [
          {
            "name": "流金石",
            "icon": "./assets/toolbox/neighbors/item-1306c2b002.webp",
            "detail": "流金石很贵，\r\n但我不喜欢，\r\n谁规定贵的东西一定要被喜欢？\r\n\r\n不，我喜欢的不是流金石，\r\n是把这么贵重的东西送给我的……你，\r\n种星人。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "轰炸大菇肉",
            "icon": "./assets/toolbox/neighbors/item-951cadca4e.webp",
            "detail": "嗷呜——是轰炸大菇肉！\r\n好香，是肉的香味！\r\n\r\n闻起来是肉的，怎么就不算肉呢？\r\n尝尝，你多吃点，嗯！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "绿色",
            "icon": "",
            "detail": "绿色，\r\n是萤石中最漂亮的一种颜色，\r\n喜欢、嗷~呜！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "石制",
            "icon": "",
            "detail": "夜里，我喜欢坐在山顶上，\r\n闭上眼睛，安静地听。\r\n如果周围有不错的矿石，我能感觉到。\r\n\r\n当然，周围有石制的好东西时，\r\n也感觉的到……\r\n感觉爪子痒痒的，想挠、嗷——呜！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "青色",
            "icon": "",
            "detail": "青色，和我的眼睛一样的颜色。\r\n虽然我的家人都是金色瞳孔，\r\n我看起来，不太一样……\r\n\r\n反正没人规定得和大家一样，\r\n我就这样，青色的眼睛，\r\n青色的，喜欢。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "荤菜",
            "icon": "",
            "detail": "有股很香的味道！\r\n你在做什么好吃的吗？\r\n今天只吃了7顿……\r\n\r\n如果有荤菜，请叫我，谢谢嗷——呜！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "冰箱",
            "icon": "",
            "detail": "什么？已经错过了早饭和午饭时间？！\r\n那我岂不是——\r\n错过了六顿好吃的肉？！\r\n\r\n超大容量的冰箱，\r\n是避免这种悲剧的最好方法！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "素菜",
            "icon": "",
            "detail": "小时候大人经常对我说，\r\n“不吃蔬菜容易营养不良。”\r\n很好，我的脂肪说它们希望营养不良。\r\n\r\n所以，别给我素菜，\r\n我的脂肪说它们不喜欢这个。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "古典",
            "icon": "",
            "detail": "这是什么？！古典风格？\r\n是决斗的暗示？\r\n嗷呜~你不会指望我喜欢这个吧？",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "塑料",
            "icon": "",
            "detail": "不喜欢塑料做的，不管家具还是衣服，\r\n嗷……挠起来一点都不趁手。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "想知道今天有没有好运？不如，问问石头！",
            "icon": "",
            "detail": "你不觉得砸开石头，\r\n打开内藏乾坤的瞬间很刺激吗？\r\n来，左手，右手，猜一个石？",
            "ability": "好运猜石",
            "abilityText": "（亲密度达到4级解锁）\r\n可请热贝尔帮忙猜石"
          }
        ]
      }
    },
    {
      "name": "绵朵莉",
      "portrait": "./assets/toolbox/neighbors/portrait-80505fe92e.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-52ddeb5d89.webp",
      "profile": {
        "origin": "诺森",
        "originIcon": "./assets/toolbox/neighbors/origin-4f30fd03f4.webp",
        "birthday": "7月5日",
        "job": "玩偶设计师",
        "introTitle": "把美好的回忆、咩成毛绒绒的玩偶",
        "introText": "绵朵莉笑眯眯地，为手里的奶油蛋糕装饰上奶呼呼的帽子……\r\n\r\n仔细一看，原来这片小蛋糕，是人生中幸福的时刻，做成的治愈小玩偶。",
        "likes": [
          {
            "name": "杂草",
            "icon": "./assets/toolbox/neighbors/item-9dc2a70b4b.webp",
            "detail": "散步的时候，\r\n就会闻到好新鲜的杂草气息，\r\n难道，有杂草感应到了我的喜爱？\r\n\r\n看起来简单的材料，\r\n其实是我喜欢的、\r\n手抓食，啊不……，是、手工、使用材料。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "眠月睡袍",
            "icon": "./assets/toolbox/neighbors/item-c0a65e6911.webp",
            "detail": "你找到了我喜爱的眠月睡袍？\r\n其实，不单单是因为它看上去，\r\n毛绒绒、蓬~松松。\r\n\r\n而且穿上它，会让我感到放松、\r\n想……软咩咩地躺下来，\r\n惬意~咩哒！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "云朵小饼干",
            "icon": "./assets/toolbox/neighbors/item-9487f77146.webp",
            "detail": "这个云朵小饼干，\r\n是我散步中看到的蓝天白云！\r\n边想着你，边散步。\r\n\r\n就会变得饿饿的！\r\n这时候，小饼干就成为了很完美的、\r\n能填饱蓬~松松肚子的食物。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "毛绒天空玩偶",
            "icon": "./assets/toolbox/neighbors/item-769de059e5.webp",
            "detail": "家具里那个，毛绒天空玩偶，\r\n是云朵给我的灵感呐。\r\n有一次，我梦到我在云朵里打着盹儿……\r\n\r\n然后，有一个“大耳朵”，\r\n在云朵里忽闪忽闪……\r\n后来才发现，那是一个热气球！\r\n\r\n原来，我是在热气球节上睡着了！\r\n于是，我就把梦中的大耳朵，\r\n缝纫成了让我喜爱的大玩偶。\r\n\r\n我想，那可以用来想象……\r\n在天空中睡觉的感觉……\r\n那确实是，蓬~松松的，治愈呐。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "玩偶",
            "icon": "",
            "detail": "我喜欢在家里，\r\n给这些毛绒绒的小家伙留一个地方，\r\n不管搬家多少次，玩偶都是我的宝贝。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "蓝色",
            "icon": "",
            "detail": "我喜欢天空的蓝色，\r\n不同的蓝，包容着天空的深邃、广阔，\r\n即使看再多次，也会有不一样的感受。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "白色",
            "icon": "",
            "detail": "你发现了呐？\r\n我喜欢像云朵一样，\r\n蓬~松松的白色。\r\n\r\n填充毛绒玩偶的白色，\r\n和点缀着天空的白色，\r\n都是治愈的、包容的白。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "连衣裙",
            "icon": "",
            "detail": "",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含番茄",
            "icon": "",
            "detail": "酸酸甜甜的，好看又好吃，\r\n可以当做水果，也可以当做食材。\r\n怎么会有番茄这么完美的存在？\r\n\r\n只要是用番茄烹饪，\r\n食物就会变得鲜艳可爱，\r\n就像玩偶的感觉。我很喜欢。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "鲜花",
            "icon": "",
            "detail": "是的，我喜欢自然的鲜花，\r\n那让我想到草地……\r\n和玩偶的灵感！",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "金属",
            "icon": "",
            "detail": "想到就仿佛听到了电流声……\r\n令人害怕的金属物品，\r\n我不是很喜欢，抱歉……",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "海岸生物",
            "icon": "",
            "detail": "只是想起来，\r\n就会觉得好像被咸咸的海水淹没了……\r\n海里的小家伙，我不太亲近。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含海鲜",
            "icon": "",
            "detail": "其实，我不懂含海鲜菜肴的烹饪技巧。\r\n在经历过被蛰、被钳，和撬不开的贝壳后，\r\n我彻底放弃了海鲜加工。\r\n\r\n对我来说，还是把海里小家伙的灵感，\r\n咩成可爱的毛绒小玩偶，\r\n更加好呐。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "玩偶——创想交换！",
            "icon": "",
            "detail": "珍贵的创意和灵感，\r\n就像偶尔划过天边的蓝天白云，\r\n用创想卡——抓住它们！\r\n\r\n我愿意，用玩偶来交换你的灵感，\r\n多出来的创想卡，\r\n就交给我吧。",
            "ability": "兑换玩偶",
            "abilityText": "（亲密度达到2级解锁）\r\n可用创想卡从绵朵莉处兑换玩偶"
          }
        ]
      }
    },
    {
      "name": "鹤玉",
      "portrait": "./assets/toolbox/neighbors/portrait-22c0db764a.webp",
      "avatar": "./assets/toolbox/neighbors/avatar-3520ac840a.webp",
      "profile": {
        "origin": "禾夏",
        "originIcon": "./assets/toolbox/neighbors/origin-cdad968054.webp",
        "birthday": "2月15日",
        "job": "温泉馆老板",
        "introTitle": "温泉加孜然，道法也自然。",
        "introText": "随心养生便是温泉焚香，打坐冥想，早睡早起，多喝热水。\r\n\r\n道骨仙风便是大冷天也拿着羽扇，仪态很重要，心态更重要。\r\n\r\n情绪良好，长命百岁，毕竟“生死之前无大事”。",
        "likes": [
          {
            "name": "鹤长生书法组",
            "icon": "./assets/toolbox/neighbors/item-e443842316.webp",
            "detail": "时时练习书法，时时自省吾身。\r\n若是没有了鹤长生书法组，\r\n我也不知如何……写长生。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "地三鲜",
            "icon": "./assets/toolbox/neighbors/item-cba5ede1d1.webp",
            "detail": "若是不知今日吃什么，\r\n简单——\r\n整一锅地三鲜满足所有营养。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "得闲茶炉",
            "icon": "./assets/toolbox/neighbors/item-52a3fd1b4c.webp",
            "detail": "多喝热水，自然需要用得闲茶炉将水烧开，\r\n自然放凉至三十五度到四十度，\r\n这样最接近人体体温，喝着不刺激肠胃。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "goodwill": [
          {
            "name": "白色",
            "icon": "",
            "detail": "黑与白，阴与阳，\r\n乾坤初定，循环往复。\r\n白色，自然是我的喜好。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "黑色",
            "icon": "",
            "detail": "黑与白，是与非，善与恶，\r\n万事万物，于自然中对立统一。\r\n黑色，自然是我的喜好。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "甜点",
            "icon": "",
            "detail": "甜点糖分颇高，\r\n对身体多少有些负担。\r\n但偶尔，偶尔整点吃，应该……无妨！",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "浴缸",
            "icon": "",
            "detail": "晨起泡药浴神清气爽，\r\n睡前泡药浴活血助眠，\r\n家中有浴缸自然会便宜许多。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "水景",
            "icon": "",
            "detail": "儿时的家依着河流湖泊，\r\n家里人自然会整许多水景，\r\n有时水面上，比陆地上还热闹。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "dislikes": [
          {
            "name": "含鱼",
            "icon": "",
            "detail": "仙道贵生，无量度人。\r\n一切血性之物皆有灵，可修道成仙。\r\n菜肴里含鱼，我是不吃的。",
            "ability": "",
            "abilityText": ""
          },
          {
            "name": "含海鲜",
            "icon": "",
            "detail": "仙道贵生，无量度人。\r\n一切血性之物皆有灵，可修道成仙。\r\n菜肴里含海鲜，我是不吃的。",
            "ability": "",
            "abilityText": ""
          }
        ],
        "about": [
          {
            "name": "三测未公布",
            "icon": "",
            "detail": "该友邻的能力尚未知晓。",
            "ability": "",
            "abilityText": ""
          }
        ]
      }
    }
  ],
  "icons": {
    "likes": "./assets/toolbox/starsea/icon-likes.webp",
    "dislikes": "./assets/toolbox/starsea/icon-dislikes.webp",
    "about": "./assets/toolbox/starsea/icon-about.webp",
    "birthday": "./assets/toolbox/starsea/icon-birthday.webp"
  },
  "starsea": {
    "maps": [
      {
        "code": "H83",
        "name": "禾夏H83区",
        "note": "",
        "image": "./assets/toolbox/starsea/map-H83.webp",
        "thumb": "./assets/toolbox/starsea/thumb-H83.webp",
        "points": [
          {
            "name": "由此前往塔法T31区",
            "type": "StarDoor",
            "typeName": "星门",
            "typeIcon": "./assets/toolbox/starsea/type-StarDoor.webp",
            "special": true,
            "x": 69.834,
            "y": 9,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-c0971c180e.webp",
            "note": "通往其他星球的门"
          },
          {
            "name": "小屋屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 59.063,
            "y": 22.438,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              15,
              11,
              12,
              13,
              130,
              169
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "礁石屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 33.279,
            "y": 33.379,
            "speciesIds": [
              17,
              149,
              18,
              20,
              19,
              22,
              157,
              21,
              124,
              125,
              14,
              11,
              12,
              13,
              164,
              181
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "海滨之屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 33.767,
            "y": 45.019,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              14,
              23,
              24,
              25,
              143,
              173
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-8a8a59e6ca.webp",
            "note": ""
          },
          {
            "name": "水车屿",
            "type": "SPFish",
            "typeName": "鱼类",
            "typeIcon": "./assets/toolbox/starsea/type-SPFish.webp",
            "special": false,
            "x": 42.568,
            "y": 40.88,
            "speciesIds": [
              145,
              48,
              119,
              55,
              56,
              53,
              49,
              51,
              54,
              62,
              146,
              150,
              66,
              59,
              120,
              148,
              117,
              70,
              68,
              14,
              88,
              94,
              97,
              141,
              176
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "湖心屿",
            "type": "Fish",
            "typeName": "河鱼",
            "typeIcon": "./assets/toolbox/starsea/type-Fish.webp",
            "special": false,
            "x": 49.903,
            "y": 35.952,
            "speciesIds": [
              145,
              48,
              119,
              55,
              56,
              53,
              49,
              51,
              54,
              14,
              25,
              163,
              172
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-334467f400.webp",
            "note": ""
          },
          {
            "name": "秋风屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 56.655,
            "y": 43.009,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              16,
              111
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-2f9c311c38.webp",
            "note": ""
          },
          {
            "name": "篝夜屿",
            "type": "SeaFish",
            "typeName": "海鱼",
            "typeIcon": "./assets/toolbox/starsea/type-SeaFish.webp",
            "special": false,
            "x": 30.189,
            "y": 54.043,
            "speciesIds": [
              62,
              146,
              150,
              61,
              66,
              59,
              120,
              148,
              117,
              70,
              68,
              14,
              11,
              12,
              13,
              135,
              168
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-f25f3119da.webp",
            "note": ""
          },
          {
            "name": "禾夏H83区",
            "type": "Station",
            "typeName": "传送点",
            "typeIcon": "./assets/toolbox/starsea/type-Station.webp",
            "special": true,
            "x": 43.181,
            "y": 56.268,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-89061c8c8c.webp",
            "note": ""
          },
          {
            "name": "灰矿屿",
            "type": "Ore",
            "typeName": "矿石",
            "typeIcon": "./assets/toolbox/starsea/type-Ore.webp",
            "special": false,
            "x": 49.703,
            "y": 52.74,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              14,
              88,
              94,
              97,
              100,
              101,
              103,
              102,
              132,
              170
            ],
            "specialty": "流金石/石英/铁矿/碎石",
            "header": "./assets/toolbox/starsea/header-33c0d5bee6.webp",
            "note": ""
          },
          {
            "name": "双滩屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 58.617,
            "y": 58.422,
            "speciesIds": [
              17,
              149,
              18,
              20,
              19,
              22,
              157,
              21,
              124,
              125,
              15,
              23,
              24,
              25,
              134,
              167
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-52486979b3.webp",
            "note": ""
          },
          {
            "name": "蒜园屿",
            "type": "Crops",
            "typeName": "本地农作物",
            "typeIcon": "./assets/toolbox/starsea/type-Crops.webp",
            "special": false,
            "x": 36.858,
            "y": 69.13,
            "speciesIds": [
              145,
              48,
              119,
              55,
              56,
              53,
              49,
              51,
              54,
              14,
              88,
              94,
              97,
              105,
              109,
              104
            ],
            "specialty": "大蒜",
            "header": "./assets/toolbox/starsea/header-8bc88ee59f.webp",
            "note": ""
          },
          {
            "name": "竹夜屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 45.982,
            "y": 69.752,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              145,
              119,
              123,
              55,
              53,
              58,
              49,
              51,
              54,
              50,
              27,
              127,
              131,
              182
            ],
            "specialty": "竹子",
            "header": "./assets/toolbox/starsea/header-7c43761658.webp",
            "note": ""
          },
          {
            "name": "花园之屿",
            "type": "TidesStar",
            "typeName": "漂流星",
            "typeIcon": "./assets/toolbox/starsea/type-TidesStar.webp",
            "special": false,
            "x": 55.282,
            "y": 73.516,
            "speciesIds": [
              1,
              126,
              2,
              3,
              4,
              5,
              147,
              6,
              7,
              8,
              9,
              10,
              14,
              15
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "由此前往沐雪季·禾夏H84区",
            "type": "StarDoor",
            "typeName": "星门",
            "typeIcon": "./assets/toolbox/starsea/type-StarDoor.webp",
            "special": true,
            "x": 57.144,
            "y": 90.142,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-9b95076991.webp",
            "note": "通往其他星球的门"
          }
        ]
      },
      {
        "code": "H84",
        "name": "沐雪季·禾夏H84区",
        "note": "",
        "image": "./assets/toolbox/starsea/map-H84.webp",
        "thumb": "./assets/toolbox/starsea/thumb-H84.webp",
        "points": [
          {
            "name": "由此前往禾夏H83区",
            "type": "StarDoor",
            "typeName": "星门",
            "typeIcon": "./assets/toolbox/starsea/type-StarDoor.webp",
            "special": true,
            "x": 62.733,
            "y": 4.223,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-89061c8c8c.webp",
            "note": "通往其他星球的门"
          },
          {
            "name": "矿山之屿",
            "type": "Ore",
            "typeName": "矿石",
            "typeIcon": "./assets/toolbox/starsea/type-Ore.webp",
            "special": false,
            "x": 55.684,
            "y": 36.999,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              26,
              11,
              12,
              13,
              127,
              129,
              100,
              101,
              103
            ],
            "specialty": "流金石/石英/铁矿/碎石",
            "header": "./assets/toolbox/starsea/header-a51c20a26b.webp",
            "note": ""
          },
          {
            "name": "夜泊之屿",
            "type": "SPFish",
            "typeName": "鱼类",
            "typeIcon": "./assets/toolbox/starsea/type-SPFish.webp",
            "special": false,
            "x": 48.988,
            "y": 48.557,
            "speciesIds": [
              115,
              116,
              152,
              53,
              42,
              58,
              43,
              44,
              49,
              50,
              57,
              114,
              46,
              62,
              63,
              61,
              66,
              67,
              71,
              160,
              59,
              70,
              68,
              60,
              144,
              64,
              15,
              86,
              91,
              89
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-2b5dbb5647.webp",
            "note": ""
          },
          {
            "name": "桥栈迷踪露屿",
            "type": "TidesStar",
            "typeName": "漂流星",
            "typeIcon": "./assets/toolbox/starsea/type-TidesStar.webp",
            "special": false,
            "x": 60.901,
            "y": 50.331,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              48,
              115,
              116,
              53,
              42,
              58,
              43,
              44,
              49,
              57,
              114,
              46,
              14,
              23
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-afdf3b930c.webp",
            "note": ""
          },
          {
            "name": "夜栀之屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 31.82,
            "y": 58.483,
            "speciesIds": [
              73,
              18,
              19,
              77,
              22,
              79,
              74,
              82,
              75,
              83,
              78,
              81,
              14,
              86,
              91,
              89
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-247d4142ef.webp",
            "note": ""
          },
          {
            "name": "沐雪季·禾夏H84区",
            "type": "Station",
            "typeName": "传送点",
            "typeIcon": "./assets/toolbox/starsea/type-Station.webp",
            "special": true,
            "x": 51.697,
            "y": 61.89,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-9b95076991.webp",
            "note": ""
          },
          {
            "name": "莓果之屿",
            "type": "Crops",
            "typeName": "本地农作物",
            "typeIcon": "./assets/toolbox/starsea/type-Crops.webp",
            "special": false,
            "x": 61.825,
            "y": 62.704,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              48,
              115,
              116,
              152,
              53,
              42,
              58,
              43,
              44,
              49,
              57,
              114,
              46,
              15,
              106,
              110,
              108
            ],
            "specialty": "蓝莓",
            "header": "./assets/toolbox/starsea/header-98728082fe.webp",
            "note": ""
          },
          {
            "name": "竹音流水之屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 33.908,
            "y": 68.94,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              48,
              152,
              53,
              42,
              58,
              43,
              44,
              49,
              57,
              114,
              46,
              27,
              86,
              91,
              89
            ],
            "specialty": "竹子",
            "header": "./assets/toolbox/starsea/header-fc003038b6.webp",
            "note": ""
          },
          {
            "name": "峡湾之屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 71.572,
            "y": 68.198,
            "speciesIds": [
              73,
              18,
              19,
              77,
              22,
              79,
              74,
              82,
              75,
              83,
              78,
              81,
              14,
              11,
              12,
              13
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-037856fcfb.webp",
            "note": ""
          },
          {
            "name": "流水湖心之屿",
            "type": "Fish",
            "typeName": "河鱼",
            "typeIcon": "./assets/toolbox/starsea/type-Fish.webp",
            "special": false,
            "x": 43.123,
            "y": 79.115,
            "speciesIds": [
              48,
              115,
              116,
              152,
              53,
              42,
              58,
              43,
              44,
              49,
              57,
              114,
              46,
              14,
              23,
              24,
              25
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-685f89b59b.webp",
            "note": ""
          },
          {
            "name": "镜泊之屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 53.368,
            "y": 74.469,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              48,
              115,
              116,
              152,
              53,
              42,
              58,
              43,
              44,
              49,
              57,
              114,
              46,
              32,
              88,
              94,
              97
            ],
            "specialty": "迎客松",
            "header": "./assets/toolbox/starsea/header-16894b463e.webp",
            "note": ""
          },
          {
            "name": "风车小港之屿",
            "type": "SeaFish",
            "typeName": "海鱼",
            "typeIcon": "./assets/toolbox/starsea/type-SeaFish.webp",
            "special": false,
            "x": 49.491,
            "y": 88.038,
            "speciesIds": [
              62,
              63,
              66,
              67,
              71,
              160,
              59,
              70,
              68,
              60,
              144,
              64,
              14,
              15,
              86,
              91,
              89
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-a3a43ecc0c.webp",
            "note": ""
          },
          {
            "name": "夜影蜓风之屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 43.24,
            "y": 63.24,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              14,
              86,
              91,
              89
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-bac0c0148f.webp",
            "note": ""
          },
          {
            "name": "游园之屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 63.98,
            "y": 76.14,
            "speciesIds": [
              1,
              158,
              159,
              2,
              39,
              4,
              5,
              6,
              7,
              38,
              41,
              37,
              35,
              40,
              15,
              88,
              94,
              97
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-cf733d9337.webp",
            "note": ""
          }
        ]
      },
      {
        "code": "T31",
        "name": "塔法T31区",
        "note": "",
        "image": "./assets/toolbox/starsea/map-T31.webp",
        "thumb": "./assets/toolbox/starsea/thumb-T31.webp",
        "points": [
          {
            "name": "果园屿",
            "type": "Crops",
            "typeName": "本地农作物",
            "typeIcon": "./assets/toolbox/starsea/type-Crops.webp",
            "special": false,
            "x": 41.972,
            "y": 27.234,
            "speciesIds": [
              1,
              2,
              113,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              48,
              121,
              56,
              53,
              47,
              49,
              45,
              52,
              29,
              30,
              183,
              107
            ],
            "specialty": "火龙果",
            "header": "./assets/toolbox/starsea/header-8a9e0164ed.webp",
            "note": ""
          },
          {
            "name": "夜岸屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 49.683,
            "y": 25.626,
            "speciesIds": [
              1,
              156,
              2,
              113,
              122,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              121,
              153,
              154,
              53,
              58,
              47,
              49,
              45,
              50,
              28,
              93,
              99,
              87
            ],
            "specialty": "芒果",
            "header": "./assets/toolbox/starsea/header-c7a84dc9bc.webp",
            "note": ""
          },
          {
            "name": "夜虫屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 59.069,
            "y": 24.916,
            "speciesIds": [
              1,
              156,
              2,
              113,
              122,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              29,
              30,
              85,
              98,
              96,
              161,
              179
            ],
            "specialty": "火龙果",
            "header": "",
            "note": ""
          },
          {
            "name": "港岸屿",
            "type": "SeaFish",
            "typeName": "海鱼",
            "typeIcon": "./assets/toolbox/starsea/type-SeaFish.webp",
            "special": false,
            "x": 35.592,
            "y": 40.77,
            "speciesIds": [
              62,
              155,
              65,
              66,
              69,
              59,
              70,
              68,
              30,
              85,
              98,
              96,
              137,
              177
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "夜市屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 61.4,
            "y": 35.931,
            "speciesIds": [
              151,
              18,
              19,
              77,
              22,
              80,
              84,
              76,
              72,
              29,
              30,
              95,
              90,
              92,
              139,
              175
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "塔法T31区",
            "type": "Station",
            "typeName": "传送点",
            "typeIcon": "./assets/toolbox/starsea/type-Station.webp",
            "special": true,
            "x": 47.476,
            "y": 41.726,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-c0971c180e.webp",
            "note": ""
          },
          {
            "name": "矿谷屿",
            "type": "Ore",
            "typeName": "矿石",
            "typeIcon": "./assets/toolbox/starsea/type-Ore.webp",
            "special": false,
            "x": 53.151,
            "y": 42.08,
            "speciesIds": [
              1,
              2,
              113,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              29,
              93,
              99,
              87,
              100,
              101,
              103,
              140,
              171
            ],
            "specialty": "流金石/石英/铁矿",
            "header": "./assets/toolbox/starsea/header-d12b025357.webp",
            "note": ""
          },
          {
            "name": "高瀑屿",
            "type": "Fish",
            "typeName": "河鱼",
            "typeIcon": "./assets/toolbox/starsea/type-Fish.webp",
            "special": false,
            "x": 39.382,
            "y": 52.439,
            "speciesIds": [
              48,
              121,
              153,
              154,
              56,
              53,
              47,
              49,
              45,
              52,
              29,
              95,
              90,
              92,
              133,
              165
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-1dfc5594d8.webp",
            "note": ""
          },
          {
            "name": "小罐屿",
            "type": "SPFish",
            "typeName": "鱼类",
            "typeIcon": "./assets/toolbox/starsea/type-SPFish.webp",
            "special": false,
            "x": 34.194,
            "y": 57.897,
            "speciesIds": [
              48,
              121,
              153,
              154,
              56,
              53,
              47,
              49,
              45,
              52,
              62,
              155,
              65,
              66,
              69,
              59,
              70,
              68,
              30,
              93,
              99,
              87,
              142,
              178
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-fa7d44c740.webp",
            "note": ""
          },
          {
            "name": "蓝洞屿",
            "type": "Seafood",
            "typeName": "海鲜",
            "typeIcon": "./assets/toolbox/starsea/type-Seafood.webp",
            "special": false,
            "x": 46.62,
            "y": 53.05,
            "speciesIds": [
              17,
              151,
              18,
              20,
              19,
              22,
              80,
              84,
              76,
              72,
              30,
              85,
              98,
              96,
              138,
              174
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "掌刺屿",
            "type": "LocalSpecialties",
            "typeName": "本地特产",
            "typeIcon": "./assets/toolbox/starsea/type-LocalSpecialties.webp",
            "special": false,
            "x": 60.529,
            "y": 49.365,
            "speciesIds": [
              1,
              2,
              113,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              48,
              121,
              153,
              154,
              56,
              53,
              47,
              49,
              45,
              52,
              29,
              31,
              95,
              90,
              92,
              136,
              166
            ],
            "specialty": "仙人掌",
            "header": "./assets/toolbox/starsea/header-cf80a81cf7.webp",
            "note": ""
          },
          {
            "name": "栅栏屿",
            "type": "Insect",
            "typeName": "昆虫",
            "typeIcon": "./assets/toolbox/starsea/type-Insect.webp",
            "special": false,
            "x": 49.551,
            "y": 61.251,
            "speciesIds": [
              1,
              2,
              113,
              4,
              5,
              34,
              33,
              6,
              7,
              36,
              29,
              30,
              128,
              162,
              180
            ],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-58c483e1be.webp",
            "note": ""
          },
          {
            "name": "陶罐之屿",
            "type": "TidesStar",
            "typeName": "漂流星",
            "typeIcon": "./assets/toolbox/starsea/type-TidesStar.webp",
            "special": false,
            "x": 62.638,
            "y": 68.873,
            "speciesIds": [
              48,
              121,
              153,
              154,
              56,
              53,
              47,
              49,
              45,
              52,
              30
            ],
            "specialty": null,
            "header": "",
            "note": ""
          },
          {
            "name": "由此前往禾夏H83区",
            "type": "StarDoor",
            "typeName": "星门",
            "typeIcon": "./assets/toolbox/starsea/type-StarDoor.webp",
            "special": true,
            "x": 73.31,
            "y": 87.448,
            "speciesIds": [],
            "specialty": null,
            "header": "./assets/toolbox/starsea/header-89061c8c8c.webp",
            "note": "通往其他星球的门"
          }
        ]
      }
    ],
    "species": [
      {
        "id": 1,
        "name": "疆星步甲",
        "displayName": "疆星步甲",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "S",
        "isletSpecialty": false,
        "detail": "它是个冷酷无情的杀手，对它的猎物来说。",
        "icon": "./assets/toolbox/starsea/species-1.webp"
      },
      {
        "id": 95,
        "name": "黄美人蕉",
        "displayName": "黄美人蕉",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从黄美人蕉株上采摘下来的黄美人蕉，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-95.webp"
      },
      {
        "id": 130,
        "name": "向日葵双耳陶罐",
        "displayName": "创想卡：向日葵双耳陶罐",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵双耳陶罐的创想卡，用于学习如何制作向日葵双耳陶罐。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-130.webp"
      },
      {
        "id": 165,
        "name": "橙美人蕉种子",
        "displayName": "橙美人蕉种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "橙美人蕉的种子，可以种出橙美人蕉。",
        "icon": "./assets/toolbox/starsea/species-165.webp"
      },
      {
        "id": 90,
        "name": "橙美人蕉",
        "displayName": "橙美人蕉",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从橙美人蕉株上采摘下来的橙美人蕉，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-90.webp"
      },
      {
        "id": 127,
        "name": "杜鹃花丛",
        "displayName": "杜鹃花丛",
        "kind": "灌木丛",
        "kindName": "灌木丛",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-127.webp"
      },
      {
        "id": 131,
        "name": "向日葵拱门",
        "displayName": "创想卡：向日葵拱门",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵拱门的创想卡，用于学习如何制作向日葵拱门。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-131.webp"
      },
      {
        "id": 166,
        "name": "红美人蕉种子",
        "displayName": "红美人蕉种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "红美人蕉的种子，可以种出红美人蕉。",
        "icon": "./assets/toolbox/starsea/species-166.webp"
      },
      {
        "id": 92,
        "name": "红美人蕉",
        "displayName": "红美人蕉",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从红美人蕉株上采摘下来的红美人蕉，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-92.webp"
      },
      {
        "id": 132,
        "name": "向日葵流水池",
        "displayName": "创想卡：向日葵流水池",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵流水池的创想卡，用于学习如何制作向日葵流水池。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-132.webp"
      },
      {
        "id": 167,
        "name": "黄美人蕉种子",
        "displayName": "黄美人蕉种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "黄美人蕉的种子，可以种出黄美人蕉。",
        "icon": "./assets/toolbox/starsea/species-167.webp"
      },
      {
        "id": 111,
        "name": "栀子花丛",
        "displayName": "栀子花丛",
        "kind": "灌木丛",
        "kindName": "灌木丛",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的栀子花丛。",
        "icon": "./assets/toolbox/starsea/species-111.webp"
      },
      {
        "id": 133,
        "name": "向日葵砖火炉",
        "displayName": "创想卡：向日葵砖火炉",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵砖火炉的创想卡，用于学习如何制作向日葵砖火炉。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-133.webp"
      },
      {
        "id": 168,
        "name": "黄大花马齿苋种子",
        "displayName": "黄大花马齿苋种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "黄大花马齿苋的种子，可以种出黄大花马齿苋。",
        "icon": "./assets/toolbox/starsea/species-168.webp"
      },
      {
        "id": 134,
        "name": "向日葵编织吊椅",
        "displayName": "创想卡：向日葵编织吊椅",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵编织吊椅的创想卡，用于学习如何制作向日葵编织吊椅。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-134.webp"
      },
      {
        "id": 169,
        "name": "白大花马齿苋种子",
        "displayName": "白大花马齿苋种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "白大花马齿苋的种子，可以种出白大花马齿苋。",
        "icon": "./assets/toolbox/starsea/species-169.webp"
      },
      {
        "id": 128,
        "name": "鹤望兰丛",
        "displayName": "鹤望兰丛",
        "kind": "灌木丛",
        "kindName": "灌木丛",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-128.webp"
      },
      {
        "id": 135,
        "name": "向日葵路灯",
        "displayName": "创想卡：向日葵路灯",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵路灯的创想卡，用于学习如何制作向日葵路灯。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-135.webp"
      },
      {
        "id": 170,
        "name": "紫大花马齿苋种子",
        "displayName": "紫大花马齿苋种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "紫大花马齿苋的种子，可以种出紫大花马齿苋。",
        "icon": "./assets/toolbox/starsea/species-170.webp"
      },
      {
        "id": 136,
        "name": "向日葵遮阳伞",
        "displayName": "创想卡：向日葵遮阳伞",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵遮阳伞的创想卡，用于学习如何制作向日葵遮阳伞。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-136.webp"
      },
      {
        "id": 171,
        "name": "白风铃草种子",
        "displayName": "白风铃草种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "白风铃草的种子，可以种出白风铃草。",
        "icon": "./assets/toolbox/starsea/species-171.webp"
      },
      {
        "id": 129,
        "name": "南天竹丛",
        "displayName": "南天竹丛",
        "kind": "灌木丛",
        "kindName": "灌木丛",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-129.webp"
      },
      {
        "id": 137,
        "name": "拾穗心形挂饰",
        "displayName": "创想卡：拾穗心形挂饰",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗心形挂饰的创想卡，用于学习如何制作拾穗心形挂饰。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-137.webp"
      },
      {
        "id": 172,
        "name": "青风铃草种子",
        "displayName": "青风铃草种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "青风铃草的种子，可以种出青风铃草。",
        "icon": "./assets/toolbox/starsea/species-172.webp"
      },
      {
        "id": 138,
        "name": "拾穗方桌",
        "displayName": "创想卡：拾穗方桌",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗方桌的创想卡，用于学习如何制作拾穗方桌。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-138.webp"
      },
      {
        "id": 173,
        "name": "黄风铃草种子",
        "displayName": "黄风铃草种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "黄风铃草的种子，可以种出黄风铃草。",
        "icon": "./assets/toolbox/starsea/species-173.webp"
      },
      {
        "id": 2,
        "name": "独角仙",
        "displayName": "独角仙",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "威武的大角只用来和同类争斗。",
        "icon": "./assets/toolbox/starsea/species-2.webp"
      },
      {
        "id": 139,
        "name": "拾穗椅",
        "displayName": "创想卡：拾穗椅",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗椅的创想卡，用于学习如何制作拾穗椅。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-139.webp"
      },
      {
        "id": 174,
        "name": "青紫罗兰种子",
        "displayName": "青紫罗兰种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "青紫罗兰的种子，可以种出青紫罗兰。",
        "icon": "./assets/toolbox/starsea/species-174.webp"
      },
      {
        "id": 11,
        "name": "紫罗兰",
        "displayName": "紫罗兰",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从紫罗兰株上采摘下来的紫罗兰，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-11.webp"
      },
      {
        "id": 93,
        "name": "黄大花马齿苋",
        "displayName": "黄大花马齿苋",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从黄大花马齿苋株上采摘下来的黄大花马齿苋，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-93.webp"
      },
      {
        "id": 140,
        "name": "拾穗路灯",
        "displayName": "创想卡：拾穗路灯",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗路灯的创想卡，用于学习如何制作拾穗路灯。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-140.webp"
      },
      {
        "id": 175,
        "name": "紫罗兰种子",
        "displayName": "紫罗兰种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "紫罗兰的种子，可以种出紫罗兰。",
        "icon": "./assets/toolbox/starsea/species-175.webp"
      },
      {
        "id": 12,
        "name": "粉紫罗兰",
        "displayName": "粉紫罗兰",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从粉紫罗兰株上采摘下来的粉紫罗兰，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-12.webp"
      },
      {
        "id": 99,
        "name": "紫大花马齿苋",
        "displayName": "紫大花马齿苋",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从紫大花马齿苋株上采摘下来的紫大花马齿苋，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-99.webp"
      },
      {
        "id": 141,
        "name": "拾穗长椅",
        "displayName": "创想卡：拾穗长椅",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗长椅的创想卡，用于学习如何制作拾穗长椅。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-141.webp"
      },
      {
        "id": 176,
        "name": "粉紫罗兰种子",
        "displayName": "粉紫罗兰种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "粉紫罗兰的种子，可以种出粉紫罗兰。",
        "icon": "./assets/toolbox/starsea/species-176.webp"
      },
      {
        "id": 13,
        "name": "青紫罗兰",
        "displayName": "青紫罗兰",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从青紫罗兰株上采摘下来的青紫罗兰，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-13.webp"
      },
      {
        "id": 87,
        "name": "白大花马齿苋",
        "displayName": "白大花马齿苋",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从白大花马齿苋株上采摘下来的白大花马齿苋，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-87.webp"
      },
      {
        "id": 142,
        "name": "拾穗麦草垛",
        "displayName": "创想卡：拾穗麦草垛",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗麦草垛的创想卡，用于学习如何制作拾穗麦草垛。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-142.webp"
      },
      {
        "id": 177,
        "name": "青小丽花种子",
        "displayName": "青小丽花种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "青小丽花的种子，可以种出青小丽花。",
        "icon": "./assets/toolbox/starsea/species-177.webp"
      },
      {
        "id": 14,
        "name": "苹果树",
        "displayName": "苹果树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的苹果树，\r\n会结出成熟的苹果。\r\n\r\n产物：苹果、原木",
        "icon": "./assets/toolbox/starsea/species-14.webp"
      },
      {
        "id": 143,
        "name": "拾穗黄昏墙纸",
        "displayName": "创想卡：拾穗黄昏墙纸",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗黄昏墙纸的创想卡，用于学习如何制作拾穗黄昏墙纸。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-143.webp"
      },
      {
        "id": 178,
        "name": "黄小丽花种子",
        "displayName": "黄小丽花种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "黄小丽花的种子，可以种出黄小丽花。",
        "icon": "./assets/toolbox/starsea/species-178.webp"
      },
      {
        "id": 15,
        "name": "李树",
        "displayName": "李树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "成熟的李树，\r\n会结出成熟的李子。\r\n\r\n产物：李子、原木",
        "icon": "./assets/toolbox/starsea/species-15.webp"
      },
      {
        "id": 179,
        "name": "橙小丽花种子",
        "displayName": "橙小丽花种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "橙小丽花的种子，可以种出橙小丽花。",
        "icon": "./assets/toolbox/starsea/species-179.webp"
      },
      {
        "id": 16,
        "name": "银杏树",
        "displayName": "银杏树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的银杏树，\r\n会跟随季节变化而变色。\r\n\r\n产物：银杏木",
        "icon": "./assets/toolbox/starsea/species-16.webp"
      },
      {
        "id": 161,
        "name": "拾穗黄昏秋千",
        "displayName": "创想卡：拾穗黄昏秋千",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗黄昏秋千的创想卡，用于学习如何制作拾穗黄昏秋千。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-161.webp"
      },
      {
        "id": 180,
        "name": "蓝百子莲种子",
        "displayName": "蓝百子莲种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "蓝百子莲的种子，可以种出蓝百子莲。",
        "icon": "./assets/toolbox/starsea/species-180.webp"
      },
      {
        "id": 17,
        "name": "火焰海胆",
        "displayName": "火焰海胆",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "S",
        "isletSpecialty": false,
        "detail": "有毒，被扎到会痛得像被火烧。",
        "icon": "./assets/toolbox/starsea/species-17.webp"
      },
      {
        "id": 181,
        "name": "紫百子莲种子",
        "displayName": "紫百子莲种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "紫百子莲的种子，可以种出紫百子莲。",
        "icon": "./assets/toolbox/starsea/species-181.webp"
      },
      {
        "id": 162,
        "name": "拾穗麦草围栏",
        "displayName": "创想卡：拾穗麦草围栏",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗麦草围栏的创想卡，用于学习如何制作拾穗麦草围栏。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-162.webp"
      },
      {
        "id": 182,
        "name": "白百子莲种子",
        "displayName": "白百子莲种子",
        "kind": "种子",
        "kindName": "种子",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "白百子莲的种子，可以种出白百子莲。",
        "icon": "./assets/toolbox/starsea/species-182.webp"
      },
      {
        "id": 18,
        "name": "螯龙虾",
        "displayName": "螯龙虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "不同的螯龙虾，会有不同的惯用“手”。",
        "icon": "./assets/toolbox/starsea/species-18.webp"
      },
      {
        "id": 20,
        "name": "裸掌盾牌蟹",
        "displayName": "裸掌盾牌蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "“赤手空拳”，也算是一种武器。",
        "icon": "./assets/toolbox/starsea/species-20.webp"
      },
      {
        "id": 163,
        "name": "拾穗阳伞",
        "displayName": "创想卡：拾穗阳伞",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "绘有拾穗阳伞的创想卡，用于学习如何制作拾穗阳伞。\n\n麦田拾穗系列家具，\n将丰收的喜悦融入生活的每个时刻。",
        "icon": "./assets/toolbox/starsea/species-163.webp"
      },
      {
        "id": 85,
        "name": "白百子莲",
        "displayName": "白百子莲",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从白百子莲株上采摘下来的白百子莲，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-85.webp"
      },
      {
        "id": 98,
        "name": "紫百子莲",
        "displayName": "紫百子莲",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从紫百子莲株上采摘下来的紫百子莲，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-98.webp"
      },
      {
        "id": 164,
        "name": "向日葵水井",
        "displayName": "创想卡：向日葵水井",
        "kind": "创想卡",
        "kindName": "创想卡",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "绘有向日葵水井的创想卡，用于学习如何制作向日葵水井。\n\n向日葵系列家具，\n灼灼如初升的太阳。",
        "icon": "./assets/toolbox/starsea/species-164.webp"
      },
      {
        "id": 23,
        "name": "黄小丽花",
        "displayName": "黄小丽花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从黄小丽花株上采摘下来的黄小丽花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-23.webp"
      },
      {
        "id": 96,
        "name": "蓝百子莲",
        "displayName": "蓝百子莲",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从蓝百子莲株上采摘下来的蓝百子莲，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-96.webp"
      },
      {
        "id": 24,
        "name": "橙小丽花",
        "displayName": "橙小丽花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从橙小丽花株上采摘下来的橙小丽花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-24.webp"
      },
      {
        "id": 25,
        "name": "青小丽花",
        "displayName": "青小丽花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从青小丽花株上采摘下来的青小丽花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-25.webp"
      },
      {
        "id": 26,
        "name": "杉树",
        "displayName": "杉树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "成熟的杉树，\r\n耐寒能力很强。产物：杉木",
        "icon": "./assets/toolbox/starsea/species-26.webp"
      },
      {
        "id": 27,
        "name": "竹子",
        "displayName": "竹子",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的竹子，\r\n散发出了独特的清香。\r\n\r\n产物：竹子（杂物）、竹笋",
        "icon": "./assets/toolbox/starsea/species-27.webp"
      },
      {
        "id": 28,
        "name": "龙血树",
        "displayName": "龙血树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的龙血树，\r\n龙血树的树盖，就像一把大伞。\r\n\r\n产物：龙血木",
        "icon": "./assets/toolbox/starsea/species-28.webp"
      },
      {
        "id": 29,
        "name": "芒果树",
        "displayName": "芒果树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "成熟的芒果树，\r\n会结出成熟的芒果。\r\n\r\n产物：芒果、热木",
        "icon": "./assets/toolbox/starsea/species-29.webp"
      },
      {
        "id": 30,
        "name": "牛油果树",
        "displayName": "牛油果树",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的牛油果树，\r\n会结出成熟的牛油果。\r\n\r\n产物：牛油果、热木",
        "icon": "./assets/toolbox/starsea/species-30.webp"
      },
      {
        "id": 55,
        "name": "三色锦鲤",
        "displayName": "三色锦鲤",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "会不会带来好运，取决于好运的定义是什么。",
        "icon": "./assets/toolbox/starsea/species-55.webp"
      },
      {
        "id": 31,
        "name": "仙人掌",
        "displayName": "仙人掌",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "成熟的仙人掌，\r\n储存了大量水分。\r\n\r\n产物：仙人掌纤维、仙人掌果",
        "icon": "./assets/toolbox/starsea/species-31.webp"
      },
      {
        "id": 32,
        "name": "迎客松",
        "displayName": "迎客松",
        "kind": "树木",
        "kindName": "树木",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "产物：寒松木",
        "icon": "./assets/toolbox/starsea/species-32.webp"
      },
      {
        "id": 183,
        "name": "沙漠玫瑰丛",
        "displayName": "沙漠玫瑰丛",
        "kind": "灌木丛",
        "kindName": "灌木丛",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-183.webp"
      },
      {
        "id": 3,
        "name": "晓褐蜻",
        "displayName": "晓褐蜻",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "贯彻“晓”之名，就连翅膀都是紫红色的。",
        "icon": "./assets/toolbox/starsea/species-3.webp"
      },
      {
        "id": 19,
        "name": "心鸟蛤",
        "displayName": "心鸟蛤",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "心形之中，是一个藻类温室。",
        "icon": "./assets/toolbox/starsea/species-19.webp"
      },
      {
        "id": 39,
        "name": "藤豹大蚕蛾",
        "displayName": "藤豹大蚕蛾",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "藤豹大蚕蛾的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-39.webp"
      },
      {
        "id": 56,
        "name": "太阳鱼",
        "displayName": "太阳鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "它应该不希望自己可以刚好放在煎锅里。",
        "icon": "./assets/toolbox/starsea/species-56.webp"
      },
      {
        "id": 77,
        "name": "蓝礼服海胆",
        "displayName": "蓝礼服海胆",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "没有很扎手的刺，给人感觉很有礼貌。",
        "icon": "./assets/toolbox/starsea/species-77.webp"
      },
      {
        "id": 113,
        "name": "红裙伪珍蛱蝶",
        "displayName": "红裙伪珍蛱蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "长得像珍蛱蝶，所以叫伪珍蛱蝶。",
        "icon": "./assets/toolbox/starsea/species-113.webp"
      },
      {
        "id": 122,
        "name": "幽灵蛾",
        "displayName": "幽灵蛾",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "可以确定的是，幽灵蛾是真实存在的。",
        "icon": "./assets/toolbox/starsea/species-122.webp"
      },
      {
        "id": 53,
        "name": "青鳉",
        "displayName": "青鳉",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "观赏青鳉的最好角度，是自上而下。",
        "icon": "./assets/toolbox/starsea/species-53.webp"
      },
      {
        "id": 42,
        "name": "薄荷炫彩灯鱼",
        "displayName": "薄荷炫彩灯鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "薄荷炫彩灯鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-42.webp"
      },
      {
        "id": 58,
        "name": "阴影钝鲈",
        "displayName": "阴影钝鲈",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "“光即是影”，阴影钝鲈也是一种太阳鱼。",
        "icon": "./assets/toolbox/starsea/species-58.webp"
      },
      {
        "id": 43,
        "name": "伯氏妊丽鱼",
        "displayName": "伯氏妊丽鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "伯氏妊丽鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-43.webp"
      },
      {
        "id": 4,
        "name": "琉璃小灰蝶",
        "displayName": "琉璃小灰蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "正面是“琉璃”，反面是“灰”。",
        "icon": "./assets/toolbox/starsea/species-4.webp"
      },
      {
        "id": 44,
        "name": "带纹狗鱼",
        "displayName": "带纹狗鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "带纹狗鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-44.webp"
      },
      {
        "id": 145,
        "name": "小盾鳢",
        "displayName": "小盾鳢",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "小盾鳢的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-145.webp"
      },
      {
        "id": 5,
        "name": "青带凤蝶",
        "displayName": "青带凤蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "破茧而出之后，就没法再伪装树叶了。",
        "icon": "./assets/toolbox/starsea/species-5.webp"
      },
      {
        "id": 47,
        "name": "黑珍珠鳉",
        "displayName": "黑珍珠鳉",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "让它孵化，要有水，也要有泥。",
        "icon": "./assets/toolbox/starsea/species-47.webp"
      },
      {
        "id": 48,
        "name": "红鲑",
        "displayName": "红鲑",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": false,
        "detail": "红鲑在回到河流的时候，才会变成红色。",
        "icon": "./assets/toolbox/starsea/species-48.webp"
      },
      {
        "id": 49,
        "name": "红纹鳜",
        "displayName": "红纹鳜",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "长得好看，也不影响食用。",
        "icon": "./assets/toolbox/starsea/species-49.webp"
      },
      {
        "id": 51,
        "name": "黄金鳉",
        "displayName": "黄金鳉",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "像黄金一样金灿灿，但卖不出黄金的价。",
        "icon": "./assets/toolbox/starsea/species-51.webp"
      },
      {
        "id": 22,
        "name": "美人虾",
        "displayName": "美人虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "身为美人，当然是比较喜欢“风平浪静”。",
        "icon": "./assets/toolbox/starsea/species-22.webp"
      },
      {
        "id": 54,
        "name": "青竹鱼",
        "displayName": "青竹鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "脸红，是因为成熟，不是因为害羞。",
        "icon": "./assets/toolbox/starsea/species-54.webp"
      },
      {
        "id": 157,
        "name": "红纹寄居蟹",
        "displayName": "红纹寄居蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "比一般寄居蟹长得更大，所以更热衷于追杀海螺。",
        "icon": "./assets/toolbox/starsea/species-157.webp"
      },
      {
        "id": 21,
        "name": "六腕辐射海星",
        "displayName": "六腕辐射海星",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "六条腿不是变异，它天生就是六条腿。",
        "icon": "./assets/toolbox/starsea/species-21.webp"
      },
      {
        "id": 124,
        "name": "糖果条纹虾",
        "displayName": "糖果条纹虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "看起来像糖果，但舔起来没有糖果味。",
        "icon": "./assets/toolbox/starsea/species-124.webp"
      },
      {
        "id": 149,
        "name": "彩虹螳螂虾",
        "displayName": "彩虹螳螂虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "很美丽，但不要把手指伸到它面前",
        "icon": "./assets/toolbox/starsea/species-149.webp"
      },
      {
        "id": 115,
        "name": "银龙鱼",
        "displayName": "银龙鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "银龙鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-115.webp"
      },
      {
        "id": 116,
        "name": "多鳞沙粒魟",
        "displayName": "多鳞沙粒魟",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "多鳞沙粒魟的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-116.webp"
      },
      {
        "id": 119,
        "name": "彩虹雷龙",
        "displayName": "彩虹雷龙",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "不爱动，也可以观赏。",
        "icon": "./assets/toolbox/starsea/species-119.webp"
      },
      {
        "id": 147,
        "name": "绿缘扁角叶甲",
        "displayName": "绿缘扁角叶甲",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "远看像是糖果，但请不要好奇舔一口。",
        "icon": "./assets/toolbox/starsea/species-147.webp"
      },
      {
        "id": 121,
        "name": "蓝翼蓝珍珠",
        "displayName": "蓝翼蓝珍珠",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "胆子不大，领地意识很强。",
        "icon": "./assets/toolbox/starsea/species-121.webp"
      },
      {
        "id": 45,
        "name": "帝王三间鱼",
        "displayName": "帝王三间鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "幼鱼时期，就可一口吞下其他小鱼。",
        "icon": "./assets/toolbox/starsea/species-45.webp"
      },
      {
        "id": 126,
        "name": "黑紫蛱蝶",
        "displayName": "黑紫蛱蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "黑紫蛱蝶的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-126.webp"
      },
      {
        "id": 61,
        "name": "黑带软棘鱼",
        "displayName": "黑带软棘鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "为了在洞穴里生存，它只得将棘刺变软。",
        "icon": "./assets/toolbox/starsea/species-61.webp"
      },
      {
        "id": 153,
        "name": "暴君银板",
        "displayName": "暴君银板",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "“暴君”可能是虚有其名。",
        "icon": "./assets/toolbox/starsea/species-153.webp"
      },
      {
        "id": 62,
        "name": "花尾燕魟",
        "displayName": "花尾燕魟",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "S",
        "isletSpecialty": false,
        "detail": "不要被它的柔软所迷惑，尾刺的毒性有致命危险。",
        "icon": "./assets/toolbox/starsea/species-62.webp"
      },
      {
        "id": 80,
        "name": "天使红虾",
        "displayName": "天使红虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "体型比一般虾大，虾线也比一般虾粗。",
        "icon": "./assets/toolbox/starsea/species-80.webp"
      },
      {
        "id": 84,
        "name": "紫海扇蛤",
        "displayName": "紫海扇蛤",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "它的奔跑速度，超乎想象。",
        "icon": "./assets/toolbox/starsea/species-84.webp"
      },
      {
        "id": 63,
        "name": "孔雀鲆",
        "displayName": "孔雀鲆",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "孔雀鲆的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-63.webp"
      },
      {
        "id": 76,
        "name": "机械虾",
        "displayName": "机械虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "机械虾跳的不是机械舞。",
        "icon": "./assets/toolbox/starsea/species-76.webp"
      },
      {
        "id": 65,
        "name": "蓝刺尾鱼",
        "displayName": "蓝刺尾鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "当它高频闪烁着萤光，可能是在同伴吵架。",
        "icon": "./assets/toolbox/starsea/species-65.webp"
      },
      {
        "id": 34,
        "name": "帝王彩吉丁",
        "displayName": "帝王彩吉丁",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "其之大，仅仅相对昆虫而言。",
        "icon": "./assets/toolbox/starsea/species-34.webp"
      },
      {
        "id": 151,
        "name": "斑马螳螂虾",
        "displayName": "斑马螳螂虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "体型更大，出拳更猛。",
        "icon": "./assets/toolbox/starsea/species-151.webp"
      },
      {
        "id": 66,
        "name": "蓝唐王鱼",
        "displayName": "蓝唐王鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "尾巴那一抹明亮的黄，实在太抢眼了。",
        "icon": "./assets/toolbox/starsea/species-66.webp"
      },
      {
        "id": 67,
        "name": "狮鲆",
        "displayName": "狮鲆",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "狮鲆的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-67.webp"
      },
      {
        "id": 72,
        "name": "扁趾寄居蟹",
        "displayName": "扁趾寄居蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "平平无奇，却是宠物市场的明星物种。",
        "icon": "./assets/toolbox/starsea/species-72.webp"
      },
      {
        "id": 123,
        "name": "费氏舌鳎",
        "displayName": "费氏舌鳎",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "它有脊椎，涡虫没有。",
        "icon": "./assets/toolbox/starsea/species-123.webp"
      },
      {
        "id": 33,
        "name": "大王花金龟",
        "displayName": "大王花金龟",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "喜欢糖分的大块头。",
        "icon": "./assets/toolbox/starsea/species-33.webp"
      },
      {
        "id": 125,
        "name": "太阳海星",
        "displayName": "太阳海星",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "太阳海星的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-125.webp"
      },
      {
        "id": 69,
        "name": "四线拉隆鱼",
        "displayName": "四线拉隆鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "长大了，就不会为其他鱼提供清洁服务了。",
        "icon": "./assets/toolbox/starsea/species-69.webp"
      },
      {
        "id": 156,
        "name": "猫头鹰环蝶",
        "displayName": "猫头鹰环蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "在特定角度看，才会像猫头鹰。",
        "icon": "./assets/toolbox/starsea/species-156.webp"
      },
      {
        "id": 71,
        "name": "真多棘鳞鲀",
        "displayName": "真多棘鳞鲀",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "真多棘鳞鲀的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-71.webp"
      },
      {
        "id": 146,
        "name": "香拟花鮨",
        "displayName": "香拟花鮨",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "花里胡哨的，反而能融入环境。",
        "icon": "./assets/toolbox/starsea/species-146.webp"
      },
      {
        "id": 150,
        "name": "豹纹魟",
        "displayName": "豹纹魟",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "欣赏时尚豹纹的时候，要注意 有毒 的尾刺。",
        "icon": "./assets/toolbox/starsea/species-150.webp"
      },
      {
        "id": 155,
        "name": "黄鳍金枪鱼",
        "displayName": "黄鳍金枪鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "长得越大，越爱吃鱼。",
        "icon": "./assets/toolbox/starsea/species-155.webp"
      },
      {
        "id": 160,
        "name": "豹鳎",
        "displayName": "豹鳎",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "豹鳎的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-160.webp"
      },
      {
        "id": 50,
        "name": "花鳅",
        "displayName": "花鳅",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "观赏花鳅的同时，也可以练就非凡观察力。",
        "icon": "./assets/toolbox/starsea/species-50.webp"
      },
      {
        "id": 73,
        "name": "肥胖秃头蟹",
        "displayName": "肥胖秃头蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "肥胖秃头蟹的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-73.webp"
      },
      {
        "id": 6,
        "name": "甘薯龟花金虫",
        "displayName": "甘薯龟花金虫",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "它可以比金币还值钱。",
        "icon": "./assets/toolbox/starsea/species-6.webp"
      },
      {
        "id": 79,
        "name": "水晶蟹",
        "displayName": "水晶蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "水晶蟹的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-79.webp"
      },
      {
        "id": 74,
        "name": "花斑箱蟹",
        "displayName": "花斑箱蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "花斑箱蟹的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-74.webp"
      },
      {
        "id": 52,
        "name": "七彩水晶旗",
        "displayName": "七彩水晶旗",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "有多闪耀，取决于它的身体有多健康。",
        "icon": "./assets/toolbox/starsea/species-52.webp"
      },
      {
        "id": 82,
        "name": "秀丽硬壳寄居蟹",
        "displayName": "秀丽硬壳寄居蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "秀丽硬壳寄居蟹的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-82.webp"
      },
      {
        "id": 75,
        "name": "皇金鲍",
        "displayName": "皇金鲍",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "皇金鲍的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-75.webp"
      },
      {
        "id": 154,
        "name": "电光毒药灯",
        "displayName": "电光毒药灯",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "起个怪名字是提高市场吸引力的捷径。",
        "icon": "./assets/toolbox/starsea/species-154.webp"
      },
      {
        "id": 7,
        "name": "气步甲",
        "displayName": "气步甲",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "它喷出来的怪味气体，的确算是……",
        "icon": "./assets/toolbox/starsea/species-7.webp"
      },
      {
        "id": 8,
        "name": "霸王叶春蜓",
        "displayName": "霸王叶春蜓",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "凶猛的猎食方式，也很霸王。",
        "icon": "./assets/toolbox/starsea/species-8.webp"
      },
      {
        "id": 9,
        "name": "两点赤锯锹",
        "displayName": "两点赤锯锹",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "它的锯子，锯不动树。",
        "icon": "./assets/toolbox/starsea/species-9.webp"
      },
      {
        "id": 86,
        "name": "白冰凌花",
        "displayName": "白冰凌花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从白冰凌花株上采摘下来的白冰凌花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-86.webp"
      },
      {
        "id": 10,
        "name": "网丝蛱蝶",
        "displayName": "网丝蛱蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "它也可能是在伪装成经纬线。",
        "icon": "./assets/toolbox/starsea/species-10.webp"
      },
      {
        "id": 59,
        "name": "大黄鱼",
        "displayName": "大黄鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "学名就是大黄鱼，不是长大了的小黄鱼。",
        "icon": "./assets/toolbox/starsea/species-59.webp"
      },
      {
        "id": 88,
        "name": "白风铃草",
        "displayName": "白风铃草",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从白风铃草株上采摘下来的白风铃草，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-88.webp"
      },
      {
        "id": 91,
        "name": "红冰凌花",
        "displayName": "红冰凌花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从红冰凌花株上采摘下来的红冰凌花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-91.webp"
      },
      {
        "id": 89,
        "name": "橙冰凌花",
        "displayName": "橙冰凌花",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从橙冰凌花株上采摘下来的橙冰凌花，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-89.webp"
      },
      {
        "id": 36,
        "name": "蓝大角花金龟",
        "displayName": "蓝大角花金龟",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "漂亮，所以价值高。",
        "icon": "./assets/toolbox/starsea/species-36.webp"
      },
      {
        "id": 83,
        "name": "拥剑梭子蟹",
        "displayName": "拥剑梭子蟹",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "拥剑梭子蟹的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-83.webp"
      },
      {
        "id": 94,
        "name": "黄风铃草",
        "displayName": "黄风铃草",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从黄风铃草株上采摘下来的黄风铃草，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-94.webp"
      },
      {
        "id": 78,
        "name": "拟海螯虾",
        "displayName": "拟海螯虾",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "拟海螯虾的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-78.webp"
      },
      {
        "id": 81,
        "name": "猩猩海菊蛤",
        "displayName": "猩猩海菊蛤",
        "kind": "海岸生物",
        "kindName": "海岸生物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "猩猩海菊蛤的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-81.webp"
      },
      {
        "id": 97,
        "name": "青风铃草",
        "displayName": "青风铃草",
        "kind": "鲜花",
        "kindName": "鲜花",
        "grade": "C",
        "isletSpecialty": true,
        "detail": "从青风铃草株上采摘下来的青风铃草，\n拿在手上能嗅到芬芳，或许可以赠送给他人。",
        "icon": "./assets/toolbox/starsea/species-97.webp"
      },
      {
        "id": 120,
        "name": "青点鹦嘴鱼",
        "displayName": "青点鹦嘴鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "白色的沙滩，几乎都是由它们打造的。",
        "icon": "./assets/toolbox/starsea/species-120.webp"
      },
      {
        "id": 148,
        "name": "横带唇鱼",
        "displayName": "横带唇鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "第一眼看见它，就被那性感的厚唇吸引了。",
        "icon": "./assets/toolbox/starsea/species-148.webp"
      },
      {
        "id": 117,
        "name": "甲尻鱼",
        "displayName": "甲尻鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "得名“甲尻”，皆因它有一个很硬的臀鳍。",
        "icon": "./assets/toolbox/starsea/species-117.webp"
      },
      {
        "id": 100,
        "name": "流金石",
        "displayName": "流金石",
        "kind": "矿产",
        "kindName": "矿产",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "敲矿产生的稀有材料，拥有很高的价值。",
        "icon": "./assets/toolbox/starsea/species-100.webp"
      },
      {
        "id": 101,
        "name": "石英",
        "displayName": "石英",
        "kind": "矿产",
        "kindName": "矿产",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "从石矿上敲下来的材料，可以用于打造物品。",
        "icon": "./assets/toolbox/starsea/species-101.webp"
      },
      {
        "id": 38,
        "name": "青山蜗牛",
        "displayName": "青山蜗牛",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "青山蜗牛的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-38.webp"
      },
      {
        "id": 102,
        "name": "碎石",
        "displayName": "碎石",
        "kind": "矿产",
        "kindName": "矿产",
        "grade": "C",
        "isletSpecialty": false,
        "detail": "敲矿产生的细碎材料，可以用于打造物品。",
        "icon": "./assets/toolbox/starsea/species-102.webp"
      },
      {
        "id": 103,
        "name": "铁矿石",
        "displayName": "铁矿石",
        "kind": "矿产",
        "kindName": "矿产",
        "grade": "B",
        "isletSpecialty": false,
        "detail": "从铁矿上敲下来的材料，可以用于打造物品。",
        "icon": "./assets/toolbox/starsea/species-103.webp"
      },
      {
        "id": 158,
        "name": "宝绿灰蝶",
        "displayName": "宝绿灰蝶",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "宝绿灰蝶的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-158.webp"
      },
      {
        "id": 104,
        "name": "大蒜",
        "displayName": "大蒜",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "B",
        "isletSpecialty": true,
        "detail": "从地里拔起的大蒜，蒜瓣饱满，辛香浓郁。",
        "icon": "./assets/toolbox/starsea/species-104.webp"
      },
      {
        "id": 159,
        "name": "暴风雪豹纹守宫",
        "displayName": "暴风雪豹纹守宫",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "暴风雪豹纹守宫的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-159.webp"
      },
      {
        "id": 105,
        "name": "丰硕大蒜",
        "displayName": "丰硕大蒜",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "从地里拔起的大蒜，个头很大，看起来能做很多道菜。",
        "icon": "./assets/toolbox/starsea/species-105.webp"
      },
      {
        "id": 106,
        "name": "丰硕蓝莓",
        "displayName": "丰硕蓝莓",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-106.webp"
      },
      {
        "id": 107,
        "name": "火龙果",
        "displayName": "火龙果",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "B",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-107.webp"
      },
      {
        "id": 108,
        "name": "蓝莓",
        "displayName": "蓝莓",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "B",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-108.webp"
      },
      {
        "id": 109,
        "name": "奇异大蒜",
        "displayName": "奇异大蒜",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "从地里拔起的大蒜，形色奇异，紫色似乎更有风味。",
        "icon": "./assets/toolbox/starsea/species-109.webp"
      },
      {
        "id": 110,
        "name": "奇异蓝莓",
        "displayName": "奇异蓝莓",
        "kind": "谷物",
        "kindName": "谷物",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "",
        "icon": "./assets/toolbox/starsea/species-110.webp"
      },
      {
        "id": 41,
        "name": "血红环瓢虫",
        "displayName": "血红环瓢虫",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "血红环瓢虫的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-41.webp"
      },
      {
        "id": 70,
        "name": "小丑鱼",
        "displayName": "小丑鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "三文鱼刺身未必有它鲜艳。",
        "icon": "./assets/toolbox/starsea/species-70.webp"
      },
      {
        "id": 37,
        "name": "蓝额疏脉蜻",
        "displayName": "蓝额疏脉蜻",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "蓝额疏脉蜻的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-37.webp"
      },
      {
        "id": 68,
        "name": "双带狐狸鱼",
        "displayName": "双带狐狸鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": false,
        "detail": "有毒刺，不过去掉毒刺后可放心食用。",
        "icon": "./assets/toolbox/starsea/species-68.webp"
      },
      {
        "id": 35,
        "name": "金斑黑花金龟",
        "displayName": "金斑黑花金龟",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "金斑黑花金龟的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-35.webp"
      },
      {
        "id": 40,
        "name": "行军蚁",
        "displayName": "行军蚁",
        "kind": "昆虫",
        "kindName": "昆虫",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "行军蚁的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-40.webp"
      },
      {
        "id": 152,
        "name": "黑斑狗鱼",
        "displayName": "黑斑狗鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "S",
        "isletSpecialty": true,
        "detail": "黑斑狗鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-152.webp"
      },
      {
        "id": 57,
        "name": "雪丽旗鳉",
        "displayName": "雪丽旗鳉",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "雪丽旗鳉的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-57.webp"
      },
      {
        "id": 114,
        "name": "写鲤",
        "displayName": "写鲤",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "写鲤的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-114.webp"
      },
      {
        "id": 46,
        "name": "黑鱼",
        "displayName": "黑鱼",
        "kind": "河鱼",
        "kindName": "河鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "黑鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-46.webp"
      },
      {
        "id": 60,
        "name": "帝王鲑",
        "displayName": "帝王鲑",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "帝王鲑的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-60.webp"
      },
      {
        "id": 144,
        "name": "半光密光鳃鱼",
        "displayName": "半光密光鳃鱼",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "半光密光鳃鱼的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-144.webp"
      },
      {
        "id": 64,
        "name": "蓝斑条尾魟",
        "displayName": "蓝斑条尾魟",
        "kind": "海鱼",
        "kindName": "海鱼",
        "grade": "A",
        "isletSpecialty": true,
        "detail": "蓝斑条尾魟的生物习性，尚在研究中……",
        "icon": "./assets/toolbox/starsea/species-64.webp"
      }
    ],
    "types": [
      {
        "code": "Station",
        "name": "传送点",
        "special": true,
        "icon": "./assets/toolbox/starsea/type-Station.webp"
      },
      {
        "code": "StarDoor",
        "name": "星门",
        "special": true,
        "icon": "./assets/toolbox/starsea/type-StarDoor.webp"
      },
      {
        "code": "Crops",
        "name": "本地农作物",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-Crops.webp"
      },
      {
        "code": "Fish",
        "name": "河鱼",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-Fish.webp"
      },
      {
        "code": "SeaFish",
        "name": "海鱼",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-SeaFish.webp"
      },
      {
        "code": "SPFish",
        "name": "鱼类",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-SPFish.webp"
      },
      {
        "code": "Seafood",
        "name": "海鲜",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-Seafood.webp"
      },
      {
        "code": "Insect",
        "name": "昆虫",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-Insect.webp"
      },
      {
        "code": "Ore",
        "name": "矿石",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-Ore.webp"
      },
      {
        "code": "LocalSpecialties",
        "name": "本地特产",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-LocalSpecialties.webp"
      },
      {
        "code": "TidesStar",
        "name": "漂流星",
        "special": false,
        "icon": "./assets/toolbox/starsea/type-TidesStar.webp"
      }
    ],
    "assets": {
      "pin": "./assets/toolbox/starsea/pin.webp",
      "isletSpecialty": "./assets/toolbox/starsea/islet-specialty.webp"
    }
  }
};
