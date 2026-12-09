/*
 * 掌上星布谷地 · 站点数据
 * ------------------------------------------------------------
 * 数据来源：E:\\qq\\星布谷地花.xlsx
 * 工作表：花杂交配方表（13/32）
 * 收录：14 个花种 / 93 种花色 / 51 条配方
 * 其中 42 种初始色；87 张花色图来自布谷工具箱（透明底 WebP），
 * 其余 6 种（牵牛花）使用内置 SVG 绘制。
 *
 * 字段说明（详细版见 README.md）：
 *   species[]                花种
 *     id / name / category   唯一 ID、花种名、分类
 *     color / accent         图标配色（花瓣 / 花心）
 *     shape                  图标形状：round（圆瓣）或 lily（长瓣）
 *     note                   花种说明
 *
 *   flowers[]                花色
 *     id                     唯一 ID，配方里引用它
 *     number                 图鉴编号（001–093）
 *     speciesId              所属花种 ID
 *     name                   花色名
 *     quality                品质：common / blue / purple / gold
 *     color / accent         花瓣 / 花心颜色
 *     initial                是否为初始花色
 *     acquisition            获取途径
 *     note                   备注（名称差异等）
 *     source                 资料来源
 *     image                  花色图片地址；加载失败时自动回退 SVG
 *     recipes[]              配方；初始花色为空数组
 *        type                "cross" 杂交 | "self" 自交
 *        parents             亲本 ID 数组
 *
 * 说明：
 *   - 雏菊 035 采用配方表名称“淡粉雏菊”，别名“香槟雏菊”保留在 note 中；
 *     037 的花色列表写作“董紫雏菊”，按成品名与收藏界面统一为“堇紫雏菊”。
 *     原名均保留在 note 中，搜索仍可命中。
 *   - 小丽花 049 的成品名栏写作“鄢紫”，已按花色列表更正为“嫣紫”。
 */

window.SITE_CONFIG = {
  siteName: "掌上星布谷地",
  subtitle: "星布谷地工具箱",
  tagline: "同种相邻，每日浇水，等一朵新颜色。",
  dataVersion: "配方表 13/32 · v1.0",
  updatedAt: "2026-12-08",
  storageKey: "flower-atlas-progress-v1"
};

window.FLOWER_DATA = {
  "qualities": [
    {
      "id": "common",
      "label": "白色",
      "order": 0
    },
    {
      "id": "blue",
      "label": "蓝色",
      "order": 1
    },
    {
      "id": "purple",
      "label": "紫色",
      "order": 2
    },
    {
      "id": "gold",
      "label": "金色",
      "order": 3
    }
  ],
  "categories": [
    "常驻花卉",
    "赛季限定",
    "星海花种"
  ],
  "species": [
    {
      "id": "lily",
      "name": "百合",
      "category": "常驻花卉",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "shape": "lily",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "protea",
      "name": "帝王花",
      "category": "常驻花卉",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "campanula",
      "name": "风铃草",
      "category": "星海花种",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 7 种花色，其中 3 种为初始色。"
    },
    {
      "id": "amaryllis",
      "name": "朱顶红",
      "category": "常驻花卉",
      "color": "#ec8a3a",
      "accent": "#e7c56f",
      "shape": "lily",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "sunflower",
      "name": "向日葵",
      "category": "常驻花卉",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "daisy",
      "name": "雏菊",
      "category": "常驻花卉",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "rose",
      "name": "月季",
      "category": "常驻花卉",
      "color": "#efa9c1",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 6 种花色，其中 3 种为初始色。"
    },
    {
      "id": "dahlia",
      "name": "小丽花",
      "category": "星海花种",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 7 种花色，其中 3 种为初始色。"
    },
    {
      "id": "stock",
      "name": "紫罗兰",
      "category": "星海花种",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 8 种花色，其中 3 种为初始色。"
    },
    {
      "id": "canna",
      "name": "美人蕉",
      "category": "星海花种",
      "color": "#ec9a4f",
      "accent": "#e7c56f",
      "shape": "lily",
      "note": "共 7 种花色，其中 3 种为初始色。"
    },
    {
      "id": "portulaca",
      "name": "大花马齿苋",
      "category": "星海花种",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 8 种花色，其中 3 种为初始色。"
    },
    {
      "id": "agapanthus",
      "name": "百子莲",
      "category": "星海花种",
      "color": "#8aa9d8",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 7 种花色，其中 3 种为初始色。"
    },
    {
      "id": "adonis",
      "name": "冰凌花",
      "category": "赛季限定",
      "color": "#ec9a4f",
      "accent": "#e7c56f",
      "shape": "round",
      "note": "共 7 种花色，其中 3 种为初始色。沐雪季限定花种。"
    },
    {
      "id": "morning-glory",
      "name": "牵牛花",
      "category": "常驻花卉",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "shape": "lily",
      "note": "共 6 种花色，其中 3 种为初始色。花色名以“矮牵牛”记录。"
    }
  ],
  "flowers": [
    {
      "id": "lily-001",
      "number": 1,
      "speciesId": "lily",
      "name": "白百合",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-001.webp",
      "recipes": []
    },
    {
      "id": "lily-002",
      "number": 2,
      "speciesId": "lily",
      "name": "黄百合",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-002.webp",
      "recipes": []
    },
    {
      "id": "lily-003",
      "number": 3,
      "speciesId": "lily",
      "name": "青百合",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-003.webp",
      "recipes": []
    },
    {
      "id": "lily-004",
      "number": 4,
      "speciesId": "lily",
      "name": "灿黄百合",
      "quality": "blue",
      "color": "#f4c03e",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄百合 + 白百合杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-004.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "lily-002",
            "lily-001"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "lily-005",
      "number": 5,
      "speciesId": "lily",
      "name": "紫霞百合",
      "quality": "blue",
      "color": "#b78bd8",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由青百合自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-005.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "lily-003",
            "lily-003"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "lily-006",
      "number": 6,
      "speciesId": "lily",
      "name": "黑绒百合",
      "quality": "purple",
      "color": "#4a3b50",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫霞百合自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/lily-006.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "lily-005",
            "lily-005"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "protea-007",
      "number": 7,
      "speciesId": "protea",
      "name": "紫帝王花",
      "quality": "common",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-007.webp",
      "recipes": []
    },
    {
      "id": "protea-008",
      "number": 8,
      "speciesId": "protea",
      "name": "白帝王花",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-008.webp",
      "recipes": []
    },
    {
      "id": "protea-009",
      "number": 9,
      "speciesId": "protea",
      "name": "红帝王花",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-009.webp",
      "recipes": []
    },
    {
      "id": "protea-010",
      "number": 10,
      "speciesId": "protea",
      "name": "奶桃帝王花",
      "quality": "blue",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白帝王花 + 紫帝王花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-010.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "protea-008",
            "protea-007"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "protea-011",
      "number": 11,
      "speciesId": "protea",
      "name": "瑰茶帝王花",
      "quality": "blue",
      "color": "#c96f7d",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由红帝王花自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-011.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "protea-009",
            "protea-009"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "protea-012",
      "number": 12,
      "speciesId": "protea",
      "name": "炽霞帝王花",
      "quality": "purple",
      "color": "#e2705f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由瑰茶帝王花 + 奶桃帝王花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/protea-012.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "protea-011",
            "protea-010"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "campanula-013",
      "number": 13,
      "speciesId": "campanula",
      "name": "白风铃草",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-013.webp",
      "recipes": []
    },
    {
      "id": "campanula-014",
      "number": 14,
      "speciesId": "campanula",
      "name": "青风铃草",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-014.webp",
      "recipes": []
    },
    {
      "id": "campanula-015",
      "number": 15,
      "speciesId": "campanula",
      "name": "黄风铃草",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-015.webp",
      "recipes": []
    },
    {
      "id": "campanula-016",
      "number": 16,
      "speciesId": "campanula",
      "name": "浅粉风铃草",
      "quality": "blue",
      "color": "#f3b6c4",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白风铃草自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-016.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "campanula-013",
            "campanula-013"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "campanula-017",
      "number": 17,
      "speciesId": "campanula",
      "name": "淡蓝风铃草",
      "quality": "blue",
      "color": "#a9c7e2",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄风铃草 + 青风铃草杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-017.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "campanula-015",
            "campanula-014"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "campanula-018",
      "number": 18,
      "speciesId": "campanula",
      "name": "绯粉风铃草",
      "quality": "purple",
      "color": "#e27a9a",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄风铃草 + 浅粉风铃草杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-018.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "campanula-015",
            "campanula-016"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "campanula-019",
      "number": 19,
      "speciesId": "campanula",
      "name": "星漫风铃草",
      "quality": "gold",
      "color": "#c0a4e6",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由绯粉风铃草 + 淡蓝风铃草杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/campanula-019.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "campanula-018",
            "campanula-017"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "amaryllis-020",
      "number": 20,
      "speciesId": "amaryllis",
      "name": "橘朱顶红",
      "quality": "common",
      "color": "#ec8a3a",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-020.webp",
      "recipes": []
    },
    {
      "id": "amaryllis-021",
      "number": 21,
      "speciesId": "amaryllis",
      "name": "红朱顶红",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-021.webp",
      "recipes": []
    },
    {
      "id": "amaryllis-022",
      "number": 22,
      "speciesId": "amaryllis",
      "name": "白朱顶红",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-022.webp",
      "recipes": []
    },
    {
      "id": "amaryllis-023",
      "number": 23,
      "speciesId": "amaryllis",
      "name": "雀黄朱顶红",
      "quality": "blue",
      "color": "#e8c14c",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由橘朱顶红自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-023.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "amaryllis-020",
            "amaryllis-020"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "amaryllis-024",
      "number": 24,
      "speciesId": "amaryllis",
      "name": "奶桃朱顶红",
      "quality": "blue",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白朱顶红 + 红朱顶红杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-024.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "amaryllis-022",
            "amaryllis-021"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "amaryllis-025",
      "number": 25,
      "speciesId": "amaryllis",
      "name": "青夏朱顶红",
      "quality": "purple",
      "color": "#8fc7c2",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由雀黄朱顶红自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/amaryllis-025.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "amaryllis-023",
            "amaryllis-023"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "sunflower-026",
      "number": 26,
      "speciesId": "sunflower",
      "name": "红向日葵",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-026.webp",
      "recipes": []
    },
    {
      "id": "sunflower-027",
      "number": 27,
      "speciesId": "sunflower",
      "name": "黄向日葵",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-027.webp",
      "recipes": []
    },
    {
      "id": "sunflower-028",
      "number": 28,
      "speciesId": "sunflower",
      "name": "绿向日葵",
      "quality": "common",
      "color": "#7fb37a",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-028.webp",
      "recipes": []
    },
    {
      "id": "sunflower-029",
      "number": 29,
      "speciesId": "sunflower",
      "name": "炽橙向日葵",
      "quality": "blue",
      "color": "#ef7d32",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄向日葵 + 红向日葵杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-029.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "sunflower-027",
            "sunflower-026"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "sunflower-030",
      "number": 30,
      "speciesId": "sunflower",
      "name": "奶黄向日葵",
      "quality": "blue",
      "color": "#f3df9f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由绿向日葵自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-030.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "sunflower-028",
            "sunflower-028"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "sunflower-031",
      "number": 31,
      "speciesId": "sunflower",
      "name": "淡粉向日葵",
      "quality": "purple",
      "color": "#f0b7c5",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由炽橙向日葵 + 奶黄向日葵杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/sunflower-031.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "sunflower-029",
            "sunflower-030"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "daisy-032",
      "number": 32,
      "speciesId": "daisy",
      "name": "白雏菊",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-032.webp",
      "recipes": []
    },
    {
      "id": "daisy-033",
      "number": 33,
      "speciesId": "daisy",
      "name": "黄雏菊",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-033.webp",
      "recipes": []
    },
    {
      "id": "daisy-034",
      "number": 34,
      "speciesId": "daisy",
      "name": "青雏菊",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-034.webp",
      "recipes": []
    },
    {
      "id": "daisy-035",
      "number": 35,
      "speciesId": "daisy",
      "name": "淡粉雏菊",
      "quality": "blue",
      "color": "#f0b7c5",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白雏菊 + 黄雏菊杂交获得。",
      "note": "部分资料与收藏界面写作“香槟雏菊”，本表以“淡粉雏菊”为准。",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-035.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "daisy-032",
            "daisy-033"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "daisy-036",
      "number": 36,
      "speciesId": "daisy",
      "name": "青夏雏菊",
      "quality": "blue",
      "color": "#8fc7c2",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由青雏菊自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-036.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "daisy-034",
            "daisy-034"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "daisy-037",
      "number": 37,
      "speciesId": "daisy",
      "name": "堇紫雏菊",
      "quality": "purple",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由淡粉雏菊 + 青夏雏菊杂交获得。",
      "note": "配方表花色列表写作“董紫雏菊”，成品名与收藏界面为“堇紫雏菊”。",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/daisy-037.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "daisy-035",
            "daisy-036"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "rose-038",
      "number": 38,
      "speciesId": "rose",
      "name": "粉月季",
      "quality": "common",
      "color": "#efa9c1",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-038.webp",
      "recipes": []
    },
    {
      "id": "rose-039",
      "number": 39,
      "speciesId": "rose",
      "name": "蓝月季",
      "quality": "common",
      "color": "#8aa9d8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-039.webp",
      "recipes": []
    },
    {
      "id": "rose-040",
      "number": 40,
      "speciesId": "rose",
      "name": "青月季",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-040.webp",
      "recipes": []
    },
    {
      "id": "rose-041",
      "number": 41,
      "speciesId": "rose",
      "name": "紫霞月季",
      "quality": "blue",
      "color": "#b78bd8",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由蓝月季 + 粉月季杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-041.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "rose-039",
            "rose-038"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "rose-042",
      "number": 42,
      "speciesId": "rose",
      "name": "奶黄月季",
      "quality": "blue",
      "color": "#f3df9f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由青月季自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-042.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "rose-040",
            "rose-040"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "rose-043",
      "number": 43,
      "speciesId": "rose",
      "name": "黑绒月季",
      "quality": "purple",
      "color": "#4a3b50",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫霞月季自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/rose-043.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "rose-041",
            "rose-041"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "dahlia-044",
      "number": 44,
      "speciesId": "dahlia",
      "name": "黄小丽花",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-044.webp",
      "recipes": []
    },
    {
      "id": "dahlia-045",
      "number": 45,
      "speciesId": "dahlia",
      "name": "橙小丽花",
      "quality": "common",
      "color": "#ec9a4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-045.webp",
      "recipes": []
    },
    {
      "id": "dahlia-046",
      "number": 46,
      "speciesId": "dahlia",
      "name": "青小丽花",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-046.webp",
      "recipes": []
    },
    {
      "id": "dahlia-047",
      "number": 47,
      "speciesId": "dahlia",
      "name": "淡粉小丽花",
      "quality": "blue",
      "color": "#f0b7c5",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄小丽花 + 橙小丽花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-047.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "dahlia-044",
            "dahlia-045"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "dahlia-048",
      "number": 48,
      "speciesId": "dahlia",
      "name": "奶黄小丽花",
      "quality": "blue",
      "color": "#f3df9f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄小丽花 + 青小丽花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-048.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "dahlia-044",
            "dahlia-046"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "dahlia-049",
      "number": 49,
      "speciesId": "dahlia",
      "name": "嫣紫小丽花",
      "quality": "purple",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由淡粉小丽花自交获得。",
      "note": "配方表成品名一栏写作“鄢紫”，按花色列表更正为“嫣紫”。",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-049.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "dahlia-047",
            "dahlia-047"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "dahlia-050",
      "number": 50,
      "speciesId": "dahlia",
      "name": "奶桃小丽花",
      "quality": "purple",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由奶黄小丽花 + 淡粉小丽花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/dahlia-050.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "dahlia-048",
            "dahlia-047"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "stock-051",
      "number": 51,
      "speciesId": "stock",
      "name": "紫紫罗兰",
      "quality": "common",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-051.webp",
      "recipes": []
    },
    {
      "id": "stock-052",
      "number": 52,
      "speciesId": "stock",
      "name": "粉紫罗兰",
      "quality": "common",
      "color": "#efa9c1",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-052.webp",
      "recipes": []
    },
    {
      "id": "stock-053",
      "number": 53,
      "speciesId": "stock",
      "name": "青紫罗兰",
      "quality": "common",
      "color": "#8fc7a8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-053.webp",
      "recipes": []
    },
    {
      "id": "stock-054",
      "number": 54,
      "speciesId": "stock",
      "name": "嫣红紫罗兰",
      "quality": "blue",
      "color": "#d35a76",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫紫罗兰 + 粉紫罗兰杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-054.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "stock-051",
            "stock-052"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "stock-055",
      "number": 55,
      "speciesId": "stock",
      "name": "鹅黄紫罗兰",
      "quality": "blue",
      "color": "#eed27a",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由粉紫罗兰 + 青紫罗兰杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-055.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "stock-052",
            "stock-053"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "stock-056",
      "number": 56,
      "speciesId": "stock",
      "name": "嫣夜紫罗兰",
      "quality": "purple",
      "color": "#6f528f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫紫罗兰 + 嫣红紫罗兰杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-056.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "stock-051",
            "stock-054"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "stock-057",
      "number": 57,
      "speciesId": "stock",
      "name": "黑绒紫罗兰",
      "quality": "gold",
      "color": "#4a3b50",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由嫣夜紫罗兰自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-057.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "stock-056",
            "stock-056"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "stock-058",
      "number": 58,
      "speciesId": "stock",
      "name": "星什紫罗兰",
      "quality": "gold",
      "color": "#bea3dd",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由嫣夜紫罗兰 + 鹅黄紫罗兰杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/stock-058.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "stock-056",
            "stock-055"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "canna-059",
      "number": 59,
      "speciesId": "canna",
      "name": "橙美人蕉",
      "quality": "common",
      "color": "#ec9a4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-059.webp",
      "recipes": []
    },
    {
      "id": "canna-060",
      "number": 60,
      "speciesId": "canna",
      "name": "黄美人蕉",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-060.webp",
      "recipes": []
    },
    {
      "id": "canna-061",
      "number": 61,
      "speciesId": "canna",
      "name": "红美人蕉",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-061.webp",
      "recipes": []
    },
    {
      "id": "canna-062",
      "number": 62,
      "speciesId": "canna",
      "name": "炽金美人蕉",
      "quality": "blue",
      "color": "#e6b23f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄美人蕉自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-062.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "canna-060",
            "canna-060"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "canna-063",
      "number": 63,
      "speciesId": "canna",
      "name": "奶桃美人蕉",
      "quality": "blue",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由红美人蕉 + 橙美人蕉杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-063.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "canna-061",
            "canna-059"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "canna-064",
      "number": 64,
      "speciesId": "canna",
      "name": "玉金美人蕉",
      "quality": "purple",
      "color": "#d9c98d",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由炽金美人蕉自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-064.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "canna-062",
            "canna-062"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "canna-065",
      "number": 65,
      "speciesId": "canna",
      "name": "香槟美人蕉",
      "quality": "gold",
      "color": "#eedcb0",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由奶桃美人蕉 + 玉金美人蕉杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/canna-065.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "canna-063",
            "canna-064"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "portulaca-066",
      "number": 66,
      "speciesId": "portulaca",
      "name": "白大花马齿苋",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-066.webp",
      "recipes": []
    },
    {
      "id": "portulaca-067",
      "number": 67,
      "speciesId": "portulaca",
      "name": "紫大花马齿苋",
      "quality": "common",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-067.webp",
      "recipes": []
    },
    {
      "id": "portulaca-068",
      "number": 68,
      "speciesId": "portulaca",
      "name": "黄大花马齿苋",
      "quality": "common",
      "color": "#f0cb4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-068.webp",
      "recipes": []
    },
    {
      "id": "portulaca-069",
      "number": 69,
      "speciesId": "portulaca",
      "name": "嫣红大花马齿苋",
      "quality": "blue",
      "color": "#d35a76",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白大花马齿苋 + 紫大花马齿苋杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-069.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "portulaca-066",
            "portulaca-067"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "portulaca-070",
      "number": 70,
      "speciesId": "portulaca",
      "name": "炽橙大花马齿苋",
      "quality": "blue",
      "color": "#ef7d32",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄大花马齿苋 + 紫大花马齿苋杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-070.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "portulaca-068",
            "portulaca-067"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "portulaca-071",
      "number": 71,
      "speciesId": "portulaca",
      "name": "奶桃大花马齿苋",
      "quality": "purple",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白大花马齿苋 + 嫣红大花马齿苋杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-071.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "portulaca-066",
            "portulaca-069"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "portulaca-072",
      "number": 72,
      "speciesId": "portulaca",
      "name": "霞粉大花马齿苋",
      "quality": "gold",
      "color": "#eaa6a0",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由奶桃大花马齿苋自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-072.webp",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "portulaca-071",
            "portulaca-071"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "portulaca-073",
      "number": 73,
      "speciesId": "portulaca",
      "name": "炽霞大花马齿苋",
      "quality": "gold",
      "color": "#e2705f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由黄大花马齿苋 + 奶桃大花马齿苋杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/portulaca-073.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "portulaca-068",
            "portulaca-071"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "agapanthus-074",
      "number": 74,
      "speciesId": "agapanthus",
      "name": "蓝百子莲",
      "quality": "common",
      "color": "#8aa9d8",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-074.webp",
      "recipes": []
    },
    {
      "id": "agapanthus-075",
      "number": 75,
      "speciesId": "agapanthus",
      "name": "紫百子莲",
      "quality": "common",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-075.webp",
      "recipes": []
    },
    {
      "id": "agapanthus-076",
      "number": 76,
      "speciesId": "agapanthus",
      "name": "白百子莲",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-076.webp",
      "recipes": []
    },
    {
      "id": "agapanthus-077",
      "number": 77,
      "speciesId": "agapanthus",
      "name": "蓝白百子莲",
      "quality": "blue",
      "color": "#c3d6ea",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由蓝百子莲 + 白百子莲杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-077.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "agapanthus-074",
            "agapanthus-076"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "agapanthus-078",
      "number": 78,
      "speciesId": "agapanthus",
      "name": "奶桃百子莲",
      "quality": "blue",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫百子莲 + 白百子莲杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-078.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "agapanthus-075",
            "agapanthus-076"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "agapanthus-079",
      "number": 79,
      "speciesId": "agapanthus",
      "name": "摇蓝百子莲",
      "quality": "purple",
      "color": "#7fa6d8",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由蓝白百子莲 + 白百子莲杂交获得。",
      "note": "也见写作“摇篮百子莲”。",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-079.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "agapanthus-077",
            "agapanthus-076"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "agapanthus-080",
      "number": 80,
      "speciesId": "agapanthus",
      "name": "黑绒百子莲",
      "quality": "purple",
      "color": "#4a3b50",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫百子莲 + 奶桃百子莲杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/agapanthus-080.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "agapanthus-075",
            "agapanthus-078"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "adonis-081",
      "number": 81,
      "speciesId": "adonis",
      "name": "橙冰凌花",
      "quality": "common",
      "color": "#ec9a4f",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-081.webp",
      "recipes": []
    },
    {
      "id": "adonis-082",
      "number": 82,
      "speciesId": "adonis",
      "name": "红冰凌花",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-082.webp",
      "recipes": []
    },
    {
      "id": "adonis-083",
      "number": 83,
      "speciesId": "adonis",
      "name": "白冰凌花",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-083.webp",
      "recipes": []
    },
    {
      "id": "adonis-084",
      "number": 84,
      "speciesId": "adonis",
      "name": "奶黄冰凌花",
      "quality": "blue",
      "color": "#f3df9f",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由橙冰凌花 + 白冰凌花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-084.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "adonis-081",
            "adonis-083"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "adonis-085",
      "number": 85,
      "speciesId": "adonis",
      "name": "奶桃冰凌花",
      "quality": "blue",
      "color": "#f2b79b",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白冰凌花 + 红冰凌花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-085.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "adonis-083",
            "adonis-082"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "adonis-086",
      "number": 86,
      "speciesId": "adonis",
      "name": "浅蓝冰凌花",
      "quality": "purple",
      "color": "#b9d4ea",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白冰凌花 + 奶黄冰凌花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-086.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "adonis-083",
            "adonis-084"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "adonis-087",
      "number": 87,
      "speciesId": "adonis",
      "name": "寒霜冰凌花",
      "quality": "gold",
      "color": "#cfe0ea",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白冰凌花 + 浅蓝冰凌花杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "./assets/flowers/adonis-087.webp",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "adonis-083",
            "adonis-086"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "morning-glory-088",
      "number": 88,
      "speciesId": "morning-glory",
      "name": "白矮牵牛",
      "quality": "common",
      "color": "#f4f0e2",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": []
    },
    {
      "id": "morning-glory-089",
      "number": 89,
      "speciesId": "morning-glory",
      "name": "红矮牵牛",
      "quality": "common",
      "color": "#cf5b5b",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": []
    },
    {
      "id": "morning-glory-090",
      "number": 90,
      "speciesId": "morning-glory",
      "name": "紫矮牵牛",
      "quality": "common",
      "color": "#a58bd0",
      "accent": "#e7c56f",
      "initial": true,
      "acquisition": "初始花色，可直接获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": []
    },
    {
      "id": "morning-glory-091",
      "number": 91,
      "speciesId": "morning-glory",
      "name": "浅紫矮牵牛",
      "quality": "blue",
      "color": "#c2a5d8",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由紫矮牵牛自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "morning-glory-090",
            "morning-glory-090"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "morning-glory-092",
      "number": 92,
      "speciesId": "morning-glory",
      "name": "朝颜矮牵牛",
      "quality": "blue",
      "color": "#d58ab0",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由白矮牵牛 + 红矮牵牛杂交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": [
        {
          "type": "cross",
          "parents": [
            "morning-glory-088",
            "morning-glory-089"
          ],
          "note": ""
        }
      ]
    },
    {
      "id": "morning-glory-093",
      "number": 93,
      "speciesId": "morning-glory",
      "name": "浅蓝矮牵牛",
      "quality": "purple",
      "color": "#b9d4ea",
      "accent": "#e7c56f",
      "initial": false,
      "acquisition": "由浅紫矮牵牛自交获得。",
      "note": "",
      "source": "星布谷地花卉杂交配方表 13/32",
      "image": "",
      "recipes": [
        {
          "type": "self",
          "parents": [
            "morning-glory-091",
            "morning-glory-091"
          ],
          "note": ""
        }
      ]
    }
  ]
};
