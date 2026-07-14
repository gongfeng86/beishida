/**
 * 小学数学题库 - 人教版 1-6年级
 * 题目结构：
 *   id: 唯一标识 (e{年级}-{序号})
 *   grade: 年级 (1-6)
 *   semester: 学期 (上/下)
 *   chapter: 章名称
 *   difficulty: 难度 (1=基础 2=拔高 3=真题)
 *   type: 题型 (choice=选择, fill=填空, calc=计算, app=应用)
 *   question: 题目内容
 *   options: 选项数组（仅选择题）
 *   answer: 参考答案
 *   explanation: 解析
 */

const ELEMENTARY_DATA = (function() {

// 辅助：生成重复字符串
function repeat(s, n) { let r=''; for(let i=0;i<n;i++) r+=s; return r; }

// ============================================================
// 一年级题库（人教版）
// ============================================================
const g1 = [
  // --- 1上 准备课与位置 ---
  {id:'e1-001',grade:1,semester:'上',chapter:'准备课',difficulty:1,type:'choice',q:'比5大、比7小的数是几？',opts:['4','6','8','9'],a:'6'},
  {id:'e1-002',grade:1,semester:'上',chapter:'准备课',difficulty:1,type:'choice',q:'10前面的一个数是几？',opts:['8','9','11','12'],a:'9'},
  {id:'e1-003',grade:1,semester:'上',chapter:'位置',difficulty:1,type:'fill',q:'在（）填">"或"<"：7（）5',a:'>'},
  {id:'e1-004',grade:1,semester:'上',chapter:'位置',difficulty:1,type:'fill',q:'在（）填">"或"<"：3（）8',a:'<'},
  // --- 1上 1-5的认识和加减法 ---
  {id:'e1-005',grade:1,semester:'上',chapter:'1-5的认识和加减法',difficulty:1,type:'choice',q:'3 + 2 = ?',opts:['4','5','6','7'],a:'5'},
  {id:'e1-006',grade:1,semester:'上',chapter:'1-5的认识和加减法',difficulty:1,type:'choice',q:'5 - 1 = ?',opts:['2','3','4','5'],a:'4'},
  {id:'e1-007',grade:1,semester:'上',chapter:'1-5的认识和加减法',difficulty:1,type:'fill',q:'4 + __ = 5',a:'1'},
  {id:'e1-008',grade:1,semester:'上',chapter:'1-5的认识和加减法',difficulty:1,type:'calc',q:'2 + 3 =',a:'5'},
  // --- 1上 6-10的认识和加减法 ---
  {id:'e1-009',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'choice',q:'5 + 4 = ?',opts:['8','9','10','11'],a:'9'},
  {id:'e1-010',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'choice',q:'7 + 1 = ?',opts:['6','7','8','9'],a:'8'},
  {id:'e1-011',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'choice',q:'8 - 3 = ?',opts:['4','5','6','7'],a:'5'},
  {id:'e1-012',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'choice',q:'9 - 4 = ?',opts:['4','5','6','7'],a:'5'},
  {id:'e1-013',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'fill',q:'10 - 5 = __',a:'5'},
  {id:'e1-014',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:1,type:'calc',q:'4 + 4 =',a:'8'},
  {id:'e1-015',grade:1,semester:'上',chapter:'6-10的认识和加减法',difficulty:2,type:'calc',q:'6 - 3 + 4 =',a:'7'},
  // --- 1上 11-20各数的认识 ---
  {id:'e1-016',grade:1,semester:'上',chapter:'11-20各数的认识',difficulty:1,type:'choice',q:'15里面有几个十和几个一？',opts:['1个十5个一','5个十1个一','1个十15个一','15个十'],a:'1个十5个一'},
  {id:'e1-017',grade:1,semester:'上',chapter:'11-20各数的认识',difficulty:1,type:'fill',q:'20里面有__个十',a:'2'},
  {id:'e1-018',grade:1,semester:'上',chapter:'11-20各数的认识',difficulty:2,type:'calc',q:'12 + 5 =',a:'17'},
  // --- 1上 20以内的进位加法 ---
  {id:'e1-019',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:1,type:'choice',q:'9 + 5 = ?',opts:['13','14','15','16'],a:'14'},
  {id:'e1-020',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:1,type:'choice',q:'8 + 5 = ?',opts:['12','13','14','15'],a:'13'},
  {id:'e1-021',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:2,type:'calc',q:'9 + 7 =',a:'16'},
  {id:'e1-022',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:2,type:'fill',q:'8 + 6 = __',a:'14'},
  // --- 1下 20以内的退位减法 ---
  {id:'e1-023',grade:1,semester:'下',chapter:'20以内的退位减法',difficulty:1,type:'choice',q:'16 - 9 = ?',opts:['5','6','7','8'],a:'7'},
  {id:'e1-024',grade:1,semester:'下',chapter:'20以内的退位减法',difficulty:1,type:'fill',q:'15 - 8 = __',a:'7'},
  {id:'e1-025',grade:1,semester:'下',chapter:'20以内的退位减法',difficulty:2,type:'calc',q:'13 - 7 =',a:'6'},
  // --- 1下 认识图形 ---
  {id:'e1-026',grade:1,semester:'下',chapter:'认识图形',difficulty:1,type:'choice',q:'下面哪个图形是长方体？',opts:['牛奶盒','足球','骰子','罐头'],a:'牛奶盒'},
  {id:'e1-027',grade:1,semester:'下',chapter:'认识图形',difficulty:1,type:'choice',q:'正方体有几个面？',opts:['4','5','6','8'],a:'6'},
  // --- 1下 100以内的加减法 ---
  {id:'e1-028',grade:1,semester:'下',chapter:'100以内数的认识',difficulty:1,type:'fill',q:'69前面的一个数是__，后面的一个数是__',a:'68,70'},
  {id:'e1-029',grade:1,semester:'下',chapter:'100以内数的认识',difficulty:1,type:'choice',q:'100是几位数？',opts:['一位数','两位数','三位数','四位数'],a:'三位数'},
  {id:'e1-030',grade:1,semester:'下',chapter:'100以内的加减法',difficulty:2,type:'calc',q:'45 + 30 =',a:'75'},
  {id:'e1-031',grade:1,semester:'下',chapter:'100以内的加减法',difficulty:2,type:'calc',q:'67 - 20 =',a:'47'},
  {id:'e1-032',grade:1,semester:'下',chapter:'100以内的加减法',difficulty:2,type:'app',q:'小红有25颗糖，吃了8颗，还剩几颗？',a:'25-8=17颗'},
  {id:'e1-033',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:2,type:'app',q:'小明有9个气球，又买了7个，一共多少个？',a:'9+7=16个'},
  {id:'e1-034',grade:1,semester:'下',chapter:'认识人民币',difficulty:1,type:'choice',q:'1元等于多少角？',opts:['5角','10角','20角','100角'],a:'10角'},
  {id:'e1-035',grade:1,semester:'下',chapter:'认识人民币',difficulty:1,type:'fill',q:'1元 = __ 分',a:'100'},
  {id:'e1-036',grade:1,semester:'上',chapter:'20以内的进位加法',difficulty:3,type:'calc',q:'已知△+△=18，求△+7=？',a:'16'},
  {id:'e1-037',grade:1,semester:'下',chapter:'分类与整理',difficulty:1,type:'choice',q:'把苹果、香蕉、橘子按什么分类？',opts:['颜色','种类','大小','形状'],a:'种类'},
  {id:'e1-038',grade:1,semester:'下',chapter:'找规律',difficulty:2,type:'fill',q:'按规律填数：2、4、6、__、10、12',a:'8'},
  {id:'e1-039',grade:1,semester:'下',chapter:'找规律',difficulty:2,type:'choice',q:'按规律：△○△○△__ 下一个是什么？',opts:['△','○','□','☆'],a:'○'},
  {id:'e1-040',grade:1,semester:'上',chapter:'总复习',difficulty:2,type:'calc',q:'3 + 5 + 7 =',a:'15'},
];

// ============================================================
// 二年级题库（人教版）
// ============================================================
const g2 = [
  {id:'e2-001',grade:2,semester:'上',chapter:'长度单位',difficulty:1,type:'choice',q:'1米 = __ 厘米',opts:['10','50','100','1000'],a:'100'},
  {id:'e2-002',grade:2,semester:'上',chapter:'长度单位',difficulty:1,type:'choice',q:'铅笔长约18什么？',opts:['米','分米','厘米','毫米'],a:'厘米'},
  {id:'e2-003',grade:2,semester:'上',chapter:'长度单位',difficulty:2,type:'fill',q:'300厘米 = __ 米',a:'3'},
  {id:'e2-004',grade:2,semester:'上',chapter:'100以内的加减法',difficulty:2,type:'calc',q:'46 + 27 =',a:'73'},
  {id:'e2-005',grade:2,semester:'上',chapter:'100以内的加减法',difficulty:2,type:'calc',q:'52 - 28 =',a:'24'},
  {id:'e2-006',grade:2,semester:'上',chapter:'100以内的加减法',difficulty:2,type:'app',q:'学校有63本故事书，借出35本，还剩多少本？',a:'63-35=28本'},
  {id:'e2-007',grade:2,semester:'上',chapter:'表内乘法',difficulty:1,type:'choice',q:'3 × 4 = ?',opts:['10','12','14','15'],a:'12'},
  {id:'e2-008',grade:2,semester:'上',chapter:'表内乘法',difficulty:1,type:'choice',q:'5 × 3 = ?',opts:['8','12','15','18'],a:'15'},
  {id:'e2-009',grade:2,semester:'上',chapter:'表内乘法',difficulty:1,type:'fill',q:'2 × 8 = __',a:'16'},
  {id:'e2-010',grade:2,semester:'上',chapter:'表内乘法',difficulty:1,type:'calc',q:'6 × 4 =',a:'24'},
  {id:'e2-011',grade:2,semester:'上',chapter:'表内乘法',difficulty:2,type:'calc',q:'7 × 8 =',a:'56'},
  {id:'e2-012',grade:2,semester:'上',chapter:'表内乘法',difficulty:2,type:'fill',q:'9 × 6 = __',a:'54'},
  {id:'e2-013',grade:2,semester:'上',chapter:'表内乘法',difficulty:2,type:'app',q:'每行摆5个苹果，摆了4行，共有多少个？',a:'5×4=20个'},
  {id:'e2-014',grade:2,semester:'下',chapter:'表内除法',difficulty:1,type:'choice',q:'12 ÷ 3 = ?',opts:['3','4','5','6'],a:'4'},
  {id:'e2-015',grade:2,semester:'下',chapter:'表内除法',difficulty:1,type:'choice',q:'20 ÷ 4 = ?',opts:['4','5','6','7'],a:'5'},
  {id:'e2-016',grade:2,semester:'下',chapter:'表内除法',difficulty:1,type:'fill',q:'16 ÷ 4 = __',a:'4'},
  {id:'e2-017',grade:2,semester:'下',chapter:'表内除法',difficulty:2,type:'app',q:'18个苹果平均分给6个小朋友，每人几个？',a:'18÷6=3个'},
  {id:'e2-018',grade:2,semester:'下',chapter:'混合运算',difficulty:2,type:'calc',q:'15 + 8 - 3 =',a:'20'},
  {id:'e2-019',grade:2,semester:'下',chapter:'混合运算',difficulty:2,type:'calc',q:'4 × 5 + 3 =',a:'23'},
  {id:'e2-020',grade:2,semester:'下',chapter:'有余数的除法',difficulty:2,type:'fill',q:'13 ÷ 4 = __ 余 __',a:'3,1'},
  {id:'e2-021',grade:2,semester:'下',chapter:'万以内数的认识',difficulty:1,type:'choice',q:'1000有__个百',opts:['1','10','100','1000'],a:'10'},
  {id:'e2-022',grade:2,semester:'下',chapter:'万以内数的认识',difficulty:1,type:'fill',q:'5600读作__',a:'五千六百'},
  {id:'e2-023',grade:2,semester:'下',chapter:'克和千克',difficulty:1,type:'choice',q:'1千克 = __ 克',opts:['10','100','500','1000'],a:'1000'},
  {id:'e2-024',grade:2,semester:'上',chapter:'角的初步认识',difficulty:1,type:'choice',q:'三角板上有几个直角？',opts:['1','2','3','0'],a:'1'},
  {id:'e2-025',grade:2,semester:'上',chapter:'观察物体',difficulty:1,type:'choice',q:'从上面看一个圆柱，看到的是什么形状？',opts:['长方形','正方形','圆','三角形'],a:'圆'},
  {id:'e2-026',grade:2,semester:'上',chapter:'表内乘法',difficulty:3,type:'app',q:'一根绳子对折2次后长4米，绳子原来多长？',a:'4×4=16米'},
  {id:'e2-027',grade:2,semester:'下',chapter:'数学广角-推理',difficulty:3,type:'choice',q:'小红、小丽、小刚三个人，小红比小丽大，小刚比小红大，谁最大？',opts:['小红','小丽','小刚','一样大'],a:'小刚'},
  {id:'e2-028',grade:2,semester:'下',chapter:'总复习',difficulty:2,type:'calc',q:'56 ÷ 7 + 12 =',a:'20'},
];

// ============================================================
// 三年级题库（人教版）
// ============================================================
const g3 = [
  {id:'e3-001',grade:3,semester:'上',chapter:'时分秒',difficulty:1,type:'choice',q:'1小时 = __ 分钟',opts:['30','45','60','100'],a:'60'},
  {id:'e3-002',grade:3,semester:'上',chapter:'时分秒',difficulty:1,type:'fill',q:'半小时 = __ 分钟',a:'30'},
  {id:'e3-003',grade:3,semester:'上',chapter:'测量',difficulty:1,type:'choice',q:'1千米 = __ 米',opts:['100','500','1000','10000'],a:'1000'},
  {id:'e3-004',grade:3,semester:'上',chapter:'测量',difficulty:1,type:'choice',q:'1吨 = __ 千克',opts:['10','100','500','1000'],a:'1000'},
  {id:'e3-005',grade:3,semester:'上',chapter:'测量',difficulty:2,type:'fill',q:'5000千克 = __ 吨',a:'5'},
  {id:'e3-006',grade:3,semester:'上',chapter:'万以内的加减法',difficulty:2,type:'calc',q:'345 + 267 =',a:'612'},
  {id:'e3-007',grade:3,semester:'上',chapter:'万以内的加减法',difficulty:2,type:'calc',q:'800 - 456 =',a:'344'},
  {id:'e3-008',grade:3,semester:'上',chapter:'倍的认识',difficulty:1,type:'choice',q:'8是4的几倍？',opts:['2','3','4','5'],a:'2'},
  {id:'e3-009',grade:3,semester:'上',chapter:'倍的认识',difficulty:2,type:'app',q:'小红有5元，小明的钱是小红的3倍，小明有多少元？',a:'5×3=15元'},
  {id:'e3-010',grade:3,semester:'上',chapter:'多位数乘一位数',difficulty:2,type:'calc',q:'25 × 4 =',a:'100'},
  {id:'e3-011',grade:3,semester:'上',chapter:'多位数乘一位数',difficulty:2,type:'calc',q:'123 × 3 =',a:'369'},
  {id:'e3-012',grade:3,semester:'上',chapter:'长方形和正方形',difficulty:1,type:'choice',q:'正方形边长5厘米，周长是__厘米',opts:['10','15','20','25'],a:'20'},
  {id:'e3-013',grade:3,semester:'上',chapter:'长方形和正方形',difficulty:1,type:'choice',q:'长6cm宽4cm的长方形，周长是__cm',opts:['10','20','24','30'],a:'20'},
  {id:'e3-014',grade:3,semester:'上',chapter:'长方形和正方形',difficulty:2,type:'app',q:'一块正方形花坛边长8米，周围围篱笆需要多长？',a:'8×4=32米'},
  {id:'e3-015',grade:3,semester:'下',chapter:'位置与方向',difficulty:1,type:'choice',q:'太阳从什么方向升起？',opts:['东','南','西','北'],a:'东'},
  {id:'e3-016',grade:3,semester:'下',chapter:'除数是一位数的除法',difficulty:2,type:'calc',q:'96 ÷ 3 =',a:'32'},
  {id:'e3-017',grade:3,semester:'下',chapter:'两位数乘两位数',difficulty:2,type:'calc',q:'15 × 12 =',a:'180'},
  {id:'e3-018',grade:3,semester:'下',chapter:'面积',difficulty:1,type:'choice',q:'边长为1米的正方形，面积是多少？',opts:['1平方米','1米','4平方米','4米'],a:'1平方米'},
  {id:'e3-019',grade:3,semester:'下',chapter:'面积',difficulty:2,type:'app',q:'教室长8米、宽6米，面积是多少平方米？',a:'8×6=48平方米'},
  {id:'e3-020',grade:3,semester:'下',chapter:'年、月、日',difficulty:1,type:'choice',q:'一年有几个月？',opts:['10','11','12','13'],a:'12'},
  {id:'e3-021',grade:3,semester:'下',chapter:'年、月、日',difficulty:1,type:'fill',q:'平年2月有__天',a:'28'},
  {id:'e3-022',grade:3,semester:'下',chapter:'小数的初步认识',difficulty:1,type:'choice',q:'0.5 等于几分之几？',opts:['1/2','1/5','5/10','5/100'],a:'5/10'},
  {id:'e3-023',grade:3,semester:'下',chapter:'小数的初步认识',difficulty:2,type:'calc',q:'0.5 + 1.2 =',a:'1.7'},
  {id:'e3-024',grade:3,semester:'上',chapter:'分数的初步认识',difficulty:1,type:'choice',q:'1/4 读作什么？',opts:['四分之一','一分之四','四分之四','四分之十'],a:'四分之一'},
  {id:'e3-025',grade:3,semester:'上',chapter:'分数的初步认识',difficulty:2,type:'calc',q:'1/4 + 2/4 =',a:'3/4'},
  {id:'e3-026',grade:3,semester:'上',chapter:'集合',difficulty:3,type:'app',q:'全班有40人，喜欢唱歌的22人，喜欢跳舞的18人，既喜欢唱歌又喜欢跳舞的5人，只喜欢一种的有几人？',a:'(22-5)+(18-5)=30人'},
  {id:'e3-027',grade:3,semester:'下',chapter:'总复习',difficulty:2,type:'calc',q:'12 × 15 + 30 =',a:'210'},
];

// ============================================================
// 四年级题库（人教版）
// ============================================================
const g4 = [
  {id:'e4-001',grade:4,semester:'上',chapter:'大数的认识',difficulty:1,type:'choice',q:'一亿是多少个一万？',opts:['100','1000','10000','100000'],a:'10000'},
  {id:'e4-002',grade:4,semester:'上',chapter:'大数的认识',difficulty:1,type:'fill',q:'50000000 = __ 万',a:'5000'},
  {id:'e4-003',grade:4,semester:'上',chapter:'大数的认识',difficulty:2,type:'fill',q:'300000000 = __ 亿',a:'3'},
  {id:'e4-004',grade:4,semester:'上',chapter:'大数的认识',difficulty:2,type:'choice',q:'用四舍五入法将34567精确到万位约是？',opts:['3万','4万','35万','5万'],a:'3万'},
  {id:'e4-005',grade:4,semester:'上',chapter:'公顷和平方千米',difficulty:1,type:'choice',q:'1公顷 = __ 平方米',opts:['100','1000','10000','100000'],a:'10000'},
  {id:'e4-006',grade:4,semester:'上',chapter:'公顷和平方千米',difficulty:1,type:'choice',q:'1平方千米 = __ 公顷',opts:['10','50','100','1000'],a:'100'},
  {id:'e4-007',grade:4,semester:'上',chapter:'角的度量',difficulty:1,type:'choice',q:'直角是多少度？',opts:['45','60','90','180'],a:'90'},
  {id:'e4-008',grade:4,semester:'上',chapter:'角的度量',difficulty:1,type:'choice',q:'平角是多少度？',opts:['45','90','180','360'],a:'180'},
  {id:'e4-009',grade:4,semester:'上',chapter:'角的度量',difficulty:2,type:'fill',q:'一个周角 = __ 个直角',a:'4'},
  {id:'e4-010',grade:4,semester:'上',chapter:'三位数乘两位数',difficulty:2,type:'calc',q:'234 × 56 =',a:'13104'},
  {id:'e4-011',grade:4,semester:'上',chapter:'三位数乘两位数',difficulty:2,type:'calc',q:'125 × 32 =',a:'4000'},
  {id:'e4-012',grade:4,semester:'上',chapter:'平行四边形和梯形',difficulty:1,type:'choice',q:'两组对边分别平行的四边形叫？',opts:['梯形','平行四边形','长方形','正方形'],a:'平行四边形'},
  {id:'e4-013',grade:4,semester:'上',chapter:'除数是两位数的除法',difficulty:2,type:'calc',q:'768 ÷ 32 =',a:'24'},
  {id:'e4-014',grade:4,semester:'上',chapter:'除数是两位数的除法',difficulty:2,type:'calc',q:'576 ÷ 24 =',a:'24'},
  {id:'e4-015',grade:4,semester:'上',chapter:'条形统计图',difficulty:1,type:'choice',q:'条形统计图用什么表示数据多少？',opts:['条形的长短','颜色','形状','面积'],a:'条形的长短'},
  {id:'e4-016',grade:4,semester:'上',chapter:'优化',difficulty:3,type:'app',q:'煮饭要20分钟，洗菜5分钟，切菜8分钟，炒菜10分钟，怎样安排最省时？需要多少分钟？',a:'煮饭同时洗菜切菜炒菜，共20分钟'},
  {id:'e4-017',grade:4,semester:'下',chapter:'四则运算',difficulty:2,type:'calc',q:'(34 + 26) × 3 =',a:'180'},
  {id:'e4-018',grade:4,semester:'下',chapter:'四则运算',difficulty:2,type:'calc',q:'144 ÷ (12 - 4) =',a:'18'},
  {id:'e4-019',grade:4,semester:'下',chapter:'运算定律',difficulty:2,type:'calc',q:'25 × 37 × 4 =',a:'3700'},
  {id:'e4-020',grade:4,semester:'下',chapter:'运算定律',difficulty:1,type:'choice',q:'25×(40+4)=25×40+25×4用的是什么定律？',opts:['交换律','结合律','分配律','结合交换律'],a:'分配律'},
  {id:'e4-021',grade:4,semester:'下',chapter:'小数的意义',difficulty:1,type:'choice',q:'0.1等于几分之一？',opts:['1/10','1/100','1/5','1/2'],a:'1/10'},
  {id:'e4-022',grade:4,semester:'下',chapter:'小数的加减',difficulty:2,type:'calc',q:'3.5 + 2.7 =',a:'6.2'},
  {id:'e4-023',grade:4,semester:'下',chapter:'三角形',difficulty:1,type:'choice',q:'三角形内角和等于多少度？',opts:['90','180','270','360'],a:'180'},
  {id:'e4-024',grade:4,semester:'下',chapter:'三角形',difficulty:1,type:'choice',q:'等边三角形的三个角都是几度？',opts:['45','60','90','120'],a:'60'},
  {id:'e4-025',grade:4,semester:'下',chapter:'图形运动',difficulty:2,type:'fill',q:'正方形有__条对称轴',a:'4'},
  {id:'e4-026',grade:4,semester:'下',chapter:'平均数',difficulty:2,type:'app',q:'小明语文90分、数学96分、英语93分，三门平均分是多少？',a:'(90+96+93)÷3=93分'},
  {id:'e4-027',grade:4,semester:'下',chapter:'鸡兔同笼（数学广角）',difficulty:3,type:'choice',q:'鸡兔同笼，共8头，22条腿，有几只兔？',opts:['2','3','4','5'],a:'3'},
];

// ============================================================
// 五年级题库（人教版）
// ============================================================
const g5 = [
  {id:'e5-001',grade:5,semester:'上',chapter:'小数乘法',difficulty:1,type:'choice',q:'0.25 × 4 = ?',opts:['0.5','0.75','1','1.25'],a:'1'},
  {id:'e5-002',grade:5,semester:'上',chapter:'小数乘法',difficulty:2,type:'calc',q:'3.5 × 1.2 =',a:'4.2'},
  {id:'e5-003',grade:5,semester:'上',chapter:'小数除法',difficulty:2,type:'calc',q:'12.6 ÷ 0.3 =',a:'42'},
  {id:'e5-004',grade:5,semester:'上',chapter:'小数除法',difficulty:2,type:'app',q:'一根绳子长7.2米，每0.6米剪一段，可以剪几段？',a:'7.2÷0.6=12段'},
  {id:'e5-005',grade:5,semester:'上',chapter:'位置',difficulty:1,type:'choice',q:'数对(3,5)表示第几列第几行？',opts:['第3列第5行','第5列第3行','第3行第5列','第5行第3列'],a:'第3列第5行'},
  {id:'e5-006',grade:5,semester:'上',chapter:'可能性',difficulty:1,type:'choice',q:'一个盒子里全是红球，任意摸1个会是什么颜色？',opts:['可能红','一定红','可能蓝','一定蓝'],a:'一定红'},
  {id:'e5-007',grade:5,semester:'上',chapter:'简易方程',difficulty:1,type:'choice',q:'x + 5 = 12，x = ?',opts:['5','6','7','8'],a:'7'},
  {id:'e5-008',grade:5,semester:'上',chapter:'简易方程',difficulty:2,type:'fill',q:'3x + 4 = 19，x = __',a:'5'},
  {id:'e5-009',grade:5,semester:'上',chapter:'简易方程',difficulty:2,type:'app',q:'小明今年x岁，爸爸比小明大28岁，爸爸40岁，小明今年几岁？（列方程解答）',a:'x+28=40，x=12'},
  {id:'e5-010',grade:5,semester:'上',chapter:'多边形面积',difficulty:1,type:'choice',q:'三角形面积公式是？',opts:['S=ah','S=ah÷2','S=ah×2','S=2ah'],a:'S=ah÷2'},
  {id:'e5-011',grade:5,semester:'上',chapter:'多边形面积',difficulty:2,type:'calc',q:'梯形上底3cm下底7cm高4cm，面积=__cm²',a:'20'},
  {id:'e5-012',grade:5,semester:'上',chapter:'多边形面积',difficulty:2,type:'app',q:'一块平行四边形菜地底12米高8米，种植面积多少？',a:'12×8=96平方米'},
  {id:'e5-013',grade:5,semester:'下',chapter:'因数与倍数',difficulty:1,type:'choice',q:'12的因数有几个？',opts:['4','5','6','7'],a:'6'},
  {id:'e5-014',grade:5,semester:'下',chapter:'因数与倍数',difficulty:1,type:'choice',q:'下面哪个是质数？',opts:['4','6','7','9'],a:'7'},
  {id:'e5-015',grade:5,semester:'下',chapter:'因数与倍数',difficulty:2,type:'fill',q:'20以内的质数有__个',a:'8'},
  {id:'e5-016',grade:5,semester:'下',chapter:'分数的意义',difficulty:1,type:'choice',q:'3/4表示把整体平均分成__份，取其中的__份',opts:['3份取4份','4份取3份','7份取3份','4份取1份'],a:'4份取3份'},
  {id:'e5-017',grade:5,semester:'下',chapter:'分数的加减法',difficulty:2,type:'calc',q:'1/3 + 1/6 =',a:'1/2'},
  {id:'e5-018',grade:5,semester:'下',chapter:'长方体和正方体',difficulty:2,type:'calc',q:'长方体长5宽3高2，体积=__',a:'30'},
  {id:'e5-019',grade:5,semester:'下',chapter:'长方体和正方体',difficulty:2,type:'app',q:'一个正方体棱长4cm，表面积是多少平方厘米？',a:'6×4²=96平方厘米'},
  {id:'e5-020',grade:5,semester:'下',chapter:'分数的加减法',difficulty:2,type:'calc',q:'5/8 - 1/4 =',a:'3/8'},
  {id:'e5-021',grade:5,semester:'下',chapter:'折线统计图',difficulty:1,type:'choice',q:'要表示一周气温变化情况用什么统计图？',opts:['条形','折线','扇形','饼状'],a:'折线'},
  {id:'e5-022',grade:5,semester:'下',chapter:'数学广角-找次品',difficulty:3,type:'choice',q:'8个乒乓球有一个是次品（轻一些），至少称几次能找到？',opts:['2次','3次','4次','5次'],a:'2次'},
  {id:'e5-023',grade:5,semester:'下',chapter:'总复习',difficulty:2,type:'calc',q:'12×0.5+3.6÷1.2=',a:'9'},
];

// ============================================================
// 六年级题库（人教版）
// ============================================================
const g6 = [
  {id:'e6-001',grade:6,semester:'上',chapter:'分数乘法',difficulty:2,type:'calc',q:'2/3 × 3/4 =',a:'1/2'},
  {id:'e6-002',grade:6,semester:'上',chapter:'分数乘法',difficulty:2,type:'app',q:'一本书240页，第一天看了1/4，第二天看了1/3，两天共看了多少页？',a:'240×(1/4+1/3)=140页'},
  {id:'e6-003',grade:6,semester:'上',chapter:'位置与方向（二）',difficulty:2,type:'fill',q:'东偏南45°方向叫__方向',a:'东南'},
  {id:'e6-004',grade:6,semester:'上',chapter:'分数除法',difficulty:2,type:'calc',q:'3/4 ÷ 1/2 =',a:'3/2'},
  {id:'e6-005',grade:6,semester:'上',chapter:'比',difficulty:1,type:'choice',q:'12:18 化简后是？',opts:['2:3','3:2','4:6','1:2'],a:'2:3'},
  {id:'e6-006',grade:6,semester:'上',chapter:'比',difficulty:2,type:'app',q:'盐水50克，盐与水的比是1:4，盐有多少克？',a:'50×1/5=10克'},
  {id:'e6-007',grade:6,semester:'上',chapter:'圆',difficulty:1,type:'choice',q:'圆的周长公式是？',opts:['C=πr','C=πd','C=2πd','C=πr²'],a:'C=πd'},
  {id:'e6-008',grade:6,semester:'上',chapter:'圆',difficulty:1,type:'choice',q:'圆的面积公式是？',opts:['S=πr','S=πd','S=πr²','S=2πr'],a:'S=πr²'},
  {id:'e6-009',grade:6,semester:'上',chapter:'圆',difficulty:2,type:'calc',q:'半径3cm的圆面积是__cm²（π=3.14）',a:'28.26'},
  {id:'e6-010',grade:6,semester:'上',chapter:'圆',difficulty:2,type:'app',q:'圆形花坛半径5m，它的周长是多少米？（π=3.14）',a:'2×3.14×5=31.4m'},
  {id:'e6-011',grade:6,semester:'上',chapter:'百分数',difficulty:1,type:'choice',q:'0.35 = __%',opts:['3.5%','35%','350%','0.35%'],a:'35%'},
  {id:'e6-012',grade:6,semester:'上',chapter:'百分数',difficulty:1,type:'choice',q:'八折就是原价的__%',opts:['8%','20%','80%','120%'],a:'80%'},
  {id:'e6-013',grade:6,semester:'上',chapter:'百分数',difficulty:2,type:'calc',q:'200的15%是多少？',a:'30'},
  {id:'e6-014',grade:6,semester:'上',chapter:'百分数',difficulty:2,type:'app',q:'一件衣服原价120元，打八五折后多少钱？',a:'120×0.85=102元'},
  {id:'e6-015',grade:6,semester:'上',chapter:'扇形统计图',difficulty:1,type:'choice',q:'要体现各部分占总体的百分比，用什么统计图？',opts:['条形','折线','扇形','柱状'],a:'扇形'},
  {id:'e6-016',grade:6,semester:'下',chapter:'负数',difficulty:1,type:'choice',q:'零下5度记作？',opts:['-5°C','+5°C','5°C','0°C'],a:'-5°C'},
  {id:'e6-017',grade:6,semester:'下',chapter:'负数',difficulty:2,type:'fill',q:'海拔-100米表示__',a:'海平面以下100米'},
  {id:'e6-018',grade:6,semester:'下',chapter:'圆柱与圆锥',difficulty:1,type:'choice',q:'圆柱的体积公式是？',opts:['V=πr²','V=πr²h','V=πrh','V=2πr²h'],a:'V=πr²h'},
  {id:'e6-019',grade:6,semester:'下',chapter:'圆柱与圆锥',difficulty:2,type:'calc',q:'圆柱底面半径2cm高5cm，体积=__（π=3.14）',a:'62.8'},
  {id:'e6-020',grade:6,semester:'下',chapter:'圆柱与圆锥',difficulty:1,type:'choice',q:'圆锥体积是等底等高圆柱体积的__',opts:['1/2','1/3','1/4','2/3'],a:'1/3'},
  {id:'e6-021',grade:6,semester:'下',chapter:'比例',difficulty:1,type:'choice',q:'比例的基本性质是：外项积等于__',opts:['内项积','外项和','内项和','差'],a:'内项积'},
  {id:'e6-022',grade:6,semester:'下',chapter:'比例',difficulty:2,type:'fill',q:'x:4=6:8，x=__',a:'3'},
  {id:'e6-023',grade:6,semester:'下',chapter:',正比例与反比例',difficulty:2,type:'choice',q:'路程一定，速度与时间是什么关系？',opts:['正比例','反比例','不成比例','不确定'],a:'反比例'},
  {id:'e6-024',grade:6,semester:'下',chapter:'数学广角',difficulty:3,type:'choice',q:'把7本书放进3个抽屉，总有一个抽屉至少放了__本',opts:['2','3','4','5'],a:'3'},
  {id:'e6-025',grade:6,semester:'上',chapter:'分数混合运算',difficulty:3,type:'calc',q:'(1/2+1/4)×8 =',a:'6'},
  {id:'e6-026',grade:6,semester:'下',chapter:'总复习',difficulty:2,type:'calc',q:'3.14×5² =',a:'78.5'},
  {id:'e6-027',grade:6,semester:'下',chapter:'总复习',difficulty:3,type:'app',q:'一个圆柱形水桶底面直径40cm高50cm，能装多少升水？',a:'3.14×20²×50=62800cm³=62.8升'},
];

// ============================================================
// 合并所有年级
// ============================================================
const all = [...g1, ...g2, ...g3, ...g4, ...g5, ...g6];

console.log(`[小学数学] 已加载 ${all.length} 题`);

return all;

})();