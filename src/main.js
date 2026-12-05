import "./style.css";
import { dynastyData } from "./dynasty-data.js";
import { articles } from "./articles.js";

const facts = [
  "ပုဂံခေတ် နရသူမင်း တည်ထားခဲ့သော 'ဓမ္မရံကြီးဘုရား' သည် အုတ်ချပ်တစ်ခုနှင့် တစ်ခုကြား အပ်တိုတစ်ချောင်း ထိုး၍ဝင်လျှင် ပန်းရံသည်ကို ကွပ်မျက်သည်အထိ စည်းကမ်းကြီးခဲ့သည်။",
  "၁၁၁၂ ခုနှစ်တွင် ရေးထိုးခဲ့သော 'မြစေတီကျောက်စာ' သည် ပျူ၊ မွန်၊ မြန်မာ၊ ပါဠိ လေးဘာသာဖြင့် ရေးထိုးထားသဖြင့် 'မြန်မာ့ ရိုဆာတာကျောက်စာ' ဟု တင်စားခေါ်ဝေါ်ကြသည်။",
  "တပင်ရွှေထီးဘုရင်သည် အသက် ၁၅ နှစ်အရွယ်တွင် ရန်သူပိုင်နက်ဖြစ်သော ဟံသာဝတီ (ပဲခူး) ရွှေမောဓောဘုရားရင်ပြင်၌ ရဲဝံ့စွာ 'နားထွင်းမင်္ဂလာ' ပြုလုပ်ခဲ့သည်။",
  "ဘုရင့်နောင်မင်းတရားကြီးသည် အင်းဝကို တိုက်ခိုက်ရန် ဧရာဝတီမြစ်ကို ဖြတ်ကူးရာတွင် လှေပေါင်းများစွာကို တွဲချည်ပြီး 'လှေတံတား' သဖွယ် ဖန်တီးအသုံးပြုခဲ့သည်။",
  "မင်းတုန်းမင်း တည်ထားခဲ့သော 'ကုသိုလ်တော်ဘုရား' ရှိ ကျောက်စာချပ် ၇၂၉ ချပ်ကို 'ကမ္ဘာ့အကြီးဆုံး စာအုပ်ကြီး' (The World's Largest Book) ဟု သတ်မှတ်ထားသည်။",
  "ကုန်းဘောင်ခေတ် မင်းတုန်းမင်းလက်ထက် ၁၈၆၅ ခုနှစ်တွင် 'ဒေါင်းတံဆိပ်' ခတ်နှိပ်ထားသော ခေတ်မီ ငွေဒင်္ဂါးများကို စက်ရုံတည်၍ ပထမဆုံးအကြိမ် သွန်းလုပ်ခဲ့သည်။",
  "ဘိုးတော်ဘုရား တည်ထားခဲ့သော 'မင်းကွန်းပုထိုးတော်ကြီး' သာ ပြီးစီးခဲ့ပါက အမြင့်ပေ ၅၀၀ ကျော်ဖြင့် ထိုခေတ်က ကမ္ဘာ့အမြင့်ဆုံး အဆောက်အဦး ဖြစ်လာနိုင်ခဲ့သည်။",
  "အင်းဝ-ဟံသာဝတီ အနှစ် ၄၀ စစ်ပွဲအတွင်း မွန်စစ်သူကြီး 'သမိန်ဗရမ်း' သည် အင်းဝဘုရင်၏ သားတော် 'မင်းရဲကျော်စွာ' ကို ဖမ်းမိသော်လည်း မသတ်ဘဲ လေးစားစွာ ပြန်လွှတ်ပေးခဲ့သည်။",
  "၁၄၀၈ ခုနှစ်တွင် အင်းဝဘုရင် မင်းခေါင် နှင့် ဟံသာဝတီဘုရင် ရာဇာဓိရာဇ်တို့သည် ပြည်မြို့အနီးတွင် ဆင်စီးချင်း ထိုးခဲ့ကြဖူးသည်။",
  "ရှေးမြန်မာမင်းများလက်ထက်တွင် နာရီမရှိသေးသဖြင့် နန်းတော်ရှိ 'ဗဟိုရ်စည်' တီးသံကို ကြားမှသာ မြို့တံခါးဖွင့်/ပိတ်ခြင်းနှင့် အလုပ်ချိန်များကို သတ်မှတ်ခဲ့ကြသည်။",
  "ပုဂံခေတ် အာနန္ဒာဘုရားကြီး၏ ဗိသုကာလက်ရာသည် အလွန်ဆန်းကြယ်ပြီး၊ နံနက်ခင်း နေရောင်ခြည်သည် ရပ်တော်မူဘုရား၏ မျက်နှာတော်ကို တည့်တည့်ကျရောက်၍ တောက်ပစေသော နည်းပညာပါဝင်သည်။",
  "ပုဂံခေတ်တွင် နန်းဆက်ခံမည့်သူကို ရွေးချယ်ရာ၌ ထီးဖြူစိုက်၍ အဓိဋ္ဌာန်ပြုခဲ့ရာမှ 'ထီးလိုမင်းလို' ဘုရင်ဟူ၍ အမည်တွင်ခဲ့သည်။",
  "မနူဟာဘုရားတွင် ရုပ်ပွားတော်ကြီးများကို ကျဉ်းကျပ်နေသော အခန်းကျဉ်းလေးထဲတွင် တည်ထားခြင်းသည် မနူဟာမင်း၏ စိတ်ကျဉ်းကျပ်မှုကို ဖော်ပြနေခြင်းဖြစ်သည်။",
  "ကျန်စစ်သားမင်းကြီးသည် စစ်သူကြီးဘဝက ပဲခူးဘုရင်သမီးတော် မဏိစန္ဒာနှင့် မေတ္တာမျှခဲ့ဖူးသော်လည်း၊ အနော်ရထာမင်းကြီး၏ အမျက်တော်ကြောင့် ဘုရင်ဖြစ်မှသာ ပြန်လည်ဆုံစည်းခွင့် ရခဲ့သည်။",
  "ဟံသာဝတီခေတ် 'ရှင်စောပု' သည် မြန်မာ့သမိုင်းတစ်လျှောက် ကိုယ်ပိုင်အရည်အချင်းဖြင့် ထီးနန်းစိုးစံခဲ့သော တစ်ဦးတည်းသော အမျိုးသမီး ဧကရီဘုရင်မကြီး ဖြစ်သည်။",
  "ဘုရင့်နောင်မင်းတရားကြီး လက်ထက်တွင် ဆင်ဖြူတော် ပိုင်ဆိုင်ခြင်းသည် ဘုန်းတန်ခိုးကြီးခြင်း၏ ပြယုဂ်ဖြစ်သောကြောင့် သူ့ကို 'ဆင်ဖြူများရှင်' ဟု ခေါ်ဝေါ်ခဲ့ကြသည်။",
  "တောင်ငူဘုရင် တပင်ရွှေထီးသည် သက်တော် ၁၅ နှစ်သားအရွယ်၌ပင် ဟံသာဝတီကို စတင်တိုက်ခိုက်ခဲ့သူ ဖြစ်သည်။",
  "ကုန်းဘောင်ခေတ်တွင် အလွန်ထင်ရှားသော 'ငမောက်' ပတ္တမြားကြီးကို အင်္ဂလိပ်တို့ သိမ်းယူသွားခဲ့ပြီး ယနေ့တိုင် ပျောက်ဆုံးနေဆဲ ဖြစ်သည်။",
  "ကမ္ဘာကျော် ဦးပိန်တံတားကို တည်ဆောက်ရာတွင် အမရပူရ နန်းတော်ဟောင်းမှ ဖျက်သိမ်းလိုက်သော ကျွန်းတိုင်လုံးပေါင်း ၁,၀၈၆ တိုင်ကို ပြန်လည် အသုံးပြုထားခြင်း ဖြစ်သည်။",
  "ကင်းဝန်မင်းကြီး ဦးဆောင်သော သံအဖွဲ့သည် ၁၈၇၀ ပြည့်လွန်နှစ်များတွင် ဥရောပသို့ သွားရောက်ကာ အီဖယ်မျှော်စင်နှင့် ဒီမိုကရေစီစနစ်များကို လေ့လာခဲ့ဖူးသည်။",
  "မန္တလေးနန်းတော် ကျုံးတော်ကြီးသည် ရန်သူများ ဝင်ရောက်ရန် ခက်ခဲစေရုံသာမက နန်းတော်အေးမြစေရန်နှင့် ရေကြောင်းသွားလာရေးအတွက်ပါ ရည်ရွယ်တည်ဆောက်ထားခြင်း ဖြစ်သည်။",
  "မြန်မာနိုင်ငံ၏ ပထမဆုံး သတင်းစာမှာ 'ရတနာပုံ နေပြည်တော် သတင်းစာ' ဖြစ်ပြီး မင်းတုန်းမင်းကြီး လက်ထက် ၁၈၇၄ ခုနှစ်တွင် စတင်ထုတ်ဝေခဲ့သည်။",
  "စစ်သူကြီး မဟာဗန္ဓုလသည် ဓနုဖြူတိုက်ပွဲ၌ 'ငါ့ကံကြောင့်သာ ငါသေရမည်' ဟု ဆိုကာ ထီးဖြူဖွင့်၍ စစ်ကွပ်ကဲခဲ့ရာမှ အမြောက်ဆံထိမှန် ကျဆုံးခဲ့သည်။",
  "၁၈၈၅ ခုနှစ်တွင် အင်္ဂလိပ်တို့က သီပေါမင်းကို ဖမ်းဆီးခေါ်ဆောင်သွားရာတွင် 'သူရိယ' သင်္ဘောဖြင့် ဧရာဝတီမြစ်အတိုင်း စုန်ဆင်းခဲ့ရသည်။",
  "မြန်မာတို့ အသုံးပြုသော 'ပိဿာ' (Viss) အလေးချိန်စနစ်ကို ယနေ့ခေတ် ကမ္ဘာပေါ်တွင် မြန်မာနိုင်ငံ အပါအဝင် နိုင်ငံအနည်းငယ်သာ တရားဝင် သုံးစွဲတော့သည်။",
  "ရှေးဟောင်း ပျူမြို့ဟောင်းများမှ တူးဖော်ရရှိသော ပုတီးစေ့များသည် ရောမအင်ပါယာနှင့် အိန္ဒိယတို့ဖြင့် ကုန်သွယ်မှု လမ်းကြောင်းများ ရှိခဲ့ကြောင်း သက်သေပြနေသည်။",
  "ရွှေတိဂုံစေတီတော်၏ ထိပ်ဆုံးရှိ စိန်ဖူးတော်တွင် ၇၆ ကာရက်ရှိသော စိန်ကြီးအပါအဝင် ရတနာပေါင်း ၅,၀၀၀ ကျော်ဖြင့် စီခြယ်ထားသည်။",
  "မင်းကွန်းခေါင်းလောင်းကြီးသည် ကမ္ဘာပေါ်တွင် အကွဲအရှမရှိ အသံမြည်သော ခေါင်းလောင်းများအနက် အကြီးဆုံးဖြစ်ပြီး 'မင်းဖြူမှန်မှန်ပြော' (၅၅,၅၅၅ ပိဿာ) အလေးချိန်ရှိသည်။",
  "အင်းလေးကန်ဒေသထွက် 'ကြာသင်္ကန်း' သည် ကမ္ဘာပေါ်တွင် ရှားပါးပြီး တန်ဖိုးအကြီးဆုံး အထည်အလိပ်များထဲမှ တစ်ခုဖြစ်သည်။",
  "၁၉၂၀ ခုနှစ်တွင် တည်ထောင်ခဲ့သော ရန်ကုန်တက္ကသိုလ်သည် တစ်ချိန်က အရှေ့တောင်အာရှတွင် အကောင်းဆုံး တက္ကသိုလ်တစ်ခုအဖြစ် ကျော်ကြားခဲ့သည်။"
];

const eras = [
  {
    id: "pyu",
    index: "01",
    name: "ပျူမြို့ပြ",
    roman: "PYU CITIES",
    period: "c. 200 BCE — 900 CE",
    location: "သရေခေတ္တရာ / ဟန်လင်း / ဗိဿနိုး",
    image: "/assets/pyu.jpg",
    tone: "cyan",
    summary: "မြန်မာ့မြေပြင်ပေါ်မှာ ပထမဆုံး မြို့ပြယဉ်ကျေးမှုအဖြစ် ပေါ်ပေါက်လာတဲ့ ပျူမြို့ပြနိုင်ငံတွေဟာ အိန္ဒိယကနေ ရောမအထိ ကုန်သွယ်လမ်းကြောင်းတွေကို ချိတ်ဆက်ခဲ့တယ်။",
    quote: "မြစ်လမ်းကြောင်းဟာ ပထမဆုံး network ဖြစ်ခဲ့တယ်။",
    tags: ["UNESCO", "TRADE ROUTES", "CITY STATES"],
    rulers: ["သီဟခေတ္တရာ", "အဘိရာဇာ", "ပျူမြို့ပြများ"],
    marker: "FIRST SIGNAL"
  },
  {
    id: "bagan",
    index: "02",
    name: "ပုဂံခေတ်",
    roman: "BAGAN EMPIRE",
    period: "849 — 1297 CE",
    location: "ပုဂံ / ဧရာဝတီအလယ်ပိုင်း",
    image: "/assets/bagan.avif",
    tone: "gold",
    summary: "အနော်ရထာမင်းက ဧရာဝတီအလယ်ပိုင်းကို စုစည်းပြီးနောက် ပုဂံဟာ ဘာသာ၊ စာပေ၊ ဗိသုကာနဲ့ အင်ဂျင်နီယာလက်ရာတွေ အလင်းတန်းလို ပေါ်ထွက်လာတဲ့ မြို့တော်ဖြစ်လာခဲ့တယ်။",
    quote: "အုတ်တစ်ချပ်ချင်းစီမှာ memory တစ်ခုရှိတယ်။",
    tags: ["ANAWRAHTA", "4,000 TEMPLES", "MYAZEDI"],
    rulers: ["အနော်ရထာမင်း", "ကျန်စစ်သားမင်း", "နရသူမင်း"],
    marker: "GOLDEN AGE"
  },
  {
    id: "pinya",
    index: "03",
    name: "ပင်းယခေတ်",
    roman: "PINYA KINGDOM",
    period: "1297 — 1364 CE",
    location: "ပင်းယ / ဧရာဝတီအရှေ့ဘက်",
    image: "/assets/pinya.jpg",
    tone: "violet",
    summary: "ပုဂံခေတ်နောက်ပိုင်း အာဏာဗဟိုတွေ ပြန်လည်ဖွဲ့စည်းလာစဉ် ပင်းယဟာ ဧရာဝတီအရှေ့ဘက်ကမ်းမှာ မင်းဆက်အသစ်တစ်ခုအဖြစ် တည်ရှိလာတယ်။",
    quote: "ပြိုကွဲမှုထဲမှာလည်း မြို့တော်အသစ်တွေ မွေးဖွားတယ်။",
    tags: ["CENTRAL PLAIN", "SUCCESSION", "PINYA"],
    rulers: ["ဝိဇယပစ္စည်း", "အူဇနာမင်း", "သီဟသူ"],
    marker: "REASSEMBLY"
  },
  {
    id: "innwa",
    index: "04",
    name: "အင်းဝခေတ်",
    roman: "INNWA / AVA",
    period: "1364 — 1555 CE",
    location: "အင်းဝ / မြစ်သုံးခွ",
    image: "/assets/inwa4.jpg",
    tone: "blue",
    summary: "မြစ်သုံးစင်းဆုံရာမှာ တည်ထားတဲ့ အင်းဝဟာ နှစ်ပေါင်းလေးရာကျော် မြန်မာ့နိုင်ငံရေးရဲ့ အဓိက command center ဖြစ်ခဲ့ပြီး ဟံသာဝတီနဲ့ ရှည်လျားတဲ့ စစ်ပွဲတွေကို ကြုံတွေ့ခဲ့တယ်။",
    quote: "မြစ်တွေစုံတဲ့နေရာမှာ အာဏာလည်း စုစည်းတယ်။",
    tags: ["AVA", "FORTRESS CITY", "40 YEARS WAR"],
    rulers: ["သတိုးမင်းဖျား", "မင်းခေါင်", "မင်းရဲကျော်စွာ"],
    marker: "FORTRESS MODE"
  },
  {
    id: "taungoo",
    index: "05",
    name: "တောင်ငူခေတ်",
    roman: "TOUNGOO DYNASTY",
    period: "1485 — 1752 CE",
    location: "တောင်ငူ / ပဲခူး / ဟံသာဝတီ",
    image: "/assets/tongoo.jpg",
    tone: "red",
    summary: "မင်းကြီးညိုက စတင်တည်ထောင်ခဲ့တဲ့ တောင်ငူမင်းဆက်ဟာ တပင်ရွှေထီးနဲ့ ဘုရင့်နောင်လက်ထက်မှာ မြန်မာ့သမိုင်းရဲ့ အကြီးမားဆုံး နိုင်ငံရေးပေါင်းစည်းမှုကို ဖော်ဆောင်ခဲ့တယ်။",
    quote: "အကွာအဝေးကို လှေတံတားနဲ့ ဖြတ်သန်းခဲ့တယ်။",
    tags: ["TABINSHWEHTI", "BAYINNAUNG", "HANTHAWADDY"],
    rulers: ["မင်းကြီးညို", "တပင်ရွှေထီး", "ဘုရင့်နောင်"],
    marker: "EXPANSION"
  },
  {
    id: "nyaungyan",
    index: "06",
    name: "ညောင်ရမ်းခေတ်",
    roman: "NYAUNGYAN RESTORATION",
    period: "1599 — 1752 CE",
    location: "အင်းဝ / ညောင်ရမ်း",
    image: "/assets/nyaungyan1.jpg",
    tone: "green",
    summary: "တောင်ငူအင်ပါယာအပြီး နိုင်ငံရေးအင်အားကို ပြန်လည်တည်ဆောက်တဲ့ ညောင်ရမ်းခေတ်ဟာ ဒုတိယအင်းဝခေတ်အဖြစ် နိုင်ငံတော်တစ်ခုလုံးကို ပြန်စုစည်းပေးခဲ့တယ်။",
    quote: "အင်ပါယာတွေ ပျောက်ပြီးနောက် system ကို ပြန်တည်ဆောက်တယ်။",
    tags: ["RESTORATION", "INNWA", "REBUILD"],
    rulers: ["ညောင်ရမ်းမင်းတရား", "အနောက်ဖက်လွန်မင်း", "မဟာဓမ္မရာဇာ"],
    marker: "REBOOT"
  },
  {
    id: "konbaung",
    index: "07",
    name: "ကုန်းဘောင်ခေတ်",
    roman: "KONBAUNG DYNASTY",
    period: "1752 — 1885 CE",
    location: "အမရပူရ / မန္တလေး / ရတနာပုံ",
    image: "/assets/shwebo_palace.jpg",
    tone: "amber",
    summary: "အလောင်းမင်းတရားကြီးက စတင်တည်ထောင်ခဲ့တဲ့ ကုန်းဘောင်မင်းဆက်ဟာ စစ်ရေး၊ သံတမန်ရေး၊ စာပေ၊ ဗိသုကာနဲ့ ခေတ်မီမှုတို့ကို တစ်ပြိုင်နက်တည်း ရင်ဆိုင်ခဲ့တဲ့ နောက်ဆုံးမင်းဆက်ဖြစ်တယ်။",
    quote: "နောက်ဆုံးမင်းဆက်က အနာဂတ်ကို စက်နဲ့ တိုင်းတာခဲ့တယ်။",
    tags: ["ALAUNGPAYA", "MANDALAY", "LAST DYNASTY"],
    rulers: ["အလောင်းမင်းတရားကြီး", "ဘိုးတော်ဘုရား", "မင်းတုန်းမင်း", "သီပေါမင်း"],
    marker: "FINAL CROWN"
  }
];

const gallery = [
  { src: "/assets/alaungpaya.png", title: "Alaungpaya Portrait", caption: "အလောင်းမင်းတရားကြီး ဦးအောင်ဇေယျ — source portrait", articleKey: "konbaung:0", era: "KONBAUNG / CROWN" },
  { src: "/assets/gletter1.png", title: "Gold Archive I", caption: "ကမ္ဘာကို မျက်နှာမူချင်တဲ့ အလောင်းဘုရား၏ အိမ်မက်", era: "MIXED / GOLD I" },
  { src: "/assets/goldenletter.png", title: "Golden Letter", caption: "စာနဲ့ အာဏာကို မှတ်တမ်းတင်ထားတဲ့ source letter visual", era: "MIXED / LETTER" },
  { src: "/assets/gletter3.png", title: "Gold Archive III", caption: "artifact detail: Golden Letter", era: "MIXED / GOLD III" },
  { src: "/assets/abiraja.jpg", title: "Abiraja Map", caption: "အဘိရာဇာရဲ့ ခရီးနဲ့ တကောင်းအုတ်မြစ်", articleKey: "pyu:0", era: "TAGAUNG / ORIGIN" },
  { src: "/assets/alaungpaya2.jpg", title: "Alaungpaya Archive", caption: "ဦးအောင်ဇေယျဟု ယူဆရသောပုံ", articleKey: "konbaung:0", era: "KONBAUNG / ORIGIN" },
  { src: "/assets/bagan.avif", title: "Bagan Archive", caption: "ပုဂံခေတ် visual archive item", era: "BAGAN / ARCHIVE" },
  { src: "/assets/burmesewar.png", title: "War Route Map", caption: "အလောင်းဘုရားရဲ့ မြန်မာ့စစ်ရေးလမ်းကြောင်း — source archive only", era: "MIXED / WAR MAP" },
  { src: "/assets/cassay_horseman.gif", title: "Royal Cavalry Archive", caption: "မြန်မာ့ရာဇဝင်ထဲက မြင်းစီးတပ်ဖွဲ့ visual fragment", era: "MIXED / FIELD" },
  { src: "/assets/gletter2.jpg", title: "Gold Archive II", caption: "Golden Letter detail view", era: "MIXED / GOLD II" },
  { src: "/assets/hanthawaddy.png", title: "Hanthawaddy Route", caption: "အလောင်းဘုရားရဲ့ ကုန်းဘောင်သမိုင်းဝင် စစ်ရေးလမ်းကြောင်း map", era: "HANTHAWADDY / ROUTE" },
  { src: "/assets/inwa4.jpg", title: "Inwa Archive", caption: "အင်းဝခေတ် source visual archive item", era: "INNWA / ARCHIVE" },
  { src: "/assets/nyaungyan1.jpg", title: "Nyaungyan Archive", caption: "ညောင်ရမ်းခေတ် source visual archive item", era: "NYAUNGYAN / ARCHIVE" },
  { src: "/assets/pinya.jpg", title: "Pinya Archive", caption: "ပင်းယခေတ် source visual archive item", era: "PINYA / ARCHIVE" },
  { src: "/assets/pyu.jpg", title: "Pyu Gold Coin", caption: "ပျူမြို့ပြရဲ့ ရွှေသမိုင်း — Pyu signal archive", era: "PYU / GOLD SIGNAL" },
  { src: "/assets/shwebo_palace.jpg", title: "Shwebo Palace", caption: "ရွှေဘိုနန်းတော် — source visual archive", era: "SHWEBO / PALACE" },
  { src: "/assets/tongoo.jpg", title: "Taungoo Archive", caption: "တောင်ငူခေတ် source visual archive item", era: "TOUNGOO / ARCHIVE" },
  { src: "/assets/gletter3.jpg", title: "Gold Archive IV", caption: "Golden detail fragment or Golden Letter", era: "MIXED / GOLD IV" }
];

const app = document.querySelector("#app");
let activeEra = 1;
let factIndex = Math.floor(Math.random() * facts.length);

app.innerHTML = `
  <div class="app-shell">
    <div class="noise-layer" aria-hidden="true"></div>
    <div class="grid-layer" aria-hidden="true"></div>
    <div class="scanline-layer" aria-hidden="true"></div>
    <header class="site-header">
      <a class="brand-lockup" href="#top" aria-label="Dynastries home">
        <span class="brand-mark">✦</span>
        <span><strong>DYNASTRIES</strong><small>MYANMAR / HISTORY / REWIRED</small></span>
      </a>
      <button class="mobile-menu" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span></button>
      <nav class="main-nav" aria-label="Main navigation">
        <a class="nav-link is-active" href="#timeline">TIMELINE <span>01</span></a>
        <a class="nav-link" href="#archive">ARCHIVE <span>02</span></a>
        <a class="nav-link" href="#signal">SIGNAL <span>03</span></a>
      </nav>
      <div class="header-status"><i></i><span>ARCHIVE ONLINE</span></div>
    </header>

    <main id="top">
      <section class="hero section-pad">
        <div class="hero-copy reveal">
          <p class="eyebrow"><span class="eyebrow-line"></span> A LIVING ARCHIVE / 001</p>
          <h1>မြန်မာ့သမိုင်း<br /><em>ပြန်လည်</em><br /><span>ချိတ်ဆက်ခြင်း</span></h1>
          <p class="hero-lede">အချိန်ကို scroll မလုပ်ပါနဲ့။<br /><strong>အချိန်ထဲကို ဝင်ပါ။</strong></p>
          <div class="hero-actions">
            <a class="button button-primary" href="#timeline">EXPLORE THE SIGNAL <span>↗</span></a>
            <button class="text-button" data-scroll="signal">RANDOM FACT <span>⌁</span></button>
          </div>
          <div class="hero-meta"><span>7 ERAS INDEXED</span><span class="meta-divider"></span><span>30 FACTS LOADED</span><span class="meta-divider"></span><span>∞ MEMORY</span></div>
        </div>
        <div class="hero-visual reveal reveal-delay-1">
          <div class="visual-corner top-left">SYS.001 / SIGNAL ACQUIRED</div>
          <div class="visual-corner bottom-right">21°58'N // 96°05'E</div>
          <div class="hero-orbit orbit-one"><span>✦</span></div>
          <div class="hero-orbit orbit-two"><span>◈</span></div>
          <div class="hero-frame">
            <div class="hero-image-wrap"><img src="/assets/pyu.jpg" alt="Pyu city historical visual from the supplied archive" /></div>
            <div class="hero-image-shade"></div>
            <div class="hero-image-label"><span class="label-kicker">CURRENTLY DECODING</span><strong>THE PYU SIGNAL</strong><span>c. 200 BCE — 900 CE</span></div>
            <div class="hero-crosshair crosshair-a"></div><div class="hero-crosshair crosshair-b"></div>
          </div>
          <div class="hero-aside-card"><span>MEMORY<br />NODE</span><strong>01</strong><i></i></div>
        </div>
        <div class="floating-icon float-a">⌁</div><div class="floating-icon float-b">✧</div><div class="floating-icon float-c">◌</div>
      </section>

      <div class="ticker" aria-label="Jump to a historical era"><div class="ticker-track">${eras.map((era, index) => `<button class="ticker-era" data-ticker-era="${index}">${era.name}</button><b>✦</b>`).join("")}${eras.map((era, index) => `<button class="ticker-era" data-ticker-era="${index}">${era.name}</button><b>✦</b>`).join("")}</div></div>

      <section class="archive-section section-pad" id="archive">
        <div class="section-heading reveal"><div><p class="eyebrow"><span class="eyebrow-line"></span> SUPPLIED SOURCE / VISUAL MEMORY</p><h2>Archive<br /><em>Gallery Orbit</em></h2></div></div>
        <div class="sample-gallery-shell reveal reveal-delay-1"><div class="sample-gallery-scene" id="gallery-scene" aria-label="Interactive rotating photo gallery"><div class="sample-floor-glow" aria-hidden="true"></div><div class="sample-gallery-carousel" id="gallery-carousel" aria-label="Rotating photo gallery"></div><p class="sample-gallery-hint">CLICK A PHOTO TO FOCUS  /  CLICK THE SCENE TO RESUME</p></div></div>
      </section>

      <section class="timeline-section section-pad" id="timeline">
        <div class="section-heading reveal"><div><p class="eyebrow"><span class="eyebrow-line"></span> CHRONOLOGICAL NAVIGATION</p><h2>သမိုင်းကို<br /><em>ရွေ့ကြည့်ပါ</em></h2></div></div>
        <div class="timeline-layout reveal reveal-delay-1">
          <div class="timeline-rail" role="tablist" aria-label="Historical eras">${eras.map((era, index) => `<button class="timeline-node ${index === activeEra ? "is-selected" : ""}" role="tab" aria-selected="${index === activeEra}" data-era="${index}"><span class="node-line"></span><span class="node-dot"></span><span class="node-number">${era.index}</span><span class="node-name">${era.name}</span><span class="node-year">${era.period.split(" — ")[0]}</span></button>`).join("")}</div>
          <article class="era-panel" id="era-panel" aria-live="polite" tabindex="-1"></article>
        </div>
      </section>

      <section class="signal-section section-pad" id="signal">
        <div class="signal-card reveal">
          <div class="signal-content"><p class="eyebrow"><span class="eyebrow-line"></span> KNOWLEDGE TRANSMISSION</p><p class="signal-kicker">DID YOU KNOW?</p><div class="fact-display" id="fact-display"></div></div>
          <div class="signal-visual"><div class="signal-ring ring-a"></div><div class="signal-ring ring-b"></div><div class="signal-core">✦<small>FACT<br />SIGNAL</small></div><div class="signal-code">MM-HST</div></div>
        </div>
      </section>
    </main>

    <footer class="site-footer section-pad"><div class="footer-brand"><span class="brand-mark">✦</span><span><strong>DYNASTRIES</strong><small>FROM THE SUPPLIED MYANMARHISTORY ARCHIVE</small></span></div><div class="footer-note">A future-facing interface for a living past.<br /><span>© 2026 / MEMORY IS NEVER STATIC.</span></div><a class="back-top" href="#top">BACK TO TOP <span>↑</span></a></footer>
  </div>
  <div class="modal" id="image-modal" aria-hidden="true" role="dialog" aria-modal="true"><div class="modal-backdrop" data-close-modal></div><div class="modal-window"><button class="modal-close" data-close-modal aria-label="Close image viewer">×</button><img id="modal-image" src="" alt="" /><div class="modal-caption"><span id="modal-title"></span><small id="modal-copy"></small></div></div></div>
  <div class="dynasty-modal" id="dynasty-modal" aria-hidden="true" role="dialog" aria-modal="true"><div class="dynasty-backdrop" data-close-dynasty></div><div class="dynasty-window"><button class="modal-close" data-close-dynasty aria-label="Close dynasty article">×</button><div class="dynasty-modal-top"><button class="article-back" data-back-archive>← BACK TO GALLERY</button><span class="eyebrow"><span class="eyebrow-line"></span> HISTORICAL RECORD</span><span class="dynasty-modal-code" id="dynasty-modal-code"></span></div><div class="dynasty-modal-heading"><p id="dynasty-modal-group"></p><h4 id="dynasty-modal-title"></h4><span id="dynasty-modal-year"></span></div><div class="dynasty-story-grid"><div class="dynasty-story-media"><img id="dynasty-modal-image" src="" alt="" /><span id="dynasty-no-image">NO IMAGE / ARCHIVE PENDING</span></div><div class="dynasty-story-body" id="dynasty-modal-body"></div></div><div class="article-exit-dock"><button class="article-exit-button" data-back-archive>← BACK TO GALLERY</button><button class="article-close-button" data-close-dynasty>EXIT ARTICLE ×</button></div></div></div>
`;

const eraPanel = document.querySelector("#era-panel");
const factDisplay = document.querySelector("#fact-display");
const modal = document.querySelector("#image-modal");
const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalCopy = document.querySelector("#modal-copy");
const dynastyModal = document.querySelector("#dynasty-modal");
const dynastyModalCode = document.querySelector("#dynasty-modal-code");
const dynastyModalGroup = document.querySelector("#dynasty-modal-group");
const dynastyModalTitle = document.querySelector("#dynasty-modal-title");
const dynastyModalYear = document.querySelector("#dynasty-modal-year");
const dynastyModalImage = document.querySelector("#dynasty-modal-image");
const dynastyNoImage = document.querySelector("#dynasty-no-image");
const dynastyModalBody = document.querySelector("#dynasty-modal-body");

function renderDynastyDirectory(era) {
  const entries = dynastyData[era.id] || [];
  const groups = [...new Set(entries.map(entry => entry.group))];
  return `
    <div class="dynasty-directory">
      <div class="directory-heading"><div><span class="ruler-label">DYNASTY DIRECTORY</span><h4>မင်းဆက်မှတ်တမ်းများ</h4></div><span class="directory-count">${entries.length} RECORDS / YEAR INDEXED</span></div>
      <div class="dynasty-groups">${groups.map(group => `<div class="dynasty-group"><div class="dynasty-group-label"><span></span>${group}</div><div class="dynasty-list">${entries.map((entry, entryIndex) => entry.group === group ? `<button class="dynasty-entry ${entry.status === "ready" ? "has-article" : "no-article"}" data-dynasty-entry="${era.id}:${entryIndex}"><span class="dynasty-entry-index">${String(entryIndex + 1).padStart(2, "0")}</span><span class="dynasty-entry-name">${entry.name}</span><span class="dynasty-entry-year">${entry.year}</span><span class="dynasty-entry-state">${entry.status === "ready" ? "READ ARTICLE ↗" : "NO DATA"}</span></button>` : "").join("")}</div></div>`).join("")}</div>
    </div>
  `;
}

function renderEra(index, direction = "next") {
  activeEra = Number(index);
  const era = eras[activeEra];
  eraPanel.classList.remove("panel-enter-next", "panel-enter-prev");
  void eraPanel.offsetWidth;
  eraPanel.classList.add(direction === "prev" ? "panel-enter-prev" : "panel-enter-next");
  eraPanel.innerHTML = `
    <div class="era-panel-top"><span class="era-status"><i></i> NODE ${era.index} / ${era.marker}</span><span class="era-period">${era.period}</span></div>
    <div class="era-panel-main"><div class="era-text"><p class="era-roman">${era.roman}</p><h3>${era.name}</h3><p class="era-location">⌖ ${era.location}</p><p class="era-summary">${era.summary}</p><p class="era-quote">“${era.quote}”</p><div class="era-tags">${era.tags.map(tag => `<span>${tag}</span>`).join("")}</div></div><div class="era-art"><img src="${era.image}" alt="${era.name} visual from the supplied archive" /><div class="art-grid"></div><span class="art-caption">ARCHIVE VISUAL / ${era.index}</span><span class="art-corner">↗</span></div></div>
    <div class="era-panel-bottom"><div class="ruler-label">KEY FIGURES <span></span></div><div class="rulers">${era.rulers.map((ruler, i) => `<span><b>0${i + 1}</b>${ruler}</span>`).join("")}</div><button class="next-era" data-next-era="${(activeEra + 1) % eras.length}">NEXT NODE <span>→</span></button></div>
    ${renderDynastyDirectory(era)}
  `;
  document.querySelectorAll(".timeline-node").forEach((node, nodeIndex) => {
    node.classList.toggle("is-selected", nodeIndex === activeEra);
    node.setAttribute("aria-selected", String(nodeIndex === activeEra));
  });
  document.querySelectorAll(".next-era").forEach(button => button.addEventListener("click", () => renderEra(button.dataset.nextEra, "next")));
  document.querySelectorAll("[data-dynasty-entry]").forEach(entry => entry.addEventListener("click", () => openDynastyEntry(entry.dataset.dynastyEntry)));
}

function renderFact() {
  factDisplay.classList.remove("fact-refresh");
  void factDisplay.offsetWidth;
  factDisplay.classList.add("fact-refresh");
  factDisplay.textContent = facts[factIndex];
  document.querySelector(".signal-code").textContent = "MM-HST";
}

renderEra(activeEra);
renderFact();

function selectEra(index, direction = "next", shouldScroll = false) {
  const nextIndex = Number(index);
  renderEra(nextIndex, direction);
  if (shouldScroll) {
    const timeline = document.querySelector("#timeline");
    timeline.classList.remove("timeline-jump");
    void timeline.offsetWidth;
    timeline.classList.add("timeline-jump");
    timeline.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => eraPanel.focus({ preventScroll: true }), 600);
  }
}

document.querySelectorAll(".timeline-node").forEach(node => node.addEventListener("click", () => {
  const next = Number(node.dataset.era);
  selectEra(next, next >= activeEra ? "next" : "prev");
}));

document.querySelectorAll("[data-ticker-era]").forEach(button => button.addEventListener("click", () => {
  const next = Number(button.dataset.tickerEra);
  selectEra(next, next >= activeEra ? "next" : "prev", true);
}));

function showNextFact() {
  let next = factIndex;
  while (next === factIndex && facts.length > 1) next = Math.floor(Math.random() * facts.length);
  factIndex = next;
  renderFact();
}

const factTimer = window.setInterval(showNextFact, 1500);

document.querySelectorAll("[data-scroll]").forEach(button => button.addEventListener("click", () => document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" })));

const galleryScene = document.querySelector("#gallery-scene");
const galleryCarousel = document.querySelector("#gallery-carousel");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const galleryCards = gallery.map((item, index) => {
  const card = document.createElement("button");
  const image = document.createElement("img");
  card.className = "sample-photo-card";
  card.type = "button";
  card.dataset.gallery = String(index);
  card.setAttribute("aria-label", `${item.title} — ${item.articleKey ? "open article" : "open image archive"}`);
  card.setAttribute("aria-pressed", "false");
  card.style.setProperty("--card-angle", `${index * 360 / gallery.length}deg`);
  card.style.setProperty("--photo-image", `url("${item.src}")`);
  image.src = item.src;
  image.alt = item.title;
  image.loading = index < 6 ? "eager" : "lazy";
  image.decoding = "async";
  card.append(image);
  card.addEventListener("click", event => {
    event.stopPropagation();
    if (focusedGalleryIndex === index) openGalleryItem(index);
    else focusGalleryPhoto(index);
  });
  galleryCarousel.append(card);
  return card;
});

let galleryRotation = 0;
let focusedGalleryIndex = null;
let galleryTransition = null;
let galleryLastFrame = 0;

function updateGalleryRadius() {
  const cardWidth = galleryCards[0]?.offsetWidth || 150;
  const radius = cardWidth / (2 * Math.tan(Math.PI / galleryCards.length)) * 1.28;
  galleryCarousel.style.setProperty("--gallery-radius", `${radius.toFixed(1)}px`);
  galleryScene.style.setProperty("--gallery-perspective", `${(radius * 4).toFixed(1)}px`);
}

function setFocusedGalleryPhoto(index) {
  focusedGalleryIndex = index;
  galleryCards.forEach((card, cardIndex) => {
    const active = cardIndex === index;
    card.classList.toggle("is-active", active);
    card.setAttribute("aria-pressed", String(active));
  });
  galleryScene.classList.add("is-focused");
}

function focusGalleryPhoto(index) {
  setFocusedGalleryPhoto(index);
  const step = 360 / galleryCards.length;
  const baseTarget = -index * step;
  const target = baseTarget + 360 * Math.round((galleryRotation - baseTarget) / 360);
  galleryTransition = { from: galleryRotation, to: target, startedAt: performance.now(), duration: reducedMotion.matches ? 1 : 900 };
}

function resumeGalleryRotation() {
  if (focusedGalleryIndex === null) return;
  focusedGalleryIndex = null;
  galleryTransition = null;
  galleryScene.classList.remove("is-focused");
  galleryCards.forEach(card => { card.classList.remove("is-active"); card.setAttribute("aria-pressed", "false"); });
}

function animateGallery(now) {
  const elapsed = galleryLastFrame ? Math.min((now - galleryLastFrame) / 1000, 0.05) : 0;
  galleryLastFrame = now;
  if (galleryTransition) {
    const progress = Math.min((now - galleryTransition.startedAt) / galleryTransition.duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    galleryRotation = galleryTransition.from + (galleryTransition.to - galleryTransition.from) * eased;
    if (progress === 1) { galleryRotation = galleryTransition.to; galleryTransition = null; }
  } else if (focusedGalleryIndex === null && !reducedMotion.matches) {
    galleryRotation += elapsed * 6;
  }
  galleryCarousel.style.transform = `rotateY(${galleryRotation}deg)`;
  window.requestAnimationFrame(animateGallery);
}

function openGalleryItem(index) {
  const item = gallery[index];
  if (item.articleKey) {
    openDynastyEntry(item.articleKey);
    return;
  }
  modalImage.src = item.src;
  modalImage.alt = item.title;
  modalTitle.textContent = item.title;
  modalCopy.textContent = item.caption;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

galleryScene.addEventListener("click", resumeGalleryRotation);
window.addEventListener("resize", updateGalleryRadius);
reducedMotion.addEventListener?.("change", () => { if (reducedMotion.matches) galleryTransition = null; });
updateGalleryRadius();
window.requestAnimationFrame(animateGallery);

document.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeModal));
window.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

const articleVisuals = {
  abiraja: [
    { after: 0, src: "/assets/pyu.jpg", label: "PYU GOLD SIGNAL / SOURCE VISUAL", caption: "ပျူရွှေဒင်္ဂါး — မြန်မာ့မြို့ပြယဉ်ကျေးမှုရဲ့ အစောဆုံး အမှတ်အသားများထဲမှ တစ်ခု" }
  ],
  alaungpaya: [
    { after: 2, src: "/assets/alaungpaya2.jpg", label: "ALAUNGPAYA / SOURCE PORTRAIT", caption: "ရွာလူကြီး ဦးအောင်ဇေယျဟုယူဆရသူ" },
    { after: 8, src: "/assets/shwebo_palace.jpg", label: "SHWEBO / FIRST CAPITAL", caption: "မုဆိုးဖိုကို ရွှေဘိုအဖြစ် ပြန်လည်ဖွဲ့စည်းခဲ့တဲ့ အာဏာဗဟို" },
    { after: 6, src: "/assets/cassay_horseman.gif", label: "CAVALRY TRANSMISSION", caption: "ရွေ့လျားမြန်ဆန်တဲ့ တပ်ဖွဲ့နဲ့ စိတ်ဓာတ်စစ်ဆင်ရေးတို့ ပေါင်းစပ်ခဲ့တဲ့ ကုန်းဘောင် signal" },
    { after: 19, src: "/assets/gletter3.jpg", label: "ROYAL GOLD / ARCHIVE FRAGMENT", caption: "အာဏာ၊ သမိုင်းနဲ့ အမှတ်အသားတွေကို ရွှေရောင် memory အဖြစ် သိမ်းဆည်းထားတဲ့ fragment" },
    { after: 25, src: "/assets/hanthawaddy.png", label: "WAR MAP / RESISTANCE SIGNAL", caption: "အလောင်းဘုရား၏  ‌အောက်မြန်မာပြည်ကို စုစည်းခဲ့တဲ့ စစ်ရေးလမ်းကြောင်း" },
    { after: 29, src: "/assets/flintlock.jpg", label: "WAR MAP / RESISTANCE SIGNAL", caption: "မီးကျောက်သေနတ် : Flintlock Musket" },
    { after: 31, src: "/assets/burmesewar.png", label: "WAR MAP / RESISTANCE SIGNAL", caption: "အလောင်းဘုရား၏ အယုဒ္ဓယ စစ်ရေးလမ်းကြောင်း" }
  ]
};

function renderArticleStory(articleId, article) {
  const paragraphs = article.replace(/\r/g, "").split(/\n+/).map(text => text.trim()).filter(Boolean);
  const visuals = articleVisuals[articleId] || [];
  return paragraphs.map((paragraph, index) => {
    const visual = visuals.find(item => item.after === index);
    return `<p>${paragraph}</p>${visual ? `<figure class="article-visual"><img src="${visual.src}" alt="${visual.label}" loading="lazy" /><figcaption><span>${visual.label}</span><strong>${visual.caption}</strong></figcaption></figure>` : ""}`;
  }).join("");
}

function openDynastyEntry(key) {
  const [eraId, rawIndex] = key.split(":");
  const entry = (dynastyData[eraId] || [])[Number(rawIndex)];
  if (!entry) return;
  dynastyModalCode.textContent = `${eraId.toUpperCase()} / ${String(Number(rawIndex) + 1).padStart(2, "0")}`;
  dynastyModalGroup.textContent = entry.group;
  dynastyModalTitle.textContent = entry.name;
  dynastyModalYear.textContent = entry.year;
  const article = entry.article ? articles[entry.article] : "";
  dynastyModalBody.innerHTML = article
    ? renderArticleStory(entry.article, article)
    : `<div class="no-data-state"><span>NO DATA</span><strong>စာတမ်းမထည့်ရသေးပါ</strong><p>ဒီမင်းအကြောင်း အချက်အလက်တွေကို နောက်တစ်ဆင့်မှာ ဆက်လက်ဖြည့်စွက်သွားပါမယ်။ လောလောဆယ် source application ထဲက အမည်နဲ့ နှစ်ကာလကို မှတ်တမ်းတင်ထားပါတယ်။</p></div>`;
  const articleImage = entry.article === "abiraja" ? "/assets/abiraja.jpg" : entry.article === "alaungpaya" ? "/assets/alaungpaya.png" : "";
  dynastyModalImage.src = articleImage;
  dynastyModalImage.alt = entry.name;
  dynastyModalImage.hidden = !articleImage;
  dynastyNoImage.hidden = Boolean(articleImage);
  dynastyModal.classList.add("is-open");
  dynastyModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeDynastyModal() {
  dynastyModal.classList.remove("is-open");
  dynastyModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-dynasty]").forEach(element => element.addEventListener("click", closeDynastyModal));
window.addEventListener("keydown", event => { if (event.key === "Escape") closeDynastyModal(); });
document.querySelectorAll("[data-back-archive]").forEach(button => button.addEventListener("click", () => {
  closeDynastyModal();
  window.setTimeout(() => document.querySelector("#archive")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
}));

const menu = document.querySelector(".mobile-menu");
const nav = document.querySelector(".main-nav");
menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => { nav.classList.remove("is-open"); menu.setAttribute("aria-expanded", "false"); }));

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

window.addEventListener("pointermove", event => {
  document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`)); }), { rootMargin: "-30% 0px -60% 0px" });
sections.forEach(section => sectionObserver.observe(section));
