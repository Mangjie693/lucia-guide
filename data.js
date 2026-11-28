window.LUCIA_DATA = {
  "site": {
    "title": "饥荒人物Mod：露西亚",
    "author": "芒杰",
    "workshopUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=3835258952",
    "videoUrl": "https://b23.tv/ySlNzqD",
    "releaseDate": "2026-11-07",
    "updates": [
      {
        "date": "2026-11-28",
        "title": "烹饪、太刀制作、卸载返还与誓焰火焰调整",
        "sections": [
          {
            "title": "一、烹饪失败概率",
            "items": [
              "未学习厨艺技能时为20%，厨艺精通Ⅰ为10%，厨艺精通Ⅱ及以上为0%。厨艺精通Ⅲ恢复正常料理正回复效率的效果保留。"
            ]
          },
          {
            "title": "二、恢复太刀制作配方",
            "items": [
              "材料为猪皮×2、绳子×2、齿轮×6，无需科技，仅露西亚可制作。",
              "可用于太刀丢失后的补做；太刀仍可用齿轮维修，不增加丢失判定或召回机制。"
            ]
          },
          {
            "title": "三、卸载返还珍贵材料",
            "items": [
              "誓焰卸载返还1个未充电的火花柜。",
              "鸦羽卸载返还1个开裂的珍珠。",
              "逆冕卸载返还1个未附身的暗影心房。",
              "囚影卸载返还1个守护者之角。",
              "机体退回前一级；其余改造材料不返还。"
            ]
          },
          {
            "title": "四、誓焰火焰保护掉落物",
            "items": [
              "保留目标身上的燃烧效果，掉落物不会因这次燃烧继续阴燃烧毁。肉类仍遵循原版烤熟规则。"
            ]
          }
        ]
      },
      {
        "date": "2026-11-27",
        "title": "七机体技能扩展与战斗优化",
        "sections": [
          {
            "title": "红莲：双刀",
            "items": [
              "手持太刀，按住右键预览、松开开启双刀，持续8秒，结束后冷却30秒。",
              "每刀34点基础普通伤害，两刀共68点；一轮攻击只消耗一次太刀耐久。"
            ]
          },
          {
            "title": "黎明：雷域",
            "items": [
              "非雷域状态下，每次成功触发闪电积累1点储能，上限10。储能满后右键开启雷域，领域跟随角色，半径2格地皮。",
              "雷域内召唤闪电概率75%，每次30点基础普通伤害，附带半径2.75世界单位的小范围伤害。每次成功触发闪电统一扣2点储能，命中多个目标不额外扣除。",
              "储能耗尽时关闭。领域不随时间衰减，普通受击不会提前中断。"
            ]
          },
          {
            "title": "鸦羽：极寒领域",
            "items": [
              "手持太刀且身上携带冰魔杖时，可右键敌人快捷释放；也可以直接手持冰魔杖攻击。",
              "以主目标为中心，半径2格地皮内施加99层冰冻，每次消耗冰魔杖5%总耐久。",
              "太刀攻击冰冻目标时，普通伤害翻倍，位面伤害仍为10，必然触发旋风；无其他修正时伤害为68×2＋10＝146。"
            ]
          },
          {
            "title": "深渊：快意波动",
            "items": [
              "基础普通伤害59.5。滚动统计最近5秒内太刀实际造成的普通与位面伤害，初始阈值700，多个目标合并计算。",
              "达到阈值后移速提高20%，攻速提升至原版的1.5倍，持续5秒；强化期间不重复累计、不刷新持续时间。",
              "每次触发后，下次阈值增加50；首次触发后每120秒降低50，最低700，后续触发不推迟回落周期。阈值和剩余回落时间随存档保存，切换机体不重置。"
            ]
          },
          {
            "title": "囚影：无妄架势",
            "items": [
              "基础普通伤害60。长按右键原地蓄力，期间额外减免50%普通伤害，并增加5点位面防御，普通受击不会打断。",
              "蓄力不足3秒松开时不攻击；蓄满后松开，沿鼠标方向释放长6格地皮、宽2世界单位的穿透大剑气，无冷却、无额外耐久消耗。",
              "无其他修正时大剑气造成60×1.5×2＋10＝190点伤害。释放动作期间继续保留架势减伤和霸体，计时显示在照明下方。"
            ]
          },
          {
            "title": "誓焰、逆冕与升格线普攻",
            "items": [
              "学习超算空间后，誓焰飞天斩、逆冕居合斩实际命中时，可触发尚未冷却的超算空间；不重置或绕过冷却。",
              "逆冕基础普通伤害调整为76.5；居合冲向鼠标落点，沿整条冲刺路径造成伤害。",
              "升格线三个机体普攻改为挥刀释放剑气，攻击距离与原版三尾猫鞭一致。"
            ]
          },
          {
            "title": "战斗与界面修复",
            "items": [
              "修复部分生物无法被太刀正常选中或攻击的问题，优化双刀攻击节奏。",
              "黎明预览以角色为中心；鸦羽预览跟随鼠标；方向箭头保持固定长度。优化右侧状态文字、架势计时与悬停说明的排版。"
            ]
          }
        ]
      },
      {
        "date": "2026-11-20",
        "title": "SAN 系统、新感染值图标与技能优化",
        "sections": [
          {
            "title": "一、SAN 系统新增设定",
            "groups": [
              {
                "title": "1. SAN 基础属性",
                "items": [
                  "SAN 上限修改为 150。"
                ]
              },
              {
                "title": "2. SAN 消耗机制",
                "items": [
                  "露西亚受到任意一个投影的实际效果时，开始持续消耗 SAN。",
                  "每秒消耗 0.2 SAN。",
                  "同时受到多个投影效果时，消耗不叠加。",
                  "仅处于投影范围内、但没有实际受到投影效果时，不消耗 SAN。"
                ]
              },
              {
                "title": "3. SAN 变化免疫机制",
                "items": [
                  "保留原版 Mod 的 SAN 免疫设定。",
                  "免疫常规 SAN 降低。",
                  "免疫常规 SAN 恢复。",
                  "食物提供的 SAN 增益和损失均无效。",
                  "环境、怪物光环等常规 SAN 变化均无效。"
                ]
              },
              {
                "title": "4. SAN 恢复机制",
                "items": [
                  "唯一恢复途径为休眠舱深度休眠，恢复速度为 2 SAN/s。",
                  "普通休眠不恢复 SAN。",
                  "休眠舱耐久改为按时间计算，最大耐久为 750 秒。"
                ]
              }
            ]
          },
          {
            "title": "二、新增感染值图标表现",
            "items": [
              "更新感染值图标表现。"
            ]
          },
          {
            "title": "三、优化誓焰、逆冕技能",
            "items": [
              "誓焰、逆冕释放技能且命中后，触发未冷却的超算空间。",
              "辉光刻印和冰魄只有在技能命中时才消耗，未命中任何目标时不消耗。"
            ]
          }
        ]
      }
    ]
  },
  "forms": [
    {
      "planar": 0,
      "key": "redlotus",
      "damage": 51,
      "name": "红莲",
      "build": "lucia",
      "id": 1
    },
    {
      "planar": 0,
      "key": "dawn",
      "damage": 68,
      "name": "黎明",
      "build": "lucia_dawn",
      "id": 2
    },
    {
      "planar": 10,
      "key": "plume",
      "damage": 68,
      "name": "鸦羽",
      "build": "lucia_plume",
      "id": 3
    },
    {
      "planar": 20,
      "key": "oathflame",
      "damage": 85,
      "name": "誓焰",
      "build": "lucia_oathflame",
      "id": 4
    },
    {
      "planar": 0,
      "key": "abyss",
      "attack_speed": 1.2,
      "damage": 59.5,
      "name": "深渊",
      "build": "lucia_abyss",
      "id": 5
    },
    {
      "planar": 10,
      "key": "shadow",
      "electric": 1.5,
      "damage": 60,
      "name": "囚影",
      "build": "lucia_shadow",
      "id": 6
    },
    {
      "planar": 20,
      "key": "crimsonweave",
      "damage": 76.5,
      "name": "逆冕",
      "build": "lucia_crimsonweave",
      "id": 7
    }
  ],
  "skills": [
    {
      "y": 165,
      "x": -195,
      "key": "strength1",
      "next": "strength2",
      "group": "mechanics",
      "name": "机械强度Ⅰ",
      "desc": "搬运重物时保留50%基础移速。"
    },
    {
      "y": 115,
      "x": -195,
      "key": "strength2",
      "next": "speed",
      "group": "mechanics",
      "name": "机械强度Ⅱ",
      "desc": "搬运重物时保留80%基础移速。"
    },
    {
      "y": 65,
      "x": -195,
      "key": "speed",
      "next": "thermal",
      "group": "mechanics",
      "name": "机械速度",
      "desc": "移动速度提高10%。"
    },
    {
      "y": 15,
      "x": -195,
      "key": "thermal",
      "group": "mechanics",
      "name": "机械耐性",
      "desc": "环境导致的体温升高和降低速度减缓30%。"
    },
    {
      "y": 165,
      "x": -110,
      "key": "cooking1",
      "next": "cooking2",
      "group": "cooking",
      "name": "厨艺精通Ⅰ",
      "desc": "锅中正常料理变成潮湿黏糊的概率从20%降至10%。"
    },
    {
      "y": 115,
      "x": -110,
      "key": "cooking2",
      "next": "cooking3",
      "group": "cooking",
      "name": "厨艺精通Ⅱ",
      "desc": "锅中正常料理不再因厨艺不精变成潮湿黏糊。"
    },
    {
      "y": 65,
      "x": -110,
      "key": "cooking3",
      "group": "cooking",
      "name": "厨艺精通Ⅲ",
      "desc": "自己烹饪的正常料理，正回复效率从75%恢复至100%。"
    },
    {
      "y": 165,
      "x": -55,
      "key": "hibernation",
      "group": "cooking",
      "name": "深度休眠",
      "desc": "解锁“休眠舱”配方，累计可休眠750秒。舱内不消耗饥饿，每秒回血0.5、净化感染0.5、恢复2点理智。"
    },
    {
      "y": 165,
      "x": 100,
      "key": "liv",
      "next": "lee",
      "group": "lunar",
      "name": "丽芙的投影",
      "desc": "解锁“丽芙的投影”配方。10格地皮内露西亚每秒回血0.5，同类投影不叠加。"
    },
    {
      "y": 115,
      "x": 100,
      "key": "lee",
      "next": "bond",
      "group": "lunar",
      "name": "里的投影",
      "desc": "解锁“里的投影”配方。6格地皮内每2秒对最近敌对目标造成50基础普通伤害，同类投影不叠加。"
    },
    {
      "y": 65,
      "x": 100,
      "key": "bond",
      "next": "support",
      "group": "lunar",
      "name": "灰鸦小队的羁绊",
      "desc": "同时处于指挥官、丽芙、里三种投影范围内，获得10位面伤害及10位面防御。"
    },
    {
      "y": 15,
      "x": 100,
      "key": "support",
      "group": "lunar",
      "name": "空中花园的支援",
      "desc": "解锁“空中花园的支援”配方。使用后在角色当前位置呼叫轨道打击支援，范围内造成高额位面伤害，命中露西亚时回复生命。"
    },
    {
      "y": 165,
      "x": 185,
      "key": "luna",
      "next": "lamia",
      "group": "shadow",
      "name": "露娜的投影",
      "desc": "解锁“露娜的投影”配方。10格地皮内露西亚的护甲防御度增加5个百分点，最高95%，同类投影不叠加。"
    },
    {
      "y": 115,
      "x": 185,
      "key": "lamia",
      "next": "recognition",
      "group": "shadow",
      "name": "拉弥亚的投影",
      "desc": "解锁“拉弥亚的投影”配方。10格地皮内露西亚移动速度提高10%，同类投影不叠加。"
    },
    {
      "y": 65,
      "x": 185,
      "key": "recognition",
      "next": "atheism",
      "group": "shadow",
      "name": "升格网络的认可",
      "desc": "同时处于指挥官、露娜、拉弥亚三种投影范围内，获得10位面伤害及10位面防御。"
    },
    {
      "y": 15,
      "x": 185,
      "key": "atheism",
      "group": "shadow",
      "name": "无神论",
      "desc": "飞天斩或居合命中前，目标生命低于当前生命上限15%时触发斩杀。"
    },
    {
      "y": 165,
      "x": 5,
      "key": "deadline",
      "next": "matrix",
      "group": "resonance",
      "name": "死线计时",
      "desc": "太刀耐久提升至400次。"
    },
    {
      "y": 115,
      "x": 5,
      "key": "matrix",
      "next": "support_unit",
      "group": "resonance",
      "name": "超算空间",
      "desc": "受击前0.5秒内走出攻击范围，或飞天斩、居合斩命中并造成伤害时触发。持续2秒，冷却20秒。"
    },
    {
      "y": 65,
      "x": 5,
      "key": "support_unit",
      "group": "resonance",
      "name": "辅助单元",
      "desc": "学会制作“辅助机”。拥有6格储物空间，跟随并拾取附近4格地皮内的材料；最多持有一个。"
    }
  ],
  "maxPoints": 15,
  "items": [
    {
      "key": "lucia_core_dawn",
      "name": "一级灰鸦核心",
      "ingredients": [
        {
          "key": "lightninggoathorn",
          "name": "伏特羊角",
          "amount": 2
        },
        {
          "key": "goldnugget",
          "name": "金块",
          "amount": 4
        }
      ],
      "tech": "炼金引擎",
      "skill": null,
      "owner": "lucia_form_1"
    },
    {
      "key": "lucia_anchor_advanced",
      "name": "高级意识锚点",
      "ingredients": [
        {
          "key": "purplegem",
          "name": "紫宝石",
          "amount": 1
        },
        {
          "key": "moonglass",
          "name": "月亮碎片",
          "amount": 2
        }
      ],
      "tech": "暗影操纵仪",
      "skill": null,
      "owner": "lucia"
    },
    {
      "key": "lucia_core_oathflame",
      "name": "三级灰鸦核心",
      "ingredients": [
        {
          "key": "security_pulse_cage_full",
          "name": "火花柜",
          "amount": 1
        },
        {
          "key": "dragon_scales",
          "name": "龙鳞",
          "amount": 2
        }
      ],
      "tech": "无额外科技要求",
      "skill": null,
      "owner": "lucia_form_3"
    },
    {
      "key": "lucia_core_shadow",
      "name": "二级升格核心",
      "ingredients": [
        {
          "key": "minotaurhorn",
          "name": "守护者之角",
          "amount": 1
        },
        {
          "key": "transistor",
          "name": "电子元件",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": null,
      "owner": "lucia_form_5"
    },
    {
      "key": "lucia_lamia_item",
      "name": "拉弥亚的投影",
      "ingredients": [
        {
          "key": "oceanfishinglure_hermit_heavy",
          "name": "重量级鱼饵",
          "amount": 2
        },
        {
          "key": "walrus_tusk",
          "name": "海象牙",
          "amount": 2
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_lamia",
      "owner": "lucia"
    },
    {
      "key": "lucia_luna_item",
      "name": "露娜的投影",
      "ingredients": [
        {
          "key": "dreadstone",
          "name": "绝望石",
          "amount": 4
        },
        {
          "key": "horrorfuel",
          "name": "纯粹恐惧",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_luna",
      "owner": "lucia"
    },
    {
      "key": "lucia_anchor",
      "name": "意识锚点",
      "ingredients": [
        {
          "key": "goldnugget",
          "name": "金块",
          "amount": 1
        },
        {
          "key": "petals",
          "name": "花瓣",
          "amount": 2
        }
      ],
      "tech": "科学机器",
      "skill": null,
      "owner": "lucia"
    },
    {
      "key": "lucia_uninstaller",
      "name": "卸载器",
      "ingredients": [
        {
          "key": "boneshard",
          "name": "骨头碎片",
          "amount": 4
        },
        {
          "key": "rope",
          "name": "绳索",
          "amount": 2
        }
      ],
      "tech": "炼金引擎",
      "skill": null,
      "owner": "lucia"
    },
    {
      "key": "lucia_core_plume",
      "name": "二级灰鸦核心",
      "ingredients": [
        {
          "key": "hermit_cracked_pearl",
          "name": "开裂的珍珠",
          "amount": 1
        },
        {
          "key": "goose_feather",
          "name": "鹅羽",
          "amount": 9
        }
      ],
      "tech": "无额外科技要求",
      "skill": null,
      "owner": "lucia_form_2"
    },
    {
      "key": "lucia_liv_item",
      "name": "丽芙的投影",
      "ingredients": [
        {
          "key": "moonrocknugget",
          "name": "月岩",
          "amount": 4
        },
        {
          "key": "orangegem",
          "name": "橙宝石",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_liv",
      "owner": "lucia"
    },
    {
      "key": "lucia_core_crimsonweave",
      "name": "三级升格核心",
      "ingredients": [
        {
          "key": "shadowheart_infused",
          "name": "附身暗影心房",
          "amount": 1
        },
        {
          "key": "bluegem",
          "name": "蓝宝石",
          "amount": 9
        }
      ],
      "tech": "无额外科技要求",
      "skill": null,
      "owner": "lucia_form_6"
    },
    {
      "key": "lucia_katana",
      "name": "太刀",
      "ingredients": [
        {
          "key": "pigskin",
          "name": "猪皮",
          "amount": 2
        },
        {
          "key": "rope",
          "name": "绳索",
          "amount": 2
        },
        {
          "key": "gears",
          "name": "齿轮",
          "amount": 6
        }
      ],
      "tech": "无额外科技要求",
      "skill": null,
      "owner": "lucia"
    },
    {
      "key": "lucia_lee_item",
      "name": "里的投影",
      "ingredients": [
        {
          "key": "blowdart_pipe",
          "name": "吹箭",
          "amount": 4
        },
        {
          "key": "orangegem",
          "name": "橙宝石",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_lee",
      "owner": "lucia"
    },
    {
      "key": "lucia_support",
      "name": "空中花园的支援",
      "ingredients": [
        {
          "key": "miniflare",
          "name": "信号弹",
          "amount": 4
        },
        {
          "key": "purebrilliance",
          "name": "纯粹辉煌",
          "amount": 8
        },
        {
          "key": "lunarplant_husk",
          "name": "亮茄外壳",
          "amount": 8
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_support",
      "owner": "lucia"
    },
    {
      "key": "lucia_projection_item",
      "name": "指挥官的投影",
      "ingredients": [
        {
          "key": "glommerwings",
          "name": "格鲁姆翅膀",
          "amount": 1
        },
        {
          "key": "health",
          "name": "生命",
          "amount": 40
        },
        {
          "key": "eyemaskhat",
          "name": "眼面具",
          "amount": 1
        }
      ],
      "tech": "完整古代科技",
      "skill": null,
      "owner": "lucia_projection_unbuilt"
    },
    {
      "key": "lucia_core_abyss",
      "name": "一级升格核心",
      "ingredients": [
        {
          "key": "nightmare_timepiece",
          "name": "铥矿徽章",
          "amount": 1
        },
        {
          "key": "turf_road",
          "name": "卵石路",
          "amount": 4
        }
      ],
      "tech": "炼金引擎",
      "skill": null,
      "owner": "lucia_form_1"
    },
    {
      "key": "lucia_drone",
      "name": "辅助机",
      "ingredients": [
        {
          "key": "wagpunk_bits",
          "name": "废料",
          "amount": 4
        },
        {
          "key": "trinket_6",
          "name": "烂电线",
          "amount": 4
        },
        {
          "key": "boards",
          "name": "木板",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_support_unit",
      "owner": "lucia"
    },
    {
      "key": "lucia_hibernation_pod",
      "name": "休眠仓",
      "ingredients": [
        {
          "key": "boards",
          "name": "木板",
          "amount": 4
        },
        {
          "key": "thulecite",
          "name": "铥矿",
          "amount": 4
        }
      ],
      "tech": "无额外科技要求",
      "skill": "lucia_hibernation",
      "owner": "lucia"
    }
  ],
  "constants": {
    "STANCE_CHARGE": 3,
    "THUNDER_DAMAGE": 30,
    "LUNGE_DAMAGE": 105,
    "REST_HUNGER_MULT": 0.25,
    "SWORD_WAVE_LENGTH": 24,
    "LEAP_RADIUS": 3,
    "SANITY": 150,
    "HUNGER": 100,
    "POD_DURABILITY_SECONDS": 750,
    "SURGE_SPEED": 1.2,
    "REST_CLEANSE_PER_SECOND": 0.25,
    "POD_SANITY_RECOVERY": 2,
    "SURGE_DURATION": 5,
    "LIGHT_FUEL_SECONDS": 480,
    "SWORD_WAVE_WIDTH": 2,
    "ICE_BONUS_PER_STACK": 0.01,
    "STANCE_PLANAR_DEFENSE": 5,
    "LUNGE_COLDNESS": 99,
    "ICE_MAX": 20,
    "GEAR_REPAIR_FRACTION": 0.34,
    "SURGE_ATTACK_SPEED": 1.5,
    "SURGE_THRESHOLD_DECAY": 120,
    "TORNADO_INTERVAL": 0.16666666666666666,
    "SURGE_THRESHOLD_STEP": 50,
    "PROJECTION_SANITY_COST": 0.2,
    "SURGE_THRESHOLD": 700,
    "THUNDER_CAPACITY": 10,
    "TORNADO_HIT_DAMAGE": 7,
    "KATANA_USES": 200,
    "DUAL_COOLDOWN": 30,
    "FROST_STAFF_COST": 0.05,
    "FROST_COLDNESS": 99,
    "KATANA_DAMAGE": 34,
    "PROJECTION_RADIUS_TILES": 10,
    "MARK_HITS": 10,
    "INFECTION_PER_MAX_HEALTH": 40,
    "LEAP_DAMAGE": 525,
    "LIGHT_REFUEL_SECONDS": 90,
    "CHARACTER_ART_SCALE": 1.2,
    "THUNDER_COST": 2,
    "SURGE_WINDOW": 5,
    "TORNADO_HITS": 6,
    "DUAL_DAMAGE": 34,
    "HUNGER_MULT": 0.5,
    "HEALTH": 150,
    "LUNGE_DISTANCE": 6.5,
    "PROJECTION_CLEANSE_PER_SECOND": 0.5,
    "THUNDER_RADIUS": 8,
    "SWORD_WAVE_SPEED": 40,
    "SKILL_COOLDOWN": 4,
    "LIGHT_RADIUS": 2,
    "INFECTION_MAX": 100,
    "FROST_RADIUS": 8,
    "TORNADO_RADIUS": 2,
    "LEAP_MARK_PLANAR": 525,
    "DUAL_DURATION": 8,
    "THUNDER_SPLASH_RADIUS": 2.75,
    "THUNDER_CHANCE": 0.75,
    "TORNADO_CHANCE": 0.5
  },
  "infectionCurve": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0.9975,
    0.995,
    0.9925,
    0.99,
    0.9875,
    0.985,
    0.9825,
    0.98,
    0.9775,
    0.975,
    0.9725,
    0.97,
    0.9675,
    0.965,
    0.9625,
    0.96,
    0.9575,
    0.955,
    0.9525,
    0.95,
    0.9475,
    0.945,
    0.9425,
    0.94,
    0.9375,
    0.935,
    0.9325,
    0.9299999999999999,
    0.9275,
    0.925,
    0.9225,
    0.92,
    0.9175,
    0.915,
    0.9125,
    0.91,
    0.9075,
    0.905,
    0.9025,
    0.9,
    0.895,
    0.89,
    0.885,
    0.88,
    0.875,
    0.87,
    0.865,
    0.86,
    0.855,
    0.85,
    0.845,
    0.84,
    0.835,
    0.8300000000000001,
    0.8250000000000001,
    0.8200000000000001,
    0.8150000000000001,
    0.81,
    0.805,
    0.8,
    0.795,
    0.79,
    0.785,
    0.78,
    0.775,
    0.77,
    0.765,
    0.76,
    0.755,
    0.75,
    0.745,
    0.74,
    0.735,
    0.73,
    0.7250000000000001,
    0.72,
    0.7150000000000001,
    0.71,
    0.7050000000000001,
    0.7
  ]
};
