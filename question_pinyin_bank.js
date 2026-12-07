// Pinyin copied from the corresponding question lines in past_papers.md.
// Empty/missing fields mean that the transcription provides no pinyin there.
const QUESTION_PINYIN_BANK = {
  H11003: {
    listening: {
      16:{choices:["gǒu","māo","māo hé gǒu"]},
      17:{choices:["","6 nián","7 nián"]},
      18:{choices:["zhuōzi shang","yǐzi shang","diànnǎo hòumiàn"]},
      19:{choices:["shàngwǔ","míngtiān","xià ge yuè"]},
      20:{choices:["8 suì","20 suì","40 suì"]}
    },
    reading: {
      21:{prompt:"tīng"},22:{prompt:"mǐfàn"},23:{prompt:"gāoxìng"},24:{prompt:"jiǔ diǎn"},25:{prompt:"xuéxí"},
      26:{prompt:"Lǐ lǎoshī zài dǎ diànhuà ne."},
      27:{prompt:"Jiā lǐ yǒu hěn duō píngguǒ."},
      28:{prompt:"Wǒmen qù qiánmiàn nàge fànguǎnr chī fàn, zěnmeyàng?"},
      29:{prompt:"Wǒ hé nǚ'ér dōu ài kàn diànyǐng."},
      30:{prompt:"Bú kèqì, Wáng xiānsheng, qǐng zuò."},
      31:{prompt:"Nǎge shì nǐ de tóngxué?",choices:["Méi.","Xuéxiào lǐ.","Huì shuō yìxiē.","Zhège.","Wǒ bàba māma.","Hǎo de, xièxie!"]},
      32:{prompt:"Nǐ Hànyǔ zěnmeyàng?",choices:["Méi.","Xuéxiào lǐ.","Huì shuō yìxiē.","Zhège.","Wǒ bàba māma.","Hǎo de, xièxie!"]},
      33:{prompt:"Nǐ kànjiàn Zhāng xiǎojiě le ma?",choices:["Méi.","Xuéxiào lǐ.","Huì shuō yìxiē.","Zhège.","Wǒ bàba māma.","Hǎo de, xièxie!"]},
      34:{prompt:"Duìbuqǐ, tāmen shì shéi?",choices:["Méi.","Xuéxiào lǐ.","Huì shuō yìxiē.","Zhège.","Wǒ bàba māma.","Hǎo de, xièxie!"]},
      35:{prompt:"Nǐ xiànzài zhù zài nǎr?",choices:["Méi.","Xuéxiào lǐ.","Huì shuō yìxiē.","Zhège.","Wǒ bàba māma.","Hǎo de, xièxie!"]},
      36:{prompt:"Zhōngguórén xǐhuan hē ( ).",choices:["lěng","duōshao","xiě","míngzi","chá","dōngxi"]},
      37:{prompt:"Wéi, zhōngwǔ nǐ mǎi shénme ( ) le?",choices:["lěng","duōshao","xiě","míngzi","chá","dōngxi"]},
      38:{prompt:"Tā shǎo ( ) le yí ge líng.",choices:["lěng","duōshao","xiě","míngzi","chá","dōngxi"]},
      39:{prompt:"女：Nǐ kāi chūzūchē ( ) nián le?\n男：Shíjǐ nián le.",choices:["lěng","duōshao","xiě","míngzi","chá","dōngxi"]},
      40:{prompt:"男：Běijīng zuótiān tiānqì zěnmeyàng?\n女：Hěn ( ).",choices:["lěng","duōshao","xiě","míngzi","chá","dōngxi"]}
    }
  },
  H10902: {
    listening: {
      16:{choices:["7 kuài","8 kuài","18 kuài"]},
      17:{choices:["fàndiàn","jiā li","péngyou jiā"]},
      18:{choices:["xiě zì","kàn diànshì","dǎ diànhuà"]},
      19:{choices:["xīngqīwǔ","xīngqīliù","xīngqīrì"]},
      20:{choices:["kāi chē","zuò fēijī","zuò huǒchē"]}
    },
    reading: {
      21:{prompt:"shuǐ"},22:{prompt:"dú"},23:{prompt:"gōngzuò"},24:{prompt:"shuìjiào"},25:{prompt:"yǐzi"},
      26:{prompt:"Zhèxiē dōu shì Zhāng xiǎojiě de."},
      27:{prompt:"Méi guānxi, bú huì zuò méi guānxi."},
      28:{prompt:"10 yuè qián wǒ huílai, zàijiàn."},
      29:{prompt:"Duìbuqǐ, jīntiān tiānqì tài rè le."},
      30:{prompt:"Māma, wǒ bú ài chī zhège cài."},
      31:{prompt:"Yīshēng! Yīshēng zài nǎr?",choices:["Dōu hěn hǎo.","Zuótiān xiàwǔ.","Nàr.","Tīng nǐ de.","Hòumian de rén.","Hǎo de, xièxie!"]},
      32:{prompt:"Shéi zài shuōhuà?",choices:["Dōu hěn hǎo.","Zuótiān xiàwǔ.","Nàr.","Tīng nǐ de.","Hòumian de rén.","Hǎo de, xièxie!"]},
      33:{prompt:"Lǐ xiānsheng shì shénme shíhou lái de?",choices:["Dōu hěn hǎo.","Zuótiān xiàwǔ.","Nàr.","Tīng nǐ de.","Hòumian de rén.","Hǎo de, xièxie!"]},
      34:{prompt:"Wǒmen qù xiàmiàn chī?",choices:["Dōu hěn hǎo.","Zuótiān xiàwǔ.","Nàr.","Tīng nǐ de.","Hòumian de rén.","Hǎo de, xièxie!"]},
      35:{prompt:"Nà jǐ běn shū zěnmeyàng?",choices:["Dōu hěn hǎo.","Zuótiān xiàwǔ.","Nàr.","Tīng nǐ de.","Hòumian de rén.","Hǎo de, xièxie!"]},
      36:{prompt:"Wǒ zài Zhōngguó ( ) le 4 nián le.",choices:["néng","zhù","rènshi","míngzi","zuò","xièxie"]},
      37:{prompt:"Bàba, xià yǔ le, wǒmen zěnme huí jiā? ( ) chūzūchē ma?",choices:["néng","zhù","rènshi","míngzi","zuò","xièxie"]},
      38:{prompt:"( ) lái zhèr xuéxí Hànyǔ, wǒ hěn gāoxìng.",choices:["néng","zhù","rènshi","míngzi","zuò","xièxie"]},
      39:{prompt:"女：( ) nǐ qǐng wǒ kàn diànyǐng.\n男：Bú kèqi.",choices:["néng","zhù","rènshi","míngzi","zuò","xièxie"]},
      40:{prompt:"男：Nǐ ( ) tā? Tā shì shéi?\n女：Tā shì wǒ de xuésheng.",choices:["néng","zhù","rènshi","míngzi","zuò","xièxie"]}
    }
  },
  H10901: {
    listening: {
      16:{choices:["tā de","wǒ de","tóngxué de"]},
      17:{choices:["xīngqīsān","xīngqīwǔ","xīngqīliù"]},
      18:{choices:["","",""]},
      19:{choices:["chá","píngguǒ","bēizi"]},
      20:{choices:["ài xuéxí","hěn piàoliang","xiǎng huí jiā"]}
    },
    reading: {
      21:{prompt:"xiě"},22:{prompt:"tīng"},23:{prompt:"cài"},24:{prompt:"tā"},25:{prompt:"gǒu"},
      26:{prompt:"Nǐ hǎo, wǒ néng chī yí kuàir ma?"},
      27:{prompt:"Tāmen zài mǎi yīfu ne."},
      28:{prompt:"Tiānqì tài rè le, duō chī xiē shuǐguǒ."},
      29:{prompt:"Lái, wǒmen kànkan lǐmiàn shì shénme dōngxi."},
      30:{prompt:"Wéi, nǐ shuìjiào le ma?"},
      31:{prompt:"Nàge rén shì shéi?",choices:["Yīyuàn.","Xià yǔ le.","Wǒ bú rènshi tā.","7 suì.","Xià ge yuè.","Hǎo de, xièxie!"]},
      32:{prompt:"Tā nǚ'ér duō dà le?",choices:["Yīyuàn.","Xià yǔ le.","Wǒ bú rènshi tā.","7 suì.","Xià ge yuè.","Hǎo de, xièxie!"]},
      33:{prompt:"Nǐ de tóngxué zài nǎr gōngzuò?",choices:["Yīyuàn.","Xià yǔ le.","Wǒ bú rènshi tā.","7 suì.","Xià ge yuè.","Hǎo de, xièxie!"]},
      34:{prompt:"Zuótiān shàngwǔ tiānqì zěnmeyàng?",choices:["Yīyuàn.","Xià yǔ le.","Wǒ bú rènshi tā.","7 suì.","Xià ge yuè.","Hǎo de, xièxie!"]},
      35:{prompt:"Bàba shénme shíhou lái Běijīng ne?",choices:["Yīyuàn.","Xià yǔ le.","Wǒ bú rènshi tā.","7 suì.","Xià ge yuè.","Hǎo de, xièxie!"]},
      36:{prompt:"Zuótiān shì 8 ( ) 19 rì.",choices:["zuò","qiánmiàn","méi guānxi","míngzi","Hànyǔ","yuè"]},
      37:{prompt:"Nàge fànguǎnr zài huǒchēzhàn ( ).",choices:["zuò","qiánmiàn","méi guānxi","míngzi","Hànyǔ","yuè"]},
      38:{prompt:"Nǐ huì shuō ( ) ma?",choices:["zuò","qiánmiàn","méi guānxi","míngzi","Hànyǔ","yuè"]},
      39:{prompt:"男：Nǐ hǎo! Wáng xiānsheng zài ma?\n女：Zài, qǐng ( ), wǒ qù jiào tā.",choices:["zuò","qiánmiàn","méi guānxi","míngzi","Hànyǔ","yuè"]},
      40:{prompt:"女：Duìbuqǐ, wǒ bú huì zuò fàn.\n男：( ), wǒ huì.",choices:["zuò","qiánmiàn","méi guānxi","míngzi","Hànyǔ","yuè"]}
    }
  }
};
