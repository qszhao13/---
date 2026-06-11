import type { FamilyWealth, Attributes } from '../types/game'

interface CountryData {
  name: string
  weight: number
  cities: string[]
}

interface FamilyWealthData {
  type: FamilyWealth
  weight: number
  label: string
  familyIncomeRange: [number, number]
  pocketMoneyRange: [number, number]
  luckyMoneyRange: [number, number]
  attributeBonus?: Partial<Attributes>
}

interface ForeignNameSet {
  male: string[]
  female: string[]
}

export interface BirthData {
  countries: CountryData[]
  familyWealth: FamilyWealthData[]
  occupations: string[]
  surnames: string[]
  maleNames: string[]
  femaleNames: string[]
  foreignNames: Record<string, ForeignNameSet>
}

export const birthData: BirthData = {
  countries: [
    {
      name: '中国',
      weight: 40,
      cities: [
        '北京', '上海', '广州', '深圳', '成都', '杭州', '武汉', '西安',
        '重庆', '长沙', '南京', '郑州', '天津', '苏州', '合肥', '青岛',
        '大连', '昆明', '厦门', '拉萨', '乌鲁木齐', '三线小城', '农村',
      ],
    },
    {
      name: '美国',
      weight: 15,
      cities: ['纽约', '洛杉矶', '芝加哥', '旧金山', '西雅图', '得克萨斯小镇'],
    },
    {
      name: '日本',
      weight: 8,
      cities: ['东京', '大阪', '京都', '北海道乡村'],
    },
    {
      name: '英国',
      weight: 5,
      cities: ['伦敦', '曼彻斯特', '爱丁堡'],
    },
    {
      name: '印度',
      weight: 8,
      cities: ['孟买', '新德里', '班加罗尔', '农村'],
    },
    {
      name: '巴西',
      weight: 5,
      cities: ['圣保罗', '里约热内卢', '贫民窟'],
    },
    {
      name: '尼日利亚',
      weight: 5,
      cities: ['拉各斯', '阿布贾', '乡村部落'],
    },
    {
      name: '瑞典',
      weight: 3,
      cities: ['斯德哥尔摩', '哥德堡'],
    },
    {
      name: '澳大利亚',
      weight: 3,
      cities: ['悉尼', '墨尔本'],
    },
    {
      name: '韩国',
      weight: 4,
      cities: ['首尔', '釜山'],
    },
    {
      name: '德国',
      weight: 4,
      cities: ['柏林', '慕尼黑'],
    },
  ],

  familyWealth: [
    {
      type: 'poor',
      weight: 20,
      label: '贫困家庭',
      familyIncomeRange: [2, 5],
      pocketMoneyRange: [0, 0],
      luckyMoneyRange: [0, 50],
      attributeBonus: { constitution: 5 },
    },
    {
      type: 'lower_middle',
      weight: 30,
      label: '普通家庭',
      familyIncomeRange: [6, 15],
      pocketMoneyRange: [50, 200],
      luckyMoneyRange: [50, 500],
    },
    {
      type: 'middle',
      weight: 25,
      label: '小康家庭',
      familyIncomeRange: [16, 40],
      pocketMoneyRange: [200, 1000],
      luckyMoneyRange: [200, 2000],
      attributeBonus: { intelligence: 3 },
    },
    {
      type: 'upper_middle',
      weight: 15,
      label: '中产家庭',
      familyIncomeRange: [41, 100],
      pocketMoneyRange: [1000, 5000],
      luckyMoneyRange: [1000, 8000],
      attributeBonus: { intelligence: 5, charisma: 3 },
    },
    {
      type: 'rich',
      weight: 8,
      label: '富裕家庭',
      familyIncomeRange: [101, 500],
      pocketMoneyRange: [5000, 20000],
      luckyMoneyRange: [5000, 30000],
      attributeBonus: { intelligence: 5, charisma: 5, luck: 3 },
    },
    {
      type: 'ultra_rich',
      weight: 2,
      label: '顶级豪门',
      familyIncomeRange: [501, 2000],
      pocketMoneyRange: [20000, 100000],
      luckyMoneyRange: [10000, 100000],
      attributeBonus: { intelligence: 5, constitution: 5, charisma: 5, luck: 5, mentality: 5, ambition: 5 },
    },
  ],

  occupations: [
    '农民', '工人', '教师', '医生', '程序员', '公务员', '商人', '律师',
    '警察', '军人', '艺术家', '厨师', '司机', '外卖员', '网红', '无业',
    '科学家', '工程师', '护士', '销售', '会计', '建筑工人', '快递员', '保安',
    '清洁工', '个体户', '自由职业者', '高管', '企业家', '退休职工', '记者',
    '设计师', '银行职员', '大学教授', '运动员',
  ],

  surnames: [
    '王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
    '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗',
    '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧',
    '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕',
    '苏', '卢', '蒋', '蔡', '贾', '丁', '魏', '薛', '叶', '阎',
    '余', '潘', '杜', '戴', '夏', '钟', '汪', '田', '任', '姜',
    '范', '方', '石', '姚', '谭', '廖', '邹', '熊', '金', '陆',
  ],

  maleNames: [
    '伟', '芳', '磊', '军', '涛', '强', '勇', '超', '俊', '龙',
    '明', '峰', '辉', '华', '建', '平', '杰', '浩', '博', '宇',
    '鹏', '昊', '睿', '晨', '旭', '翔', '凯', '泽', '梓', '轩',
    '子涵', '浩然', '子轩', '宇轩', '浩宇', '子豪', '浩然', '梓轩',
    '子墨', '皓轩', '宇辰', '晨阳', '浩然', '子翊', '嘉俊', '煜城',
  ],

  femaleNames: [
    '丽', '娟', '敏', '静', '燕', '芳', '洁', '云', '霞', '梅',
    '秀英', '秀兰', '玉兰', '美丽', '淑英', '淑华', '桂英', '春梅',
    '欣怡', '梦瑶', '诗涵', '雨萱', '子萱', '思颖', '佳怡', '可欣',
    '语桐', '若曦', '安琪', '紫萱', '雪莹', '慧敏', '婷婷', '晶晶',
    '琳琳', '阳阳', '萌萌', '小红', '小燕', '小玲', '小慧', '雅雯',
    '雅婷', '依依', '灵儿', '冰冰', '晓彤', '嘉欣', '乐瑶', '清韵',
  ],

  foreignNames: {
    美国: {
      male: ['James', 'John', 'Michael', 'Robert', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles'],
      female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara', 'Elizabeth', 'Susan', 'Jessica', 'Sarah', 'Karen'],
    },
    日本: {
      male: ['蓮', '陽太', '大翔', '蒼', '湊', '陸', '律', '朝陽', '悠人', '颯'],
      female: ['陽葵', '凛', '結菜', '莉子', '葵', '杏', '美羽', '紬', '桃', '咲'],
    },
    英国: {
      male: ['Oliver', 'George', 'Harry', 'Jack', 'Noah', 'Charlie', 'Jacob', 'Alfie', 'Freddie', 'Oscar'],
      female: ['Olivia', 'Amelia', 'Isla', 'Ava', 'Emily', 'Isabella', 'Mia', 'Poppy', 'Ella', 'Lily'],
    },
    印度: {
      male: ['Aarav', 'Vihaan', 'Arjun', 'Reyansh', 'Aditya', 'Rishi', 'Karan', 'Rohan', 'Dev', 'Raj'],
      female: ['Aanya', 'Ananya', 'Priya', 'Diya', 'Kavya', 'Riya', 'Ishaan', 'Shreya', 'Aditi', 'Pooja'],
    },
    巴西: {
      male: ['Miguel', 'Arthur', 'Heitor', 'Davi', 'Lorenzo', 'Gabriel', 'Lucas', 'Matheus', 'Pedro', 'Rafael'],
      female: ['Alice', 'Valentina', 'Laura', 'Manuela', 'Isabela', 'Lívia', 'Giovanna', 'Maria', 'Sofia', 'Júlia'],
    },
    尼日利亚: {
      male: ['Emeka', 'Chukwu', 'Tunde', 'Seun', 'Babatunde', 'Oluwaseun', 'Adebayo', 'Femi', 'Kola', 'Yemi'],
      female: ['Ngozi', 'Amaka', 'Chioma', 'Bisi', 'Funmi', 'Adaeze', 'Aisha', 'Fatima', 'Zainab', 'Hauwa'],
    },
    瑞典: {
      male: ['Liam', 'Noah', 'William', 'Lucas', 'Oscar', 'Oliver', 'Elias', 'Hugo', 'Alexander', 'Erik'],
      female: ['Alice', 'Maja', 'Elsa', 'Astrid', 'Wilma', 'Saga', 'Freja', 'Ella', 'Ebba', 'Linnea'],
    },
    澳大利亚: {
      male: ['Oliver', 'William', 'Jack', 'Noah', 'Thomas', 'Liam', 'Lucas', 'Ethan', 'James', 'Henry'],
      female: ['Charlotte', 'Olivia', 'Amelia', 'Ava', 'Mia', 'Isla', 'Grace', 'Zoe', 'Sophie', 'Emily'],
    },
    韩国: {
      male: ['민준', '서준', '도윤', '예준', '시우', '하준', '주원', '지호', '지후', '준서'],
      female: ['서연', '서윤', '지우', '서현', '하은', '하린', '나은', '지유', '윤서', '채원'],
    },
    德国: {
      male: ['Ben', 'Paul', 'Jonas', 'Elias', 'Leon', 'Luca', 'Lukas', 'Noah', 'Felix', 'Finn'],
      female: ['Emma', 'Mia', 'Sofia', 'Hannah', 'Emilia', 'Anna', 'Lena', 'Lea', 'Laura', 'Lina'],
    },
  },
}
