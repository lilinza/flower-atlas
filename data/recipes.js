/*
 * 掌上星布谷地 · 菜谱数据
 * ------------------------------------------------------------
 * 收录：公测菜谱（简单 / 招牌 / 宴客 / 秘制 / 奇迹盛宴），按菜品类型分组。
 * 名称与分类按游戏内菜谱画面及最新配方表整理，秘制菜单独成组。
 * 菜品图片已本地化到 assets/recipes/。
 * 食材支持品质要求：普通 / 紫色品质 / 金色品质。
 * 管理员可以在网页里打开菜谱详情，使用多选项编辑食材、品质、厨具、效果、特征和介绍。
 * 修改保存在 Supabase 的 site_content（key: recipes.overrides），无需重新部署。
 */

window.RECIPE_DATA = {
  "version": "2026-12-09",
  "source": "星布谷地公测菜谱画面 + 小铭同学 12.8 配方表 + Gameta 菜谱资料",
  "note": "名称与分类按公测菜谱画面和最新配方表整理；食材、厨具、效果、力气与介绍已尽量补全，仍可在管理员编辑模式中继续修改。",
  "total": 161,
  "categories": [
    {
      "key": "炒菜",
      "icon": "wok",
      "color": "#c97a44",
      "count": 9
    },
    {
      "key": "炖菜",
      "icon": "pot",
      "color": "#a86b53",
      "count": 14
    },
    {
      "key": "烧烤",
      "icon": "grill",
      "color": "#b65f3f",
      "count": 15
    },
    {
      "key": "汤羹",
      "icon": "soup",
      "color": "#b9933f",
      "count": 13
    },
    {
      "key": "甜点",
      "icon": "cake",
      "color": "#c77e96",
      "count": 24
    },
    {
      "key": "饮品",
      "icon": "drink",
      "color": "#5f9b8e",
      "count": 27
    },
    {
      "key": "炸物",
      "icon": "fry",
      "color": "#bf8537",
      "count": 6
    },
    {
      "key": "主食",
      "icon": "rice",
      "color": "#a1854d",
      "count": 36
    },
    {
      "key": "奇迹盛宴",
      "icon": "star",
      "color": "#8174b8",
      "count": 8
    },
    {
      "key": "秘制菜",
      "icon": "star",
      "color": "#9a6a55",
      "count": 9
    }
  ],
  "options": {
    "grades": [
      "简单",
      "招牌",
      "宴客",
      "秘制",
      "奇迹盛宴"
    ],
    "qualities": [
      "S",
      "A",
      "B"
    ],
    "kitchens": [
      "煮锅",
      "烤箱",
      "榨汁机"
    ],
    "cuisines": [
      "通行风味",
      "禾夏风味",
      "塔法风味",
      "诺森风味"
    ],
    "foodTags": [
      "炒菜",
      "炖菜",
      "烧烤",
      "汤羹",
      "甜点",
      "饮品",
      "炸物",
      "主食",
      "素菜",
      "荤菜",
      "荤素菜"
    ],
    "ingredientGroups": [
      {
        "label": "蔬菜与水果",
        "items": [
          "素食",
          "水果类",
          "红色水果",
          "黄色水果",
          "绿色水果",
          "草莓",
          "苹果",
          "菠萝",
          "芒果",
          "仙人掌果",
          "甜瓜",
          "牛油果",
          "李子",
          "蓝莓",
          "鲜花",
          "水果类/鲜花",
          "蔬菜类",
          "绿色蔬菜",
          "红色蔬菜",
          "黄色蔬菜",
          "番茄",
          "辣椒",
          "竹笋",
          "蘑菇",
          "胡萝卜",
          "大蒜",
          "土豆",
          "黄瓜",
          "卷心菜",
          "茄子",
          "紫水果",
          "百香果",
          "火龙果",
          "蓝色水果"
        ]
      },
      {
        "label": "谷物",
        "items": [
          "谷物类",
          "小麦",
          "水稻",
          "玉米"
        ]
      },
      {
        "label": "荤食与乳蛋",
        "items": [
          "荤菜",
          "素食/荤菜",
          "鱼类",
          "河鱼",
          "海鱼",
          "海鲜",
          "虾类",
          "龙虾",
          "蟹类",
          "贝类",
          "海胆",
          "肉",
          "蛋",
          "奶"
        ]
      }
    ],
    "effects": [
      {
        "name": "钓鱼之力",
        "tiers": [
          "一阶",
          "二阶",
          "三阶"
        ],
        "description": "食用后掌握了钓鱼的技巧。钓取更难的河鱼时，更易咬钩；钓取更难的海鱼时，更易拉回钓竿。",
        "effectLabel": "生效时长",
        "effectText": "25/40/60秒",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "25",
            "suffix": "秒"
          },
          {
            "tier": "二阶",
            "value": "40",
            "suffix": "秒"
          },
          {
            "tier": "三阶",
            "value": "60",
            "suffix": "秒"
          }
        ]
      },
      {
        "name": "大力敲伐",
        "tiers": [
          "一阶",
          "二阶",
          "三阶"
        ],
        "description": "食用后增强了力量。单次伐木或挖矿，即可使当前树木或矿石立即掉落全部产物。",
        "effectLabel": "使用次数",
        "effectText": "6/9/15次内有效",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "6",
            "suffix": "次内有效"
          },
          {
            "tier": "二阶",
            "value": "9",
            "suffix": "次内有效"
          },
          {
            "tier": "三阶",
            "value": "15",
            "suffix": "次内有效"
          }
        ]
      },
      {
        "name": "大力播洒",
        "tiers": [
          "一阶",
          "二阶",
          "三阶"
        ],
        "description": "食用后增强了力量。单次浇水或施肥，最多可覆盖附近12块田地。",
        "effectLabel": "使用次数",
        "effectText": "4/8/10次内有效",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "4",
            "suffix": "次内有效"
          },
          {
            "tier": "二阶",
            "value": "8",
            "suffix": "次内有效"
          },
          {
            "tier": "三阶",
            "value": "10",
            "suffix": "次内有效"
          }
        ]
      },
      {
        "name": "快速翻土",
        "tiers": [
          "一阶",
          "二阶",
          "三阶"
        ],
        "description": "食用后增强了力量。开垦田地或移植时的速度提升。",
        "effectLabel": "生效时长",
        "effectText": "40/70/100秒",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "40",
            "suffix": "秒"
          },
          {
            "tier": "二阶",
            "value": "70",
            "suffix": "秒"
          },
          {
            "tier": "三阶",
            "value": "100",
            "suffix": "秒"
          }
        ]
      },
      {
        "name": "轻盈潜行",
        "tiers": [
          "一阶",
          "二阶",
          "三阶"
        ],
        "description": "食用后身体变得轻盈。更容易潜行，不易惊动生物，赶海和捕虫变得更容易。",
        "effectLabel": "生效时长",
        "effectText": "25/40/60秒",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "25",
            "suffix": "秒"
          },
          {
            "tier": "二阶",
            "value": "40",
            "suffix": "秒"
          },
          {
            "tier": "三阶",
            "value": "60",
            "suffix": "秒"
          }
        ]
      },
      {
        "name": "快乐传递",
        "tiers": [
          "一阶",
          "二阶"
        ],
        "description": "将这道菜赠与他人时，一阶恢复自己 30 点体力，二阶恢复 50 点体力，并让对方共享料理效果。",
        "effectLabel": "恢复体力",
        "effectText": "30/50",
        "tierValues": [
          {
            "tier": "一阶",
            "value": "30",
            "suffix": ""
          },
          {
            "tier": "二阶",
            "value": "50",
            "suffix": ""
          }
        ]
      }
    ],
    "ingredientQualities": [
      {
        "key": "normal",
        "label": "普通",
        "short": "普通"
      },
      {
        "key": "purple",
        "label": "紫色品质",
        "short": "紫"
      },
      {
        "key": "gold",
        "label": "金色品质",
        "short": "金"
      }
    ]
  },
  "recipes": [
    {
      "id": 1,
      "number": "001",
      "name": "炒鲜蔬",
      "category": "炒菜",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "蔬菜类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 40,
      "description": "用蔬菜炒制的简单料理，疲惫时吃很快就有了力气。",
      "image": "./assets/recipes/001.webp"
    },
    {
      "id": 2,
      "number": "002",
      "name": "炒蟹贝",
      "category": "炒菜",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "用蟹和贝类蒸成的蒸汽海鲜，仿佛螃蟹吞吐着潮水。",
      "image": "./assets/recipes/002.webp"
    },
    {
      "id": 3,
      "number": "003",
      "name": "梦幻海岸虾蟹煲",
      "category": "炒菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "虾类",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "满满都是丰收的食物！吃完立刻就有了干劲！",
      "image": "./assets/recipes/003.webp"
    },
    {
      "id": 4,
      "number": "004",
      "name": "刺锅海胆蒸蛋",
      "category": "炒菜",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "海胆",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "用海胆和蟹做成的菜肴，寓意美好，也叫“上岸菜”。",
      "image": "./assets/recipes/004.webp"
    },
    {
      "id": 5,
      "number": "005",
      "name": "满满大烩菜",
      "category": "炒菜",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "玉米",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "满溢的食材做出的让人满意的菜，吃完也会有意犹未尽、大饱口福的感觉！",
      "image": "./assets/recipes/005.webp"
    },
    {
      "id": 6,
      "number": "006",
      "name": "汤汁番茄鱼",
      "category": "炒菜",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "河鱼",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "水果炝煮后的汤汁进入鱼肉，酸甜多汁，让人唇齿生津。",
      "image": "./assets/recipes/006.webp"
    },
    {
      "id": 7,
      "number": "007",
      "name": "梦幻锦绣香蔬宴",
      "category": "炒菜",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "鲜花",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 140,
      "description": "蔬菜如锦绣花朵包裹住肉馅，入口酥脆，咀嚼时芬芳多汁。",
      "image": "./assets/recipes/007.webp"
    },
    {
      "id": 8,
      "number": "008",
      "name": null,
      "category": "炒菜",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 9,
      "number": "009",
      "name": "鲜果叻沙海鲜",
      "category": "炒菜",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炒菜"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "鲜果熬制的浓香海鲜锅， 小火慢煮，用汤汁锁住鲜味的精华。",
      "image": "./assets/recipes/009.webp"
    },
    {
      "id": 10,
      "number": "010",
      "name": "蒸海鲜",
      "category": "炖菜",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "用常见的赶海所得制作，不需太多佐料已足够鲜美。",
      "image": "./assets/recipes/010.webp"
    },
    {
      "id": 11,
      "number": "011",
      "name": "鲜风龙虾锅",
      "category": "炖菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "河鱼",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "二阶"
      },
      "strength": 120,
      "description": "优选特等龙虾，和其他鱼贝做成的简单菜肴， 吃完，就像海风一样让人激越！",
      "image": "./assets/recipes/011.webp"
    },
    {
      "id": 12,
      "number": "012",
      "name": "果香鱼壶",
      "category": "炖菜",
      "grade": "简单",
      "level": 3,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "糖度很高的甜甜蜜瓜与鱼炖煮后，彰显出甜蜜微酸的青春质感。",
      "image": "./assets/recipes/012.webp"
    },
    {
      "id": 13,
      "number": "013",
      "name": "梦幻双色升鱼饭",
      "category": "炖菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "河鱼",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "绿色蔬菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "红色蔬菜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "三阶"
      },
      "strength": 140,
      "description": "顶级食材已足够惊艳，做成鱼筵才恰好相配。",
      "image": "./assets/recipes/013.webp"
    },
    {
      "id": 14,
      "number": "014",
      "name": "梦幻海贝鲜烩",
      "category": "炖菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "用罕见海鲜和鲜菇做成，是对赶海所得的至高褒奖。",
      "image": "./assets/recipes/014.webp"
    },
    {
      "id": 15,
      "number": "015",
      "name": "梦幻海胆丛林蔬",
      "category": "炖菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "土豆",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "海胆",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "二阶"
      },
      "strength": 150,
      "description": "跟上那颗特等海胆，穿越土豆沼泽， 进入蔬果构筑的爽脆世界—— 来品味鲜美可口的丛林盛宴！",
      "image": "./assets/recipes/015.webp"
    },
    {
      "id": 16,
      "number": "016",
      "name": "番笋红宋汤",
      "category": "炖菜",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "番茄",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "土豆",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "把好看的食物放在一起。味道？……哪有好看重要！",
      "image": "./assets/recipes/016.webp"
    },
    {
      "id": 17,
      "number": "017",
      "name": "家常什锦砂锅",
      "category": "炖菜",
      "grade": "简单",
      "level": null,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "采用新鲜食材煮制的家常砂锅， 暖香四溢，融合各类食材的鲜香与精华。",
      "image": "./assets/recipes/017.webp"
    },
    {
      "id": 18,
      "number": "018",
      "name": "珍稀什锦砂锅",
      "category": "炖菜",
      "grade": "简单",
      "level": null,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "优选新鲜食材煮制的珍稀砂锅， 暖香四溢，融合各类食材的鲜香与精华。",
      "image": "./assets/recipes/018.webp"
    },
    {
      "id": 19,
      "number": "019",
      "name": "梦幻什锦砂锅",
      "category": "炖菜",
      "grade": "简单",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "甄选特等食材煮制的梦幻什锦砂锅， 砂锅慢煨细炖，鲜醇美味， 舀一勺，是沉甸甸的满足。",
      "image": "./assets/recipes/019.webp"
    },
    {
      "id": 20,
      "number": "020",
      "name": "梦幻辣蟹肉煲",
      "category": "炖菜",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 190,
      "description": "特等螃蟹在锅中“沉浮”一番， 经过文火炖煮，将海的精华融进汤底， 为恰到好处的辣味与蒜香，增添一份海味。",
      "image": "./assets/recipes/020.webp"
    },
    {
      "id": 21,
      "number": "021",
      "name": "胡萝卜炖肉",
      "category": "炖菜",
      "grade": "简单",
      "level": 4,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "清甜的胡萝卜搭配软烂肉块， 口感恰到好处，老少咸宜。",
      "image": "./assets/recipes/021.webp"
    },
    {
      "id": 22,
      "number": "022",
      "name": null,
      "category": "炖菜",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 23,
      "number": "023",
      "name": "辣龙虾过海",
      "category": "炖菜",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "水果、沙滩与斜阳，让人想到热情水果和海鲜的一锅炖！",
      "image": "./assets/recipes/023.webp"
    },
    {
      "id": 24,
      "number": "024",
      "name": "果酥烤鱼",
      "category": "烧烤",
      "grade": "简单",
      "level": 4,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": "塔法风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "先酥炸后烤的简单烤鱼，火候到位后，烤鱼冒出滋滋的油。",
      "image": "./assets/recipes/024.webp"
    },
    {
      "id": 25,
      "number": "025",
      "name": "炙鱼烤虾贝",
      "category": "烧烤",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "海鱼",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "虾类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "需要足够高温才能烤出的炙热海鲜，热情的温度仿佛烧干了一汪大洋。",
      "image": "./assets/recipes/025.webp"
    },
    {
      "id": 26,
      "number": "026",
      "name": "菠香煨鱼串",
      "category": "烧烤",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "塔法风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "菠萝",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "将新鲜果实去核，塞入鱼肉腌制。这样烤出的鱼肉，煨着淡淡的果香。",
      "image": "./assets/recipes/026.webp"
    },
    {
      "id": 27,
      "number": "027",
      "name": "蔬风烤鱼",
      "category": "烧烤",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "塔法风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "河鱼",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "用炸酥的蔬菜和流汁烤鱼烤后的菜品，似是汪洋流动于唇齿，入嘴恣意酥脆。",
      "image": "./assets/recipes/027.webp"
    },
    {
      "id": 28,
      "number": "028",
      "name": "梦幻水果烤虾拼盘",
      "category": "烧烤",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "虾类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "二阶"
      },
      "strength": 140,
      "description": "满满一锅海鲜做成的海鲜大咖，统统、放入烤盘！进到胃里！",
      "image": "./assets/recipes/028.webp"
    },
    {
      "id": 29,
      "number": "029",
      "name": "海岸风情烤串",
      "category": "烧烤",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "水果和海鲜串在一起，小火、慢慢烤，鲜香与果汁混合，定义夏日滋味。",
      "image": "./assets/recipes/029.webp"
    },
    {
      "id": 30,
      "number": "030",
      "name": "梦幻奇迹蒜龙虾",
      "category": "烧烤",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 140,
      "description": "蔬菜和海鲜的简单烧烤。如果在户外尝试……海味将四处弥散！",
      "image": "./assets/recipes/030.webp"
    },
    {
      "id": 31,
      "number": "031",
      "name": "炽汁多果烤串",
      "category": "烧烤",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "塔法风味",
      "foodTags": [
        "素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "用水果串成的简单烤串。果香炽热，漫过烤串，唇齿留香。",
      "image": "./assets/recipes/031.webp"
    },
    {
      "id": 32,
      "number": "032",
      "name": "蘑菇果蔬烤串",
      "category": "烧烤",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "水果和蔬菜互相依偎的烤串，将田间互相滋养的缘分延续到烤盘。",
      "image": "./assets/recipes/032.webp"
    },
    {
      "id": 33,
      "number": "033",
      "name": "时蔬烤虾派对",
      "category": "烧烤",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "土豆",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "黄瓜",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 100,
      "description": "简单的烤蔬菜，鲜蔬疏脆好入口。",
      "image": "./assets/recipes/033.webp"
    },
    {
      "id": 34,
      "number": "034",
      "name": "露营方便烤鱼",
      "category": "烧烤",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 2,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "经过198次实验，精准把握火候与时间的配比，随时随地享受的美味烤鱼！",
      "image": "./assets/recipes/034.webp"
    },
    {
      "id": 35,
      "number": "035",
      "name": "梦幻蒜蓉海鲜咖",
      "category": "烧烤",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "使用梦幻果王大蒜进行多重调味， 金黄蒜蓉激发海鲜香气， 海鲜汁水饱满，入口仿佛海浪席卷舌尖。",
      "image": "./assets/recipes/035.webp"
    },
    {
      "id": 36,
      "number": "036",
      "name": "家常什锦烧烤",
      "category": "烧烤",
      "grade": "简单",
      "level": null,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "采用新鲜食材烤制的家常烧烤， 外酥里嫩，烤法质朴却焦香诱人。",
      "image": "./assets/recipes/036.webp"
    },
    {
      "id": 37,
      "number": "037",
      "name": "珍稀什锦烧烤",
      "category": "烧烤",
      "grade": "简单",
      "level": null,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "优选新鲜食材烤制的珍稀烧烤， 刚刚烤出来的，还在滋滋作响！",
      "image": "./assets/recipes/037.webp"
    },
    {
      "id": 38,
      "number": "038",
      "name": "梦幻什锦烧烤",
      "category": "烧烤",
      "grade": "简单",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "烧烤"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "甄选特等食材烤制的梦幻什锦烧烤， 炙烤下，每种食材都能烤出最诱人的香气， 站在百米之外都能闻到！",
      "image": "./assets/recipes/038.webp"
    },
    {
      "id": 39,
      "number": "039",
      "name": "时鱼汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 1,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "用时下鲜鱼做成的简单鱼汤，是捕鱼客骄傲的证明。",
      "image": "./assets/recipes/039.webp"
    },
    {
      "id": 40,
      "number": "040",
      "name": "番茄龙虾汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "禾夏风味",
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 40,
      "description": "禾夏人钟爱的菜肴。用不同的食材作为“心意”。",
      "image": "./assets/recipes/040.webp"
    },
    {
      "id": 41,
      "number": "041",
      "name": "靓仔鱼虾汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "禾夏风味",
      "foodTags": [
        "荤菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "海鱼",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "虾类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "喝完汤感觉精神抖擞，禾夏也称为“靓仔汤”。",
      "image": "./assets/recipes/041.webp"
    },
    {
      "id": 42,
      "number": "042",
      "name": "菌菇鲜鱼羹",
      "category": "汤羹",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "菌菇和鲜鱼煮在一起，激发了彼此的鲜味。",
      "image": "./assets/recipes/042.webp"
    },
    {
      "id": 43,
      "number": "043",
      "name": "鲜笃鱼汤",
      "category": "汤羹",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "竹子和鲜嫩鱼肉做成的鱼汤。鱼肉吸饱了竹香，很鲜美。",
      "image": "./assets/recipes/043.webp"
    },
    {
      "id": 44,
      "number": "044",
      "name": "珍蟹腌笃鲜",
      "category": "汤羹",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "蟹类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "竹笋",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "不管在哪里都紧紧抓住眼前的一切的青蟹，即便在锅中也从未放手。",
      "image": "./assets/recipes/044.webp"
    },
    {
      "id": 45,
      "number": "045",
      "name": "菌菇汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 1,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "用天然生长的菌菇做成的汤，铺在汤底，鲜美无比。",
      "image": "./assets/recipes/045.webp"
    },
    {
      "id": 46,
      "number": "046",
      "name": "海胆龙虾汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "海胆",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "龙虾",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "将海胆和龙虾一起炖煮的海味佳肴， 汤碗里盛着一片鲜美的大海。",
      "image": "./assets/recipes/046.webp"
    },
    {
      "id": 47,
      "number": "047",
      "name": "梦幻胡萝卜浓汤",
      "category": "汤羹",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "土豆",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "用梦幻果王胡萝卜精炖， 酸甜番茄和软糯土豆融化成浓厚汤底， 一口醇厚，余味中，是胡萝卜的清甜滋味。",
      "image": "./assets/recipes/047.webp"
    },
    {
      "id": 48,
      "number": "048",
      "name": "恰卡贝羹",
      "category": "汤羹",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "柔软鲜美的贝肉制作出辣味汤羹， 热情似火，仿佛置身烈日炙烤的海水中。",
      "image": "./assets/recipes/048.webp"
    },
    {
      "id": 49,
      "number": "049",
      "name": "肉饼蒸蛋",
      "category": "汤羹",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "软嫩的蒸蛋搭配吸饱汤汁的肉饼， 咸香滑嫩，营养与美味的结合！",
      "image": "./assets/recipes/049.webp"
    },
    {
      "id": 50,
      "number": "050",
      "name": "无限卷心暖汤锅",
      "category": "汤羹",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "卷心菜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "精选优质肉块与蒜瓣慢炖而成的暖汤锅， 层层叠叠的主角卷心菜，好像怎么都吃不完。",
      "image": "./assets/recipes/050.webp"
    },
    {
      "id": 51,
      "number": "051",
      "name": "四时蔬果汤",
      "category": "汤羹",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "汤羹"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "使用四季鲜果时蔬制作的汤羹，汤羹味美，透出时节的气息。",
      "image": "./assets/recipes/051.webp"
    },
    {
      "id": 52,
      "number": "052",
      "name": "花香蜜瓜派",
      "category": "甜点",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "甜瓜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鲜花",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "甜瓜和小麦做成的水果派，拥有酸甜口感，又十分饱腹。",
      "image": "./assets/recipes/052.webp"
    },
    {
      "id": 53,
      "number": "053",
      "name": "竹香苹果冰",
      "category": "甜点",
      "grade": "秘制",
      "level": null,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "禾夏风味",
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "云果最爱的苹果九九八十一种吃法，之一！",
      "image": "./assets/recipes/053.webp"
    },
    {
      "id": 54,
      "number": "054",
      "name": "独角仙米面包",
      "category": "甜点",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "水稻",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "独角仙模样的米面包，包有甜蜜水果馅，松软可口。",
      "image": "./assets/recipes/054.webp"
    },
    {
      "id": 55,
      "number": "055",
      "name": "三色果米糕",
      "category": "甜点",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "水稻",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "绿色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "红色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄色水果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "二阶"
      },
      "strength": 100,
      "description": "果汁和水稻做的蒸米糕，丝丝淡淡的甜，织成舌尖的甜蜜。",
      "image": "./assets/recipes/055.webp"
    },
    {
      "id": 56,
      "number": "056",
      "name": "莓果拌拌碗",
      "category": "甜点",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "火龙果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蓝莓",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "多种水果搭配酸奶混合而成， 边吃边搅拌，似乎还有燃脂的功效。",
      "image": "./assets/recipes/056.webp"
    },
    {
      "id": 57,
      "number": "057",
      "name": "橙香桃包",
      "category": "甜点",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "黄色水果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "桃子外形的美味包子，散发甜橙清香。 咬一口，心想事橙。",
      "image": "./assets/recipes/057.webp"
    },
    {
      "id": 58,
      "number": "058",
      "name": "梦幻草莓奶蛋糕",
      "category": "甜点",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "草莓",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "用梦幻果王草莓制作的双层奶油蛋糕， 酸酸甜甜，细腻软糯的草莓味， 是梦中的那个味道！",
      "image": "./assets/recipes/058.webp"
    },
    {
      "id": 59,
      "number": "059",
      "name": "梦幻冲击土豆派",
      "category": "甜点",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "土豆",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "用梦幻果王土豆烤制的超大土豆派， 表面的土豆烘烤出浓郁焦香，覆盖油润肉馅， 一勺挖到底，撬动多重满足！",
      "image": "./assets/recipes/059.webp"
    },
    {
      "id": 60,
      "number": "060",
      "name": "草莓奶蛋糕",
      "category": "甜点",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "草莓",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "水果做成的简单蛋糕，任何时候都带来甜蜜的滋味。",
      "image": "./assets/recipes/060.webp"
    },
    {
      "id": 61,
      "number": "061",
      "name": "梦幻流心菠萝挞",
      "category": "甜点",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "菠萝",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "谷物酥皮烘烤到酥至掉渣， 再将烘烤后的梦幻果王菠萝覆盖在酥皮上， 切一块，内馅是同样酸甜可口的菠萝流心。",
      "image": "./assets/recipes/061.webp"
    },
    {
      "id": 62,
      "number": "062",
      "name": "麦烘蛋糕",
      "category": "甜点",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "小麦做成的简单蛋糕。仔细咀嚼，似乎有甜甜的味道。",
      "image": "./assets/recipes/062.webp"
    },
    {
      "id": 63,
      "number": "063",
      "name": "香米糕",
      "category": "甜点",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "小米做成的米糕，充满了禾夏甜蜜的滋味。",
      "image": "./assets/recipes/063.webp"
    },
    {
      "id": 64,
      "number": "064",
      "name": "烤米布丁",
      "category": "甜点",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "诺森风味",
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 35,
      "description": "大米制成的布丁，甜而不腻，十分爽口。",
      "image": "./assets/recipes/064.webp"
    },
    {
      "id": 65,
      "number": "065",
      "name": "梦幻流心火蛋糕",
      "category": "甜点",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "火龙果",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "用梦幻果王火龙果熬制成浓郁果酱， 再藏进蛋糕，随时准备喷涌而出—— 据说，有人在切蛋糕时看见了火山爆发。",
      "image": "./assets/recipes/065.webp"
    },
    {
      "id": 66,
      "number": "066",
      "name": "梦幻星莓漫游派",
      "category": "甜点",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "贝类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蓝莓",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "使用梦幻果王蓝莓制作的派。 外皮咸香，内里是香甜诱人的流心蓝莓馅， 不知为何，每个人吃了都想推荐给别人。",
      "image": "./assets/recipes/066.webp"
    },
    {
      "id": 67,
      "number": "067",
      "name": "果味爆米花",
      "category": "甜点",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "玉米",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "红色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄色水果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 50,
      "description": "在玉米中加入水果果汁的爆米花， 颗颗酥脆，果香芬芳，看电影的好搭档。",
      "image": "./assets/recipes/067.webp"
    },
    {
      "id": 68,
      "number": "068",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 69,
      "number": "069",
      "name": "蓝莓厚乳松饼",
      "category": "甜点",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "蓝莓",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "软软的松饼配上厚乳与蓝莓， 蓬松不腻，奶香浓郁，搭配蓝莓让口感更加丰富。",
      "image": "./assets/recipes/069.webp"
    },
    {
      "id": 70,
      "number": "070",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 71,
      "number": "071",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 72,
      "number": "072",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 73,
      "number": "073",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 74,
      "number": "074",
      "name": null,
      "category": "甜点",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 75,
      "number": "075",
      "name": "蒜香流心奶面包",
      "category": "甜点",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "浓郁的蒜香遇见融化的芝士， 流心满满，一口咔嚓脆！",
      "image": "./assets/recipes/075.webp"
    },
    {
      "id": 76,
      "number": "076",
      "name": "和煦花果茶",
      "category": "饮品",
      "grade": "简单",
      "level": 1,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "禾夏风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类/鲜花",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鲜花",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "莫白用当地特产制作的茶饮。嚯嚯，阳光正好，慢慢饮。",
      "image": "./assets/recipes/076.webp"
    },
    {
      "id": 77,
      "number": "077",
      "name": "甜瓜珍色花茶",
      "category": "饮品",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "甜瓜",
          "qty": 2,
          "quality": "normal"
        },
        {
          "name": "鲜花",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "甜甜的香瓜做成的茶饮，香气顺着甜味溢满心间。",
      "image": "./assets/recipes/077.webp"
    },
    {
      "id": 78,
      "number": "078",
      "name": "馥郁瓜果茶",
      "category": "饮品",
      "grade": "简单",
      "level": 1,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "常见的瓜果煮成的简单茶汤，将疲惫一扫而光。",
      "image": "./assets/recipes/078.webp"
    },
    {
      "id": 79,
      "number": "079",
      "name": "梦幻百香溢满杯",
      "category": "饮品",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "蓝莓",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "芒果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "甜瓜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "百香果",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "二阶"
      },
      "strength": 170,
      "description": "使用梦幻果王百香果制作的果汁， 百香果的酸甜在味蕾跳跃，让人欲罢不能， 杯杯加满，果味溢出！",
      "image": "./assets/recipes/079.webp"
    },
    {
      "id": 80,
      "number": "080",
      "name": "绚烂果汁",
      "category": "饮品",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "用缤纷水果做成的果蔬汁，水果在不同层次上碰撞出绚烂的口感。",
      "image": "./assets/recipes/080.webp"
    },
    {
      "id": 81,
      "number": "081",
      "name": "漫香果麦奶",
      "category": "饮品",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "用水果和小麦制作的简单果汁，仿佛扑面而来的麦浪，堆倚在舌尖。",
      "image": "./assets/recipes/081.webp"
    },
    {
      "id": 82,
      "number": "082",
      "name": "恬恬米果酿",
      "category": "饮品",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "禾夏风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "禾夏特色的水稻和甜甜水果酿成，入口微甜，恍若禾夏初遇。",
      "image": "./assets/recipes/082.webp"
    },
    {
      "id": 83,
      "number": "083",
      "name": "青蔬果汁",
      "category": "饮品",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "用吸收了饱满晴天能量的蔬果榨汁，仿佛看到养育出蔬果的晴空流云。",
      "image": "./assets/recipes/083.webp"
    },
    {
      "id": 84,
      "number": "084",
      "name": "绵绵麦奶",
      "category": "饮品",
      "grade": "简单",
      "level": 4,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "用小麦压成的绵绵麦奶，入口间仿佛尝到了大地丰收的滋味。",
      "image": "./assets/recipes/084.webp"
    },
    {
      "id": 85,
      "number": "085",
      "name": "禾夏米麦奶",
      "category": "饮品",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "禾夏特色的水稻和小麦酿成。口感丰富，似是一曲乡野的歌。",
      "image": "./assets/recipes/085.webp"
    },
    {
      "id": 86,
      "number": "086",
      "name": "珍蔬麦饮",
      "category": "饮品",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 2,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "蔬果与小麦草鲜榨的汁，不知为什么，喝下就感觉很轻松。",
      "image": "./assets/recipes/086.webp"
    },
    {
      "id": 87,
      "number": "087",
      "name": "禾夏果米酿",
      "category": "饮品",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "苹果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "李子",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 50,
      "description": "禾夏特色的甜糯米酿，喝完只想……卧于田野，听稻乡合鸣。",
      "image": "./assets/recipes/087.webp"
    },
    {
      "id": 88,
      "number": "088",
      "name": "甘蔬米酪",
      "category": "饮品",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "用蔬菜和水稻发酵而成的米酪，兼有蔬菜独特的风味和米酪的酸甜。",
      "image": "./assets/recipes/088.webp"
    },
    {
      "id": 89,
      "number": "089",
      "name": "多彩萃蔬汁",
      "category": "饮品",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "红色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "绿色蔬菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄色水果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 50,
      "description": "用蔬菜萃取，让人放松的饮品，可以说是“群英荟萃”。",
      "image": "./assets/recipes/089.webp"
    },
    {
      "id": 90,
      "number": "090",
      "name": "梦幻甜瓜莓梦汁",
      "category": "饮品",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "草莓",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蓝莓",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "苹果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "甜瓜",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 170,
      "description": "将梦幻果王甜瓜切块榨汁的果饮， 尝一口，是裹着甜瓜与草莓果粒的鲜明口感， 据说能让人想起梦幻般的美好回忆。",
      "image": "./assets/recipes/090.webp"
    },
    {
      "id": 91,
      "number": "091",
      "name": "禾夏果一杯",
      "category": "饮品",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "苹果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "李子",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "甜瓜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "禾夏特产水果制作的果汁， 酸甜清新，禾夏居民的下午茶首选。",
      "image": "./assets/recipes/091.webp"
    },
    {
      "id": 92,
      "number": "092",
      "name": "花果罐罐奶",
      "category": "饮品",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类/鲜花",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "瓦罐现炖，奶香裹着花果香， 暖手又暖身，最适合秋冬时来一罐。",
      "image": "./assets/recipes/092.webp"
    },
    {
      "id": 93,
      "number": "093",
      "name": "火龙果芒酪酪",
      "category": "饮品",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "火龙果",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "芒果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "火龙果与芒果制作的冰酪，奶味香浓， 挖一勺冰冰凉，热情果香扑面而来。",
      "image": "./assets/recipes/093.webp"
    },
    {
      "id": 94,
      "number": "094",
      "name": "烈火菠萝",
      "category": "饮品",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "菠萝",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "菠萝与胡萝卜制作的混合果饮，风味鲜明。 烈火的颜色，“燃出”健康的味道。",
      "image": "./assets/recipes/094.webp"
    },
    {
      "id": 95,
      "number": "095",
      "name": "莓雪花乳",
      "category": "饮品",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "草莓",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "鲜花",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "草莓甜味与花香搭配，加入浓醇牛奶， 调制出回味悠长的花香果饮，浪漫满杯。",
      "image": "./assets/recipes/095.webp"
    },
    {
      "id": 96,
      "number": "096",
      "name": "树果一号派对",
      "category": "饮品",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "芒果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "李子",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "牛油果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "苹果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 60,
      "description": "新鲜树果制作的气泡果饮， 咕嘟咕嘟，清热解暑，是时候来场树果派对了！",
      "image": "./assets/recipes/096.webp"
    },
    {
      "id": 97,
      "number": "097",
      "name": null,
      "category": "饮品",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 98,
      "number": "098",
      "name": null,
      "category": "饮品",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 99,
      "number": "099",
      "name": "塔法果一杯",
      "category": "饮品",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "仙人掌果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "牛油果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "芒果",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "塔法特产水果制作的清凉果饮， 果香馥郁，享受三种不同的塔法果味！",
      "image": "./assets/recipes/099.webp"
    },
    {
      "id": 100,
      "number": "100",
      "name": "家常什锦饮",
      "category": "饮品",
      "grade": "简单",
      "level": null,
      "quality": "B",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 30,
      "description": "采用新鲜食材调制的家常饮品， 搭配多样，把自然的风味装进杯中。",
      "image": "./assets/recipes/100.webp"
    },
    {
      "id": 101,
      "number": "101",
      "name": "珍稀什锦饮",
      "category": "饮品",
      "grade": "简单",
      "level": null,
      "quality": "A",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 50,
      "description": "优选新鲜食材调制的珍稀饮品， 什么都可以加，加什么都健康！",
      "image": "./assets/recipes/101.webp"
    },
    {
      "id": 102,
      "number": "102",
      "name": "梦幻什锦饮",
      "category": "饮品",
      "grade": "简单",
      "level": null,
      "quality": "S",
      "kitchen": "榨汁机",
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "素食/荤菜",
          "qty": 2,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "甄选特等食材调制的梦幻什锦饮， 色彩层叠，仿佛落入杯中的美梦， 口感丰沛，却不失清爽的风味。",
      "image": "./assets/recipes/102.webp"
    },
    {
      "id": 103,
      "number": "103",
      "name": "裹裹虾炸鱼",
      "category": "炸物",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "虾类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "罕见的虾和鱼做成的炸物。一层裹一层，咬开就会体验到层层酥脆和鲜美。",
      "image": "./assets/recipes/103.webp"
    },
    {
      "id": 104,
      "number": "104",
      "name": "梦幻三仙过海鱼",
      "category": "炸物",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "海鱼",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "三阶"
      },
      "strength": 130,
      "description": "蘑菇和青竹鱼一起炸得酥脆，分不清鲜的是蘑菇，还是鱼。",
      "image": "./assets/recipes/104.webp"
    },
    {
      "id": 105,
      "number": "105",
      "name": "梦幻茄香丸子煲",
      "category": "炸物",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "茄子",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "茄子塞肉炸酥，充分萃取油脂精华—— 巨大的梦幻果王茄子， 自然要大量的肉和蘑菇相配！",
      "image": "./assets/recipes/105.webp"
    },
    {
      "id": 106,
      "number": "106",
      "name": null,
      "category": "炸物",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 107,
      "number": "107",
      "name": "番茄烤薯饼",
      "category": "炸物",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "土豆",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "番茄切丁，混合土豆泥烤制而成， 酸甜软糯，趁热吃风味最佳。",
      "image": "./assets/recipes/107.webp"
    },
    {
      "id": 108,
      "number": "108",
      "name": "酥脆茄盒",
      "category": "炸物",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "茄子",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "茄子夹上肉馅，裹满淀粉，炸至金黄， 就是一份油亮脆香的禾夏风味佳肴。",
      "image": "./assets/recipes/108.webp"
    },
    {
      "id": 109,
      "number": "109",
      "name": "谷物粥",
      "category": "主食",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "谷物类",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 40,
      "description": "谷物做成的简单菜肴，片片谷物如云洒落胃中。",
      "image": "./assets/recipes/109.webp"
    },
    {
      "id": 110,
      "number": "110",
      "name": "果蔬沙拉",
      "category": "主食",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄瓜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 60,
      "description": "简单的瓜果和蔬菜，补充水分和维生素。",
      "image": "./assets/recipes/110.webp"
    },
    {
      "id": 111,
      "number": "111",
      "name": "乡野粥",
      "category": "主食",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "用蔬菜做成的简单粥品，仿佛乡野的风告慰心间。",
      "image": "./assets/recipes/111.webp"
    },
    {
      "id": 112,
      "number": "112",
      "name": "握鱼大手卷",
      "category": "主食",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鱼",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "水稻包裹着鲜嫩的鱼肉，握在手中，吃下却一口满足。",
      "image": "./assets/recipes/112.webp"
    },
    {
      "id": 113,
      "number": "113",
      "name": "拾贝粥",
      "category": "主食",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "贝类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "用贝类和小麦做成的粥品，麦香与鲜甜贝类的完美融合。",
      "image": "./assets/recipes/113.webp"
    },
    {
      "id": 114,
      "number": "114",
      "name": "海鲜粥",
      "category": "主食",
      "grade": "简单",
      "level": 2,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "熬煮海鲜做成的粥，鲜得掉眉。",
      "image": "./assets/recipes/114.webp"
    },
    {
      "id": 115,
      "number": "115",
      "name": "多果流彩捞饭",
      "category": "主食",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "黄色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "绿色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "红色水果",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "用水果做成的酸甜捞饭，炎炎炽日，也能激发食欲。",
      "image": "./assets/recipes/115.webp"
    },
    {
      "id": 116,
      "number": "116",
      "name": "晶彩蒸鱼饭",
      "category": "主食",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "河鱼",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "用晶粒般的顶级谷物蒸的鱼。盎然的生机晶亮地溢出锅。",
      "image": "./assets/recipes/116.webp"
    },
    {
      "id": 117,
      "number": "117",
      "name": "外婆菜饭",
      "category": "主食",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "胡萝卜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "卷心菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "把食材和米饭乱炖在一起，焖出一锅喷香的米饭。",
      "image": "./assets/recipes/117.webp"
    },
    {
      "id": 118,
      "number": "118",
      "name": "梦幻鲜鱼寿司",
      "category": "主食",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "gold"
        },
        {
          "name": "水稻",
          "qty": 2,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "只用一把刀，还原鱼本味。",
      "image": "./assets/recipes/118.webp"
    },
    {
      "id": 119,
      "number": "119",
      "name": "菠萝烩饭",
      "category": "主食",
      "grade": "简单",
      "level": 4,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "菠萝",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "酸甜菠萝拱卫喷香米饭，粒粒饱满金黄， 甜香与米香融合，让人欲罢不能。",
      "image": "./assets/recipes/119.webp"
    },
    {
      "id": 120,
      "number": "120",
      "name": "茄茄擂辣饭",
      "category": "主食",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "茄子",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "紫茄鲜软，绿椒清脆，番茄酸甜， 炖出浓缩汤汁，裹满每一粒米。",
      "image": "./assets/recipes/120.webp"
    },
    {
      "id": 121,
      "number": "121",
      "name": "健康金玉沙拉",
      "category": "主食",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄瓜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "卷心菜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "选用健康的蔬果搭配， 清爽的口感，在风味与色彩间达成平衡。",
      "image": "./assets/recipes/121.webp"
    },
    {
      "id": 122,
      "number": "122",
      "name": "梦幻金玉满堂饭",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "用梦幻果王水稻出产的大米炒制而成， 乳白米粒仿若珍珠，被蛋液包裹， 粒粒分明，喷香弹牙。",
      "image": "./assets/recipes/122.webp"
    },
    {
      "id": 123,
      "number": "123",
      "name": "梦幻卷心仙春卷",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "肉",
          "qty": 2,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "卷心菜",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "三阶"
      },
      "strength": 160,
      "description": "用巨大的梦幻果王卷心菜制作外皮， 卷上一层又一层的蔬菜和肉， 快把春卷捆紧，当心美味外溢！",
      "image": "./assets/recipes/123.webp"
    },
    {
      "id": 124,
      "number": "124",
      "name": "梦幻焰爆辣鲜饭",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 190,
      "description": "将梦幻果王辣椒下锅爆炒， 口水涟涟地制作出呛鼻爆辣海鲜饭！ 海味与辣味结合，火热的美味由此诞生。",
      "image": "./assets/recipes/124.webp"
    },
    {
      "id": 125,
      "number": "125",
      "name": "梦幻全家福塔可",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "虾类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "玉米",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "梦幻果王玉米磨粉，制成饼皮， 脆口蔬菜、鲜香虾肉，层层垒筑其中， 种类多多，每一口，都是不同的体验！",
      "image": "./assets/recipes/125.webp"
    },
    {
      "id": 126,
      "number": "126",
      "name": "梦幻舒身沙拉",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "虾类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄瓜",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 180,
      "description": "梦幻果王黄瓜搭配清香菜蔬制成的沙拉， 少许料汁增添风味，青蔬入口， 黄瓜香气弥漫口腔，令人通体舒泰。",
      "image": "./assets/recipes/126.webp"
    },
    {
      "id": 127,
      "number": "127",
      "name": "三色蔬焗饭",
      "category": "主食",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "绿色蔬菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "红色蔬菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄色蔬菜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "用田园蔬菜制成的蔬菜饭，烤箱将蔬菜和米饭的香气完全激发了。",
      "image": "./assets/recipes/127.webp"
    },
    {
      "id": 128,
      "number": "128",
      "name": "莎莎酱辣卷饼",
      "category": "主食",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "辣椒",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "用料扎实、口感清爽的塔法风味卷饼， 风味独特的辣椒是点睛之笔，够辣才过瘾。",
      "image": "./assets/recipes/128.webp"
    },
    {
      "id": 129,
      "number": "129",
      "name": "蔬山土豆泥",
      "category": "主食",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "土豆",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 60,
      "description": "绵密沙软的土豆拌入脆嫩鲜蔬， 柔滑咸香，刚放进嘴里就化开了！",
      "image": "./assets/recipes/129.webp"
    },
    {
      "id": 130,
      "number": "130",
      "name": "天然沙拉",
      "category": "主食",
      "grade": "简单",
      "level": 1,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "水果类/鲜花",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "新鲜花果与蘑菇拌成的天然沙拉， 清甜爽脆，不带厚重调味的自然本味。",
      "image": "./assets/recipes/130.webp"
    },
    {
      "id": 131,
      "number": "131",
      "name": "番茄炸鱼披萨",
      "category": "主食",
      "grade": "招牌",
      "level": 5,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "番茄",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "钓鱼之力",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "将鱼做成鱼排，塞入小麦面皮中烤制。星海旅行时很常见。",
      "image": "./assets/recipes/131.webp"
    },
    {
      "id": 132,
      "number": "132",
      "name": "鱼香焗饭",
      "category": "主食",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 45,
      "description": "让新鲜鱼肉包裹在腌制多汁的米饭中，飘香米汁混合鱼肉，烤后香酥四溢。",
      "image": "./assets/recipes/132.webp"
    },
    {
      "id": 133,
      "number": "133",
      "name": "美味海风披萨",
      "category": "主食",
      "grade": "招牌",
      "level": 7,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 110,
      "description": "美味海鲜做成的披萨，捕获激昂的海风，满满饱腹的味道！",
      "image": "./assets/recipes/133.webp"
    },
    {
      "id": 134,
      "number": "134",
      "name": "海烩焗饭",
      "category": "主食",
      "grade": "简单",
      "level": 4,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "米粒凝固了海浪的波涛，鲜美却从波涛里越洋而来。",
      "image": "./assets/recipes/134.webp"
    },
    {
      "id": 135,
      "number": "135",
      "name": "田园蔬荟披萨",
      "category": "主食",
      "grade": "招牌",
      "level": 6,
      "quality": "A",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "黄瓜",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "田园蔬菜制成的披萨，蔬香荟萃，碰撞出不一样的田园味道。",
      "image": "./assets/recipes/135.webp"
    },
    {
      "id": 136,
      "number": "136",
      "name": "梦幻千层汉堡",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "卷心菜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蛋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "肉",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "三阶"
      },
      "strength": 170,
      "description": "用梦幻果王小麦制作层层汉堡片， 加入各种丰富食材做成的超大汉堡， 多汁美味，是果王实力的象征！",
      "image": "./assets/recipes/136.webp"
    },
    {
      "id": 137,
      "number": "137",
      "name": "年糕蔬菜面",
      "category": "主食",
      "grade": "宴客",
      "level": 8,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水稻",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "小米年糕配小麦汤面，双份的主食，双份的满足！",
      "image": "./assets/recipes/137.webp"
    },
    {
      "id": 138,
      "number": "138",
      "name": "鱼蔬大拉面",
      "category": "主食",
      "grade": "招牌",
      "level": 5,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "鱼类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "用简单鱼类做成的拉面，迎面恍若有海风扑来。",
      "image": "./assets/recipes/138.webp"
    },
    {
      "id": 139,
      "number": "139",
      "name": "海鲜大铺面",
      "category": "主食",
      "grade": "简单",
      "level": 3,
      "quality": "A",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "荤素菜"
      ],
      "ingredients": [
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "轻盈潜行",
        "tier": "一阶"
      },
      "strength": 70,
      "description": "用简单海鲜做成的拉面，海鲜排排铺在面上，鲜活得像跳起来。",
      "image": "./assets/recipes/139.webp"
    },
    {
      "id": 140,
      "number": "140",
      "name": "沁凉水果面",
      "category": "主食",
      "grade": "简单",
      "level": 4,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 60,
      "description": "将面煮熟后迅速放入果味汤底。晾凉的面条筋道爽口，又沁出果香。",
      "image": "./assets/recipes/140.webp"
    },
    {
      "id": 141,
      "number": "141",
      "name": "暖暖阳汤面",
      "category": "主食",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "禾夏风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 2,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "用阳光晒得暖暖的麦子制作的汤面。阳光曾暖过麦子，现在也暖了胃。",
      "image": "./assets/recipes/141.webp"
    },
    {
      "id": 142,
      "number": "142",
      "name": "梦幻番茄汤汁面",
      "category": "主食",
      "grade": "宴客",
      "level": 9,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "大蒜",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "番茄",
          "qty": 1,
          "quality": "gold"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "三阶"
      },
      "strength": 190,
      "description": "使用梦幻果王番茄制作的汤汁面， 浓郁醇厚的番茄味， 光是闻一闻，就让人胃口大开。",
      "image": "./assets/recipes/142.webp"
    },
    {
      "id": 143,
      "number": "143",
      "name": "乡蔬小麦面",
      "category": "主食",
      "grade": "简单",
      "level": 3,
      "quality": "B",
      "kitchen": "煮锅",
      "cuisine": "通行风味",
      "foodTags": [
        "素菜"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 40,
      "description": "简单蔬菜做成的小麦面。菜汁将面染上健康色彩，低卡又饱腹。",
      "image": "./assets/recipes/143.webp"
    },
    {
      "id": 144,
      "number": "144",
      "name": null,
      "category": "主食",
      "grade": null,
      "level": null,
      "quality": null,
      "kitchen": null,
      "cuisine": null,
      "foodTags": [],
      "ingredients": [],
      "effect": null,
      "strength": null,
      "description": ""
    },
    {
      "id": 145,
      "number": "145",
      "name": "奇迹盛宴大锅炖",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "炖菜"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 丸子、蔬菜、炖肉块——就是地道大锅炖， 爱吃什么尽管挑，锅里都是热乎的。",
      "image": "./assets/recipes/145.webp"
    },
    {
      "id": 146,
      "number": "146",
      "name": "奇迹盛宴大烤串",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "烧烤"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 精选大块肉和蔬果制作的烤串，香喷喷， 用料扎实，很少有人能一口气吃完。",
      "image": "./assets/recipes/146.webp"
    },
    {
      "id": 147,
      "number": "147",
      "name": "奇迹盛宴丰年饭",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "主食"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 丰盛到令人垂涎的海鲜饭， 一口满足，舌尖的豪华海底游。",
      "image": "./assets/recipes/147.webp"
    },
    {
      "id": 148,
      "number": "148",
      "name": "奇迹盛宴极火炒",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "炒菜"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 选用最新鲜的海鲜和蔬菜制作， 煎炸焖煮样样不落，道道均是美味。",
      "image": "./assets/recipes/148.webp"
    },
    {
      "id": 149,
      "number": "149",
      "name": "奇迹盛宴甜点塔",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "甜点"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 精制面粉加上优质水果和奶酪 华丽的外表下是更加华丽的口味。",
      "image": "./assets/recipes/149.webp"
    },
    {
      "id": 150,
      "number": "150",
      "name": "奇迹盛宴瓦罐汤",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "汤羹"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 蔬菜和肉类长时间炖煮后溢出的精华， 全部汇集在汤底，鲜香扑鼻。",
      "image": "./assets/recipes/150.webp"
    },
    {
      "id": 151,
      "number": "151",
      "name": "奇迹盛宴炸串碗",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "炸物"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 海鲜和植物块茎一起炸至金黄， 组成香酥四溢的能量炸弹！",
      "image": "./assets/recipes/151.webp"
    },
    {
      "id": 152,
      "number": "152",
      "name": "奇迹盛宴畅饮桶",
      "category": "奇迹盛宴",
      "grade": "奇迹盛宴",
      "level": null,
      "quality": "S",
      "kitchen": null,
      "cuisine": "通行风味",
      "foodTags": [
        "饮品"
      ],
      "ingredients": [],
      "effect": null,
      "strength": 180,
      "description": "高端的食材，奇迹的烹饪，巨大的美味！ 满满一大桶果汁，由多种水果混合酿造而成。 派对必备，和朋友分享甜蜜！",
      "image": "./assets/recipes/152.webp"
    },
    {
      "id": 153,
      "number": "153",
      "name": "轰炸大菇肉",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤素菜",
        "炸物"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "海鲜",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "像夜市“轰炸大鱿鱼”的菜， 看起来是肉，尝起来……",
      "image": "./assets/recipes/153.webp"
    },
    {
      "id": 154,
      "number": "154",
      "name": "冬虫夏草煲",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "素菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "蘑菇",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "竹笋",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "蔬菜类",
          "qty": 1,
          "quality": "purple"
        }
      ],
      "effect": {
        "name": "大力播洒",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "不是你以为的那种虫，也不是你以为的那种草……",
      "image": "./assets/recipes/154.webp"
    },
    {
      "id": 155,
      "number": "155",
      "name": "琉璃水果派",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "大力敲伐",
        "tier": "一阶"
      },
      "strength": 80,
      "description": "以水果入料的美味小蛋糕，是下午茶桌上的常驻甜品。",
      "image": "./assets/recipes/155.webp"
    },
    {
      "id": 156,
      "number": "156",
      "name": "卡拉红汁炖肉",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "荤菜",
        "炖菜"
      ],
      "ingredients": [
        {
          "name": "荤菜",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "谷物类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快速翻土",
        "tier": "二阶"
      },
      "strength": 90,
      "description": "哈佩诺家族流传下来的秘方。使用晒干的肉类炖煮，加入红酒、香料等，形成棕红色的浓稠炖菜。能量炸弹！",
      "image": "./assets/recipes/156.webp"
    },
    {
      "id": 157,
      "number": "157",
      "name": "甜饼果茶",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "煮锅",
      "cuisine": null,
      "foodTags": [
        "饮品"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 35,
      "description": "酥脆饼干包裹住甜甜的茶饮， 咬一口杯子，口感酥脆又丰富！",
      "image": "./assets/recipes/157.webp"
    },
    {
      "id": 158,
      "number": "158",
      "name": "百果甜甜圈",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "紫水果",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": {
        "name": "快乐传递",
        "tier": "二阶"
      },
      "strength": 80,
      "description": "把树上摘的水果统统塞进甜甜圈， 看着就好吃！ 不过不能多吃，小心蛀牙……",
      "image": "./assets/recipes/158.webp"
    },
    {
      "id": 159,
      "number": "159",
      "name": "鲜莓慕雪蛋糕",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "草莓",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 90,
      "description": "用鲜草莓和淡奶油制作的生日蛋糕， 祝你每天都有在皑皑的白雪中， 发现酸酸甜甜鲜草莓的好心情！",
      "image": "./assets/recipes/159.webp"
    },
    {
      "id": 160,
      "number": "160",
      "name": "阳光菠菠蛋糕",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "菠萝",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "小麦",
          "qty": 1,
          "quality": "purple"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 90,
      "description": "用菠萝和奶酪制作的生日蛋糕， 祝愿你每天都有甜甜的菠萝般—— 阳光灿烂的好心情！",
      "image": "./assets/recipes/160.webp"
    },
    {
      "id": 161,
      "number": "161",
      "name": "原香醇麦蛋糕",
      "category": "秘制菜",
      "grade": "秘制",
      "level": null,
      "quality": "S",
      "kitchen": "烤箱",
      "cuisine": null,
      "foodTags": [
        "甜点"
      ],
      "ingredients": [
        {
          "name": "小麦",
          "qty": 2,
          "quality": "purple"
        },
        {
          "name": "奶",
          "qty": 1,
          "quality": "normal"
        },
        {
          "name": "水果类",
          "qty": 1,
          "quality": "normal"
        }
      ],
      "effect": null,
      "strength": 90,
      "description": "用百分百纯小麦制作的生日蛋糕， 祝你每天都有站在麦田的尽头， 拥抱暖阳的好心情！",
      "image": "./assets/recipes/161.webp"
    }
  ]
};
