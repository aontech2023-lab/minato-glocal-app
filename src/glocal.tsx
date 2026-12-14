import React, { useState, useMemo, useEffect } from "react";
import {
  BookOpen,
  Sparkles,
  GraduationCap,
  Search,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  RotateCcw,
  Star,
  Layers,
  MessageSquare,
  PlusCircle,
  Copy,
  Check,
  Filter,
  Award,
  FileText,
  Lightbulb,
  Users,
  BarChart3,
  Trash2,
} from "lucide-react";

type GradeCategory =
  | "小学校低学年"
  | "小学校高学年"
  | "全共通";

type SubjectCategory =
  | "国語・日本語"
  | "日常会話"
  | "アクティビティ";

type LevelCategory = "初級";

type FormatCategory =
  | "PowerPoint"
  | "Google スライド"
  | "Keynote";

type UsageStatus =
  | "そのまま利用可"
  | "一部変更して利用可";

interface MaterialItem {
  id: number;
  registeredAt: string;
  title: string;
  url: string;
  grades: GradeCategory[];
  subjects: SubjectCategory[];
  unitKeyword: string;
  level: LevelCategory;
  formats: FormatCategory[];
  summary: string;
  usageStatus: UsageStatus[];
  copyrightNote: string;
  teacherNote?: string;
  author?: string;
}

const MATERIALS_DATA: MaterialItem[] = [
  {
    id: 1,
    registeredAt: "2026-09-12 11:22:45",
    title: "体調不良を伝える",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQC8e54QZ5fbRb08kHiG4gj6ARpchusyyK_Qfy0kQ2sa_u0?e=0RKvAf",
    grades: ["全共通"],
    subjects: ["日常会話"],
    unitKeyword: "どこがいたい",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "日常の中で、体調不良を伝える文章の練習です。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "保健室や先生に「あたまが いたいです」「おなかが いたいです」と伝える場面を想定すると実践的です。",
  },
  {
    id: 2,
    registeredAt: "2026-09-12 11:34:15",
    title: "五十音図　平仮名　A",
    url: "https://www.icloud.com/keynote/077ilvfNCxKcCGoIkwhlvst1Q",
    grades: ["全共通"],
    subjects: ["国語・日本語"],
    unitKeyword: "平仮名　ひらがな",
    level: "初級",
    formats: ["Keynote"],
    summary: "五十音図",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "導入初期の「読む・指さす」確認用。自分の名前や好きな食べ物の文字探しにつなげやすい構成です。",
  },
  {
    id: 3,
    registeredAt: "2026-09-12 11:38:27",
    title: "ことばさがし",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQAm17bjezEQQbgqcrN1MWbcAfnZftyCYdfn9ApfbJkcmcU?e=WDi86P",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "ことばさがし",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "楽しみながら言葉を探します。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "文字の並びへの注意力を育てるウォームアップに最適。見つけた言葉を声に出して読んでもらいましょう。",
  },
  {
    id: 4,
    registeredAt: "2026-09-12 11:39:58",
    title: "おかし・かいもの",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQAxemj1vSlUQJk9zAxWFrZ6AX6cwiP5g5HXkPt8upOKmQI?e=G4jOnu",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["日常会話"],
    unitKeyword: "買い物のフレーズ",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "買い物のフレーズを学びます。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "「これ ください」「いくら ですか」など、お店ごっこやロールプレイに展開しやすいテーマです。",
  },
  {
    id: 5,
    registeredAt: "2026-09-12 11:41:11",
    title: "体・顔・手",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQChUfY13thtQItZdLxJqx7aAQm_trO-Vs32zHeXEB9aCWo?e=ce9xWg",
    grades: ["小学校低学年"],
    subjects: ["日常会話"],
    unitKeyword: "体・顔・手",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "体・顔・手の名前",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "自分の体や絵を指さしながら発話できるため、発語が少ない初級初期にも取り組みやすい語彙です。",
  },
  {
    id: 6,
    registeredAt: "2026-09-12 11:42:44",
    title: "色・形の名前",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQDS0FWz3_umSIINFAw_Vd4xAeWfsT1TpT-Kq86yAswRjXI?e=6dYYln",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "色・形",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "色・形の名前を学べます。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "教室内の文房具や服の色・形と結びつけると、定着が早まります。",
  },
  {
    id: 7,
    registeredAt: "2026-09-12 11:44:07",
    title: "私は誰でしょう",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQCCQYH0f4LNSZ5YicK1k6y0AdvWtPiQ9U0CNVyr1m4ANpw?e=XgitDM",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "私は誰でしょう",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "ヒントをもとに、特徴を捉えて答えます。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "ヒントを聞き取るリスニング練習にも、子どもがヒントを出すスピーキング練習にも使えます。",
  },
  {
    id: 8,
    registeredAt: "2026-09-12 11:45:31",
    title: "果物・野菜の名前",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQAA-pp-rW67QrWZN815YC2kAVaPrjBqmHb14Nk_3ptc7uU?e=Q7IUQQ",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "果物・野菜",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "名前や、大きさの比較、カレーの作り方",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "語彙だけでなく「大きい・小さい」の比較やカレーの具材など、会話や文化紹介へ広げられます。",
  },
  {
    id: 9,
    registeredAt: "2026-09-12 11:46:45",
    title: "家にあるもの",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQD0d3s4ioncTbwvrJgLoQbGAXQ7qFv7lOSAyeVg_l77Jw0?e=EhxK1w",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "家にあるもの",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "家にあるものや文章を学べます",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "家庭生活と結びつく語彙。「〜が あります」などの文型練習とも相性が良いです。",
  },
  {
    id: 10,
    registeredAt: "2026-09-12 11:48:15",
    title: "まちがいさがし",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQCrFfeQNAU_SIGA9n4n_SsuAUIdVlJetQjxVqHNYAZGKQE?e=DJlNGu",
    grades: ["小学校低学年"],
    subjects: ["アクティビティ"],
    unitKeyword: "まちがいさがし",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "キーワードをもとにどこがちがうか説明します。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "「ちがいます」「〜が ないです」「色や数が ちがいます」など、違いを説明する練習になります。",
  },
  {
    id: 11,
    registeredAt: "2026-09-12 11:49:32",
    title: "動物の名前",
    url: "https://1drv.ms/p/c/d7f266504451da25/IQCdafNPJydDTpOC0Hjl_vFRAeXgphdyt-ZrXeQ-nK9-AYo?e=qqZVVI",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "動物の名前",
    level: "初級",
    formats: ["PowerPoint"],
    summary: "動物の名前や鳴き声を学べます。",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "日本語の擬声語・鳴き声（わんわん、にゃーにゃー等）は母語との違いが面白く、楽しく覚えられます。",
  },
  {
    id: 12,
    registeredAt: "2026-10-08 15:06:51",
    title: "紙飛行機の作り方",
    url: "https://docs.google.com/presentation/d/1buJ3T4Zjmgn-DDOyk2VrzpyAtaF6jLRQ/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["アクティビティ"],
    unitKeyword: "折り紙",
    level: "初級",
    formats: ["Google スライド"],
    summary: "紙飛行機の作り方",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "手を動かしながら「おる」「まげる」「ひらく」などの動作表現を自然に体験できます。",
  },
  {
    id: 13,
    registeredAt: "2026-10-08 15:21:40",
    title: "「だから・しかし」",
    url: "https://docs.google.com/presentation/d/11U45zEyyTyMOd7jlaP8Gz6JXxnr7Vgkh/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "接続詞",
    level: "初級",
    formats: ["Google スライド"],
    summary:
      "簡単な接続詞のスライドです。最後の「文をつくろう」は、すべての文を１から作ってもいいですし、接続詞の後ろの部分を、次の文の前の部分に持ってきて、文を作っても面白いと思います。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "理由・結果や逆接のつながりを視覚的に整理でき、後半の文つなぎアレンジで思考も広がります。",
  },
  {
    id: 14,
    registeredAt: "2026-10-08 15:23:08",
    title: "買物ロールプレイ",
    url: "https://drive.google.com/file/d/1_nOTrHM536Z7EM2Suk36fNDS5tn8btom/view?usp=classroom_web&authuser=0",
    grades: ["小学校低学年"],
    subjects: ["日常会話"],
    unitKeyword: "買い物",
    level: "初級",
    formats: ["Google スライド"],
    summary: "買物ロールプレイ（どこにありますか？）",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "場所を尋ねる表現と買い物会話の組み合わせ。役割交代すると双方の表現が練習できます。",
  },
  {
    id: 15,
    registeredAt: "2026-10-08 15:24:04",
    title: "おおきい/ちいさい/おなじ",
    url: "https://docs.google.com/presentation/d/1vNamPgIF_qsc2KjfFcC5Dz5eoQQefRuMqNr99tGw_bM/edit?usp=sharing",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "比較・大きさ",
    level: "初級",
    formats: ["Google スライド"],
    summary: "おおきい/ちいさい/おなじ",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "2つのものを比べて「おなじ」に気づく体験は、算数や生活科の比較表現の土台にもなります。",
  },
  {
    id: 16,
    registeredAt: "2026-10-08 15:26:36",
    title: "あげもらい",
    url: "https://docs.google.com/presentation/d/1d3x8IgNM12DqQ5cu4c2WSJN9JShlI1gi/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "授受表現",
    level: "初級",
    formats: ["Google スライド"],
    summary: "あげもらい",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote:
      "「あげました・もらいました・くれました」を友だち向け、「いただきました・くださいました」を目上向けとして相関図で整理すると効果的。1枚目の「〇〇さん」は生徒の名前に変更して使えます。",
  },
  {
    id: 17,
    registeredAt: "2026-10-24 01:39:26",
    title: "位置の表現",
    url: "https://docs.google.com/presentation/d/1HOI5za34oOkxCnlfwwSLEC956TWPCvou/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "上下左右",
    level: "初級",
    formats: ["Google スライド"],
    summary: "ものの場所を指すときに便利な表現を練習",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "上・下・左・右・中・前・後ろなどの位置関係を、教室の物やイラストで繰り返し確認しましょう。",
  },
  {
    id: 18,
    registeredAt: "2026-10-24 01:41:04",
    title: "形容詞",
    url: "https://docs.google.com/presentation/d/1kZir9k3nlLv7KobCkW8qXPALq9ebjh81/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "形容詞",
    level: "初級",
    formats: ["Google スライド"],
    summary:
      "形容詞を対比して練習するときに使っていました。形容詞をつかって自由に文をつくってもらうと発話が多くなり効果的です。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "反対・対比のペアで押さえたあと、子ども自身の感想や身近なもので自由に文を作ってもらうと発話が増えます。",
  },
  {
    id: 19,
    registeredAt: "2026-10-24 01:42:23",
    title: "しましょうか",
    url: "https://docs.google.com/presentation/d/1hB94wAyvhK0vPm97NXs0AFQ7y8Nft_Sk/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "申し出・依頼",
    level: "初級",
    formats: ["Google スライド"],
    summary: "練習することで、困っている人に声をかけてあげることができるようになります。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote:
      "後半に応答表現あり。断るときの表現は、相手に失礼にならないよう「だいじょうぶです」を丁寧に伝えると安心です。",
  },
  {
    id: 20,
    registeredAt: "2026-10-24 01:43:52",
    title: "ことわざ・慣用句",
    url: "https://docs.google.com/presentation/d/1M8ZqwbJrUppJ89ZhlwEczzNmW47vInRS/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "ことわざ・慣用句",
    level: "初級",
    formats: ["Google スライド"],
    summary:
      "日本で有名なことわざや慣用句を穴埋め問題にしているものです。ことわざや慣用句の意味を伝える際、英語での説明もプラスでできると、理解しやすくなると思います！",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote:
      "【】の答えはスライドのノート欄に記載。英語での意味補足を加えたり、海外の似たことわざを教えてもらったりすると交流にもなります。",
  },
  {
    id: 21,
    registeredAt: "2026-10-24 01:45:36",
    title: "います・あります",
    url: "https://docs.google.com/presentation/d/1N-U0hPxMC97IBsoNlC1xuHykyXK7uK4L/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "存在表現",
    level: "初級",
    formats: ["Google スライド"],
    summary: "いる・ある　の概念を学習するための資料です。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "生き物・動くものは「います」、物・場所にあるものは「あります」という区別を視覚的に整理します。",
  },
  {
    id: 22,
    registeredAt: "2026-10-24 01:46:36",
    title: "わたしは〇〇がわかります",
    url: "https://docs.google.com/presentation/d/1ltMDZk3f8dbrfy_vrFrbZR4Zg2yR9YyE/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "程度副詞・理解",
    level: "初級",
    formats: ["Google スライド"],
    summary: "わかります　わかりません　に加えて程度を表現できるようになります。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "「よく・だいたい・すこし・あまり・ぜんぜん」などの程度表現を添えて、自分の理解度を伝えられるようにします。",
  },
  {
    id: 23,
    registeredAt: "2026-10-24 01:48:16",
    title: "簡単な時間と動作の言い方",
    url: "https://docs.google.com/presentation/d/1Zkp1NYIRp3HvRWV5c-EBTjhvTzGHKmNa/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "時間・動作",
    level: "初級",
    formats: ["Google スライド"],
    summary: "〇時に/〇時から〇時まで/〇〇をします/みます　を言えるようになるように作りました。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "1日のスケジュールや学校の時間割とつなげると、「何時に何をするか」が生活と結びつきやすくなります。",
  },
  {
    id: 24,
    registeredAt: "2026-10-24 01:49:40",
    title: "アナログ時計の読み方",
    url: "https://docs.google.com/presentation/d/1Zkp1NYIRp3HvRWV5c-EBTjhvTzGHKmNa/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["日常会話"],
    unitKeyword: "時計",
    level: "初級",
    formats: ["Google スライド"],
    summary: "アナログ時計のよみかたの練習教材です",
    usageStatus: ["そのまま利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "短い針（じ）と長い針（ふん・ぷん）の読み方を丁寧に確認し、休み時間や下校時刻の練習に活用できます。",
  },
  {
    id: 25,
    registeredAt: "2026-10-24 01:50:47",
    title: "お金の数え方（回答隠しバージョン）",
    url: "https://docs.google.com/presentation/d/1eoO5DVQW2HWq8Vww8MAG-2TbpQ37ljqT/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["日常会話"],
    unitKeyword: "お金",
    level: "初級",
    formats: ["Google スライド"],
    summary: "前回アップした教材をもとに、よりクイズ感を出すため回答を隠したバージョンを作成いたしました。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "クイズ形式でテンポよく進められるため、復習や授業の終盤の盛り上げにも向いています。",
  },
  {
    id: 26,
    registeredAt: "2026-10-24 01:51:49",
    title: "お金の数え方",
    url: "https://docs.google.com/presentation/d/10UliG7jOM9yi9qtK6dTR2HJZtk9hwoVc/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年"],
    subjects: ["日常会話"],
    unitKeyword: "お金",
    level: "初級",
    formats: ["Google スライド"],
    summary: "お金の数え方について、読み方と練習問題を作りました。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "「えん」「ひゃくえん」「せんえん」などの硬貨・紙幣の呼び方と練習問題を段階的に扱えます。",
  },
  {
    id: 27,
    registeredAt: "2026-10-24 01:52:43",
    title: "道案内",
    url: "https://docs.google.com/presentation/d/1IXQPTsEjWUB6AIvCcRhspYwdcuH1O0qB/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "道案内",
    level: "初級",
    formats: ["Google スライド"],
    summary: "道案内の語彙用の資料を作成しました。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "「まっすぐ」「みぎ」「ひだり」「まがる」などの語彙を押さえたあと、簡単な地図で案内ごっこができます。",
  },
  {
    id: 28,
    registeredAt: "2026-10-24 01:53:53",
    title: "フルーツの名前",
    url: "https://docs.google.com/presentation/d/1rEHSPL2gKfqzvX5S6aIUN6gfSRvtt5HS/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "食べ物",
    level: "初級",
    formats: ["Google スライド"],
    summary: "①フルーツの名前②数の数え方③味の名前④フルーツクイズ⑤季節のフルーツ",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "名前だけでなく「〜こ」の数え方や味、クイズ、季節の果物まで1つで多角的に展開できる構成です。",
  },
  {
    id: 29,
    registeredAt: "2026-10-24 01:55:54",
    title: "季節・秋",
    url: "https://docs.google.com/presentation/d/1-fRiq2JIpU_4InWRTfAIf8RWA4bNTrXP/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "季節",
    level: "初級",
    formats: ["Google スライド"],
    summary: "秋についての教材を作ってみました。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "中国の子どもには「さんま」と「ぎんなん」を漢字で書くと伝わったという実践メモあり。背景に合わせた表記工夫が有効です。",
  },
  {
    id: 30,
    registeredAt: "2026-10-24 01:57:28",
    title: "日常表現",
    url: "https://docs.google.com/presentation/d/1CJvQqlZ0bW4wHUxcYLqIv35Hhla2CQSy/edit?usp=sharing&ouid=102720312461474016226&rtpof=true&sd=true",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "生活習慣・動作",
    level: "初級",
    formats: ["Google スライド"],
    summary: "おきる、ねる　などの日常表現を学べます。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "英語と日本語をつなげるゲームをしてから文を作る練習をすると、アウトプットがスムーズになります。",
  },
  {
    id: 31,
    registeredAt: "2026-10-24 02:01:40",
    title: "同じ音の言葉　小学校高学年",
    url: "https://drive.google.com/file/d/1w6BwbVCN8qhTcLFHBVwg5_9szmVXIEWZ/view?usp=classroom_web&authuser=0",
    grades: ["小学校高学年"],
    subjects: ["国語・日本語"],
    unitKeyword: "同音異義語",
    level: "初級",
    formats: ["PowerPoint", "Google スライド"],
    summary: "同じ音でも違う意味の持った言葉の練習です。（測る・計る・図るなど）",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "スライド上の四角形で隠せる仕組み。少し難しめですが、高学年の語彙・表現の幅を広げるのに役立ちます。",
  },
  {
    id: 32,
    registeredAt: "2026-10-24 02:03:00",
    title: "助詞「に」「（手段）で」",
    url: "https://drive.google.com/file/d/1DJZcYNQwhyuU2sye0G2ax0ae2ScouSNU/view?usp=classroom_web&authuser=0",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "助詞",
    level: "初級",
    formats: ["Google スライド"],
    summary: "助詞の「に」と「（手段）で」についての教材です。「に」は「行く」を使って説明しています。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote: "家の周辺施設→「〜に行く」→乗り物→「乗り物で場所に行く」→「〜で〜する」と段階的に積み上げられる構成です。",
  },
  {
    id: 33,
    registeredAt: "2026-10-24 02:04:05",
    title: "食べ物の味",
    url: "https://drive.google.com/file/d/1jwjQa6ONeDqiv4j382ujye6341y8qfoJ/view?usp=classroom_web&authuser=0",
    grades: ["小学校低学年", "小学校高学年"],
    subjects: ["国語・日本語", "日常会話"],
    unitKeyword: "味覚・否定表現",
    level: "初級",
    formats: ["PowerPoint", "Google スライド"],
    summary: "食べ物の味（辛い、苦い、甘い、酸っぱい）についての教材です。",
    usageStatus: ["そのまま利用可", "一部変更して利用可"],
    copyrightNote: "自作素材のみ",
    teacherNote:
      "韓国人の子どもに合わせて親しみやすい食べ物を選んだ実践例あり。子どものルーツに合わせて食べ物の例を調整するとより伝わりやすくなります。",
  },
];

interface KanaCard {
  kana: string;
  romaji: string;
  word: string;
  wordReading: string;
  wordMeaning: string;
  hint: string;
}

const KANA_CARDS: KanaCard[] = [
  { kana: "あ", romaji: "a", word: "あさ", wordReading: "あさ", wordMeaning: "朝 / morning", hint: "おひさまが のぼる じかん" },
  { kana: "い", romaji: "i", word: "いぬ", wordReading: "いぬ", wordMeaning: "犬 / dog", hint: "わんわん なく どうぶつ" },
  { kana: "う", romaji: "u", word: "うみ", wordReading: "うみ", wordMeaning: "海 / sea", hint: "みずが たくさん ある ところ" },
  { kana: "え", romaji: "e", word: "えき", wordReading: "えき", wordMeaning: "駅 / station", hint: "でんしゃに のる ばしょ" },
  { kana: "お", romaji: "o", word: "おちゃ", wordReading: "おちゃ", wordMeaning: "お茶 / tea", hint: "あたたかい あるいは つめたい のみもの" },
  { kana: "か", romaji: "ka", word: "かばん", wordReading: "かばん", wordMeaning: "かばん / bag", hint: "ほんや ふでばこを いれる もの" },
  { kana: "き", romaji: "ki", word: "きいろ", wordReading: "きいろ", wordMeaning: "黄色 / yellow", hint: "バナナや ひまわりの いろ" },
  { kana: "く", romaji: "ku", word: "くつ", wordReading: "くつ", wordMeaning: "くつ / shoes", hint: "そとを あるくとき はく もの" },
  { kana: "け", romaji: "ke", word: "けしき", wordReading: "けしき", wordMeaning: "景色 / scenery", hint: "やまや まちの みえる ようす" },
  { kana: "こ", romaji: "ko", word: "こども", wordReading: "こども", wordMeaning: "子ども / child", hint: "がっこうに いく ひと" },
  { kana: "さ", romaji: "sa", word: "さくら", wordReading: "さくら", wordMeaning: "桜 / cherry blossom", hint: "はるに さく きれいな はな" },
  { kana: "す", romaji: "su", word: "すいか", wordReading: "すいか", wordMeaning: "すいか / watermelon", hint: "なつの おおきい くだもの" },
  { kana: "た", romaji: "ta", word: "たまご", wordReading: "たまご", wordMeaning: "たまご / egg", hint: "とりや りょうりで つかう もの" },
  { kana: "と", romaji: "to", word: "とけい", wordReading: "とけい", wordMeaning: "時計 / clock", hint: "じかんを みる もの" },
  { kana: "な", romaji: "na", word: "なつ", wordReading: "なつ", wordMeaning: "夏 / summer", hint: "あつい きせつ" },
  { kana: "は", romaji: "ha", word: "はな", wordReading: "はな", wordMeaning: "花 / flower", hint: "きれい に さく もの" },
  { kana: "み", romaji: "mi", word: "みず", wordReading: "みず", wordMeaning: "水 / water", hint: "のむ ために たいせつな もの" },
  { kana: "や", romaji: "ya", word: "やま", wordReading: "やま", wordMeaning: "山 / mountain", hint: "たかい ところ" },
];

interface HealthPhrase {
  id: string;
  bodyPart: string;
  bodyReading: string;
  phrase: string;
  furiganaPhrase: string;
  english: string;
  situation: string;
}

const HEALTH_PHRASES: HealthPhrase[] = [
  {
    id: "head",
    bodyPart: "頭",
    bodyReading: "あたま",
    phrase: "あたまが いたいです。",
    furiganaPhrase: "あたまが いたいです。",
    english: "My head hurts.",
    situation: "勉強や外あそびのあと、頭がいたいとき",
  },
  {
    id: "stomach",
    bodyPart: "おなか",
    bodyReading: "おなか",
    phrase: "おなかが いたいです。",
    furiganaPhrase: "おなかが いたいです。",
    english: "My stomach hurts.",
    situation: "給食のあとや、冷えたときに先生へ伝えるとき",
  },
  {
    id: "throat",
    bodyPart: "のど",
    bodyReading: "のど",
    phrase: "のどが いたいです。",
    furiganaPhrase: "のどが いたいです。",
    english: "My throat hurts.",
    situation: "声がだしにくいときや、せきがでるとき",
  },
  {
    id: "fever",
    bodyPart: "熱",
    bodyReading: "ねつ",
    phrase: "ねつが あるかもしれません。",
    furiganaPhrase: "ねつが あるかもしれません。",
    english: "I might have a fever.",
    situation: "体がぽかぽかして、だるいとき",
  },
];

interface ShopItem {
  id: string;
  name: string;
  reading: string;
  price: number;
  priceText: string;
  emoji: string;
}

const SHOP_ITEMS: ShopItem[] = [
  { id: "apple", name: "りんご", reading: "りんご", price: 120, priceText: "120円（ひゃくにじゅうえん）", emoji: "🍎" },
  { id: "cookie", name: "クッキー", reading: "くっきー", price: 180, priceText: "180円（ひゃくはちじゅうえん）", emoji: "🍪" },
  { id: "juice", name: "ジュース", reading: "じゅーす", price: 150, priceText: "150円（ひゃくごじゅうえん）", emoji: "🧃" },
  { id: "melon", name: "メロンパン", reading: "めろんぱん", price: 200, priceText: "200円（にひゃくえん）", emoji: "🥐" },
];

interface PositionItem {
  id: string;
  label: string;
  reading: string;
  sentence: string;
  english: string;
  targetBox: "top" | "bottom" | "left" | "right" | "center";
}

const POSITION_ITEMS: PositionItem[] = [
  {
    id: "top",
    label: "うえ",
    reading: "うえ",
    sentence: "ほしが いちばん うえに あります。",
    english: "The star is at the very top.",
    targetBox: "top",
  },
  {
    id: "bottom",
    label: "した",
    reading: "した",
    sentence: "くつが いちばん したに あります。",
    english: "The shoes are at the very bottom.",
    targetBox: "bottom",
  },
  {
    id: "left",
    label: "ひだり",
    reading: "ひだり",
    sentence: "りんごが ひだりに あります。",
    english: "The apple is on the left.",
    targetBox: "left",
  },
  {
    id: "right",
    label: "みぎ",
    reading: "みぎ",
    sentence: "ほんが みぎに あります。",
    english: "The book is on the right.",
    targetBox: "right",
  },
];

interface TasteQuizItem {
  id: string;
  food: string;
  reading: string;
  emoji: string;
  taste: "あまい" | "すっぱい" | "からい" | "にがい";
  sentence: string;
  negativeExample: string;
}

const TASTE_ITEMS: TasteQuizItem[] = [
  {
    id: "ichigo",
    food: "いちご",
    reading: "いちご",
    emoji: "🍓",
    taste: "あまい",
    sentence: "いちごは あまいです。",
    negativeExample: "いちごは からくないです。",
  },
  {
    id: "lemon",
    food: "レモン",
    reading: "れもん",
    emoji: "🍋",
    taste: "すっぱい",
    sentence: "レモンは すっぱいです。",
    negativeExample: "レモンは あまくないです。",
  },
  {
    id: "curry",
    food: "からい カレー",
    reading: "からい かれー",
    emoji: "🍛",
    taste: "からい",
    sentence: "この カレーは からいです。",
    negativeExample: "この カレーは にがくないです。",
  },
  {
    id: "goya",
    food: "ゴーヤ",
    reading: "ごーや",
    emoji: "🥒",
    taste: "にがい",
    sentence: "ゴーヤは にがいです。",
    negativeExample: "ゴーヤは あまくないです。",
  },
];

interface WhoAmIQuestion {
  id: number;
  hints: string[];
  choices: string[];
  answer: string;
  explanation: string;
}

const WHO_AM_I_QUESTIONS: WhoAmIQuestion[] = [
  {
    id: 1,
    hints: [
      "ヒント1：あかい いろや あおい いろが あります。",
      "ヒント2：かみのけや ぴかぴかの お星さまを かくときにも つかいます。",
      "ヒント3：ふでばこの なかに よく はいっています。",
    ],
    choices: ["くれよん", "とけい", "りんご", "かさ"],
    answer: "くれよん",
    explanation: "色（いろ）をぬる どうぐ「くれよん」でした！",
  },
  {
    id: 2,
    hints: [
      "ヒント1：あめに ひに よく つかいます。",
      "ヒント2：ひらくと おおきな やねのように なります。",
      "ヒント3：ぬれないように じぶんを まもって くれます。",
    ],
    choices: ["かさ", "いす", "バナナ", "でんしゃ"],
    answer: "かさ",
    explanation: "あめの ひに たいせつな「かさ」でした！",
  },
  {
    id: 3,
    hints: [
      "ヒント1：ながい はりと みじかい はりが あります。",
      "ヒント2：いま なんじ かな？ と みるときに つかいます。",
      "ヒント3：きょうしつの かべや うでにも あります。",
    ],
    choices: ["とけい", "おかし", "いぬ", "ほし"],
    answer: "とけい",
    explanation: "じかんを おしえてくれる「とけい」でした！",
  },
];

interface HomophoneQuestion {
  id: number;
  reading: string;
  sentence: string;
  choices: { kanji: string; meaning: string }[];
  answerKanji: string;
}

const HOMOPHONE_QUESTIONS: HomophoneQuestion[] = [
  {
    id: 1,
    reading: "はかる",
    sentence: "たいじゅうけいで じぶんの おもさを（　　）。",
    choices: [
      { kanji: "測る", meaning: "重さ・長さ・時間などを調べる" },
      { kanji: "計る", meaning: "時計や時間・量をはかる" },
      { kanji: "図る", meaning: "計画や工夫をめぐらす・成功させる" },
    ],
    answerKanji: "測る",
  },
  {
    id: 2,
    reading: "はかる",
    sentence: "5ぷんかんの じかんを ストップウォッチで（　　）。",
    choices: [
      { kanji: "測る", meaning: "長さ・深さ・重さなどをはかる" },
      { kanji: "計る", meaning: "時間・温度・分量などをはかる" },
      { kanji: "図る", meaning: "物事の実現や解決を工夫する" },
    ],
    answerKanji: "計る",
  },
  {
    id: 3,
    reading: "はかる",
    sentence: "みんなが わかりやすく なるように れんしゅうの くふうを（　　）。",
    choices: [
      { kanji: "測る", meaning: "寸法や数量を調べる" },
      { kanji: "計る", meaning: "時間や目盛りを測る" },
      { kanji: "図る", meaning: "目的を達成するために工夫・計画する" },
    ],
    answerKanji: "図る",
  },
];

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  } catch {
    // 音声合成非対応環境でも安全に継続
  }
}

export default function App() {
  // 画面モード: 教材カタログ / 子どもミニ学習 / 先生ワークベンチ
  const [activeTab, setActiveTab] = useState<"catalog" | "kids" | "teacher">("catalog");

  // カタログ絞り込みステート
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState<string>("すべて");
  const [selectedSubject, setSelectedSubject] = useState<string>("すべて");
  const [selectedFormat, setSelectedFormat] = useState<string>("すべて");
  const [editableOnly, setEditableOnly] = useState<boolean>(false);
  const [bookmarksOnly, setBookmarksOnly] = useState<boolean>(false);

  // ブックマーク（今日の授業セット用）
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([1, 12, 16, 20]);

  // 子どもミニ学習共通ステート
  const [kidsModule, setKidsModule] = useState<
    "kana" | "health" | "shop" | "position" | "taste" | "whoami" | "homophone"
  >("kana");
  const [showFurigana, setShowFurigana] = useState<boolean>(true);
  const [starsCount, setStarsCount] = useState<number>(3);
  const [completedModules, setCompletedModules] = useState<string[]>([]);

  // 1. ひらがなカード
  const [kanaIndex, setKanaIndex] = useState<number>(0);
  const [showKanaHint, setShowKanaHint] = useState<boolean>(false);

  // 2. 体調不良を伝える
  const [selectedHealth, setSelectedHealth] = useState<HealthPhrase>(HEALTH_PHRASES[0]);
  const [showHealthEnglish, setShowHealthEnglish] = useState<boolean>(true);

  // 3. おかし・かいもの
  const [selectedShopItem, setSelectedShopItem] = useState<ShopItem>(SHOP_ITEMS[0]);
  const [shopStep, setShopStep] = useState<"ask" | "tellPrice" | "buy">("ask");

  // 4. 位置の表現（うえ・した・ひだり・みぎ）
  const [positionIndex, setPositionIndex] = useState<number>(0);
  const [positionFeedback, setPositionFeedback] = useState<string>("");

  // 5. 食べ物の味（あまい・すっぱい・からい・にがい）
  const [tasteIndex, setTasteIndex] = useState<number>(0);
  const [tasteChoice, setTasteChoice] = useState<string>("");

  // 6. 私は誰でしょう
  const [whoIndex, setWhoIndex] = useState<number>(0);
  const [revealedHints, setRevealedHints] = useState<number>(1);
  const [whoAnswerResult, setWhoAnswerResult] = useState<"idle" | "correct" | "wrong">("idle");

  // 7. 同じ音の言葉（はかる：測る・計る・図る）
  const [homoIndex, setHomoIndex] = useState<number>(0);
  const [homoSelected, setHomoSelected] = useState<string>("");

  // 先生ワークベンチステート
  const [lessonTitle, setLessonTitle] = useState<string>("初級・日常会話と表現（15分ミニ活動）");
  const [lessonTargetNote, setLessonTargetNote] = useState<string>(
    "小学校低学年〜高学年（初級）。母語や得意な表現を活かしながら、声に出して伝える楽しさを味わう。"
  );
  const [copiedId, setCopiedId] = useState<string>("");

  // 教材登録下書きジェネレーターステート
  const [draftTitle, setDraftTitle] = useState<string>("");
  const [draftUrl, setDraftUrl] = useState<string>("https://docs.google.com/presentation/d/");
  const [draftGrade, setDraftGrade] = useState<string>("小学校低学年, 小学校高学年");
  const [draftSubject, setDraftSubject] = useState<string>("国語・日本語");
  const [draftKeyword, setDraftKeyword] = useState<string>("");
  const [draftFormat, setDraftFormat] = useState<string>("Google スライド");
  const [draftSummary, setDraftSummary] = useState<string>("");
  const [draftUsage, setDraftUsage] = useState<string>("そのまま利用可, 一部変更して利用可");
  const [draftMemo, setDraftMemo] = useState<string>("");

  const awardStar = (moduleKey: string) => {
    setStarsCount((prev) => prev + 1);
    setCompletedModules((prev) => (prev.includes(moduleKey) ? prev : [...prev, moduleKey]));
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(""), 1800);
    } catch {
      setCopiedId(key);
      setTimeout(() => setCopiedId(""), 1800);
    }
  };

  // 33件データの集計統計
  const stats = useMemo(() => {
    const total = MATERIALS_DATA.length;
    const lowGrade = MATERIALS_DATA.filter((m) => m.grades.includes("小学校低学年")).length;
    const highGrade = MATERIALS_DATA.filter((m) => m.grades.includes("小学校高学年")).length;
    const allGrade = MATERIALS_DATA.filter((m) => m.grades.includes("全共通")).length;

    const kokugo = MATERIALS_DATA.filter((m) => m.subjects.includes("国語・日本語")).length;
    const kaiwa = MATERIALS_DATA.filter((m) => m.subjects.includes("日常会話")).length;
    const activity = MATERIALS_DATA.filter((m) => m.subjects.includes("アクティビティ")).length;

    const gSlide = MATERIALS_DATA.filter((m) => m.formats.includes("Google スライド")).length;
    const ppt = MATERIALS_DATA.filter((m) => m.formats.includes("PowerPoint")).length;
    const keynote = MATERIALS_DATA.filter((m) => m.formats.includes("Keynote")).length;

    const editableCount = MATERIALS_DATA.filter((m) =>
      m.usageStatus.includes("一部変更して利用可")
    ).length;

    return {
      total,
      lowGrade,
      highGrade,
      allGrade,
      kokugo,
      kaiwa,
      activity,
      gSlide,
      ppt,
      keynote,
      editableCount,
    };
  }, []);

  // 絞り込み済み教材一覧
  const filteredMaterials = useMemo(() => {
    return MATERIALS_DATA.filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.unitKeyword.toLowerCase().includes(q) ||
        (item.teacherNote && item.teacherNote.toLowerCase().includes(q));

      const matchesGrade =
        selectedGrade === "すべて" || item.grades.includes(selectedGrade as GradeCategory);

      const matchesSubject =
        selectedSubject === "すべて" || item.subjects.includes(selectedSubject as SubjectCategory);

      const matchesFormat =
        selectedFormat === "すべて" || item.formats.includes(selectedFormat as FormatCategory);

      const matchesEditable =
        !editableOnly || item.usageStatus.includes("一部変更して利用可");

      const matchesBookmark = !bookmarksOnly || bookmarkedIds.includes(item.id);

      return (
        matchesQuery &&
        matchesGrade &&
        matchesSubject &&
        matchesFormat &&
        matchesEditable &&
        matchesBookmark
      );
    });
  }, [
    searchQuery,
    selectedGrade,
    selectedSubject,
    selectedFormat,
    editableOnly,
    bookmarksOnly,
    bookmarkedIds,
  ]);

  const bookmarkedMaterials = useMemo(
    () => MATERIALS_DATA.filter((m) => bookmarkedIds.includes(m.id)),
    [bookmarkedIds]
  );

  useEffect(() => {
    setPositionFeedback("");
  }, [positionIndex]);

  useEffect(() => {
    setTasteChoice("");
  }, [tasteIndex]);

  useEffect(() => {
    setRevealedHints(1);
    setWhoAnswerResult("idle");
  }, [whoIndex]);

  useEffect(() => {
    setHomoSelected("");
  }, [homoIndex]);

  const currentKana = KANA_CARDS[kanaIndex];
  const currentPosition = POSITION_ITEMS[positionIndex];
  const currentTaste = TASTE_ITEMS[tasteIndex];
  const currentWho = WHO_AM_I_QUESTIONS[whoIndex];
  const currentHomo = HOMOPHONE_QUESTIONS[homoIndex];

  const generatedDraftText = useMemo(() => {
    const now = new Date().toISOString().replace("T", " ").slice(0, 19);
    return [
      `登録日時: ${now}`,
      `教材名: ${draftTitle || "（未入力）"}`,
      `教材リンク: ${draftUrl || "（未入力）"}`,
      `対象学年（複数選択可）: ${draftGrade}`,
      `教科・分野（複数選択可）: ${draftSubject}`,
      `単元・キーワード: ${draftKeyword || "（未入力）"}`,
      `日本語レベル: 初級`,
      `教材形式（複数選択可）: ${draftFormat}`,
      `教材の一行説明: ${draftSummary || "（未入力）"}`,
      `教材の状態（複数選択可能）: ${draftUsage}`,
      `著作権・公開状態：自作素材のみ`,
      `メモ・補足（任意）：${draftMemo || "（なし）"}`,
    ].join("\n");
  }, [
    draftTitle,
    draftUrl,
    draftGrade,
    draftSubject,
    draftKeyword,
    draftFormat,
    draftSummary,
    draftUsage,
    draftMemo,
  ]);

  const generatedLessonPlanText = useMemo(() => {
    const listLines =
      bookmarkedMaterials.length > 0
        ? bookmarkedMaterials.map(
            (m, idx) =>
              `${idx + 1}. ${m.title}（${m.grades.join("/")}・${m.subjects.join("/")}）
   ねらい：${m.summary}${
                m.teacherNote ? `
   授業のヒント：${m.teacherNote}` : ""
              }`
          )
        : ["（今日の授業セットに教材が選択されていません）"];

    return [
      `【みなとGlocal 授業メモ】${lessonTitle}`,
      `対象・ねらい：${lessonTargetNote}`,
      `選択教材（${bookmarkedMaterials.length}件）：`,
      ...listLines,
    ].join("\n");

");
  }, [lessonTitle, lessonTargetNote, bookmarkedMaterials]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-amber-50/40 to-emerald-50/50 text-slate-800">
      {/* ヘッダー */}
      <header className="sticky top-0 z-20 border-b border-sky-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900">
                  みなとGlocal 教材＆まなびスタジオ
                </h1>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  全{stats.total}件収録
                </span>
              </div>
              <p className="text-xs text-slate-500">
                教材カタログ・子ども向け7種ミニ学習・先生向けワークベンチ（拡張版）
              </p>
            </div>
          </div>

          {/* ナビゲーションタブ */}
          <nav className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("catalog")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                activeTab === "catalog"
                  ? "bg-white text-sky-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              教材カタログ
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("kids")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                activeTab === "kids"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              子どもミニ学習
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("teacher")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                activeTab === "teacher"
                  ? "bg-white text-amber-800 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Layers className="h-4 w-4" />
              先生ワークベンチ
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* ==================== 1. 教材カタログ ==================== */}
        {activeTab === "catalog" && (
          <div className="space-y-5">
            {/* 上部サマリー＆今日の授業セットバー */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-sky-100 bg-white p-4 shadow-sm md:col-span-2">
                <h2 className="text-base font-bold text-slate-900">
                  登録教材ライブラリ（全{stats.total}件・初級）
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  「そのまま利用可」だけでなく「一部変更して利用可」や指導メモも掲載しています。気になる教材は「授業セットに追加」して、先生ワークベンチで授業メモにまとめられます。
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-sky-50 px-3 py-1 font-medium text-sky-800">
                    国語・日本語：{stats.kokugo}件
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-800">
                    日常会話：{stats.kaiwa}件
                  </span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-800">
                    アクティビティ：{stats.activity}件
                  </span>
                  <span className="rounded-full bg-purple-50 px-3 py-1 font-medium text-purple-800">
                    一部変更可：{stats.editableCount}件
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      今日の授業セット
                    </span>
                    <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      {bookmarkedMaterials.length}件選択中
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-800">
                    {bookmarkedMaterials.length > 0
                      ? bookmarkedMaterials.map((m) => m.title).join(" / ")
                      : "まだ教材が選ばれていません"}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setBookmarksOnly((v) => !v)}
                    className={`flex-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                      bookmarksOnly
                        ? "bg-amber-600 text-white"
                        : "border border-amber-300 bg-white text-amber-900 hover:bg-amber-100"
                    }`}
                  >
                    {bookmarksOnly ? "選択中のみ表示中" : "選択中だけ見る"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("teacher")}
                    className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    授業メモへ
                  </button>
                </div>
              </div>
            </div>

            {/* 検索・フィルターパネル */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="grid gap-3 md:grid-cols-4">
                <div className="relative md:col-span-2">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="教材名・キーワード・説明・先生メモで検索（例：お金、時計、助詞、秋）"
                    className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    対象学年
                  </label>
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
                  >
                    <option value="すべて">すべて</option>
                    <option value="小学校低学年">小学校低学年</option>
                    <option value="小学校高学年">小学校高学年</option>
                    <option value="全共通">全共通</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-500">
                    教科・分野
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none"
                  >
                    <option value="すべて">すべて</option>
                    <option value="国語・日本語">国語・日本語</option>
                    <option value="日常会話">日常会話</option>
                    <option value="アクティビティ">アクティビティ</option>
                  </select>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Filter className="h-3.5 w-3.5" />
                    形式：
                  </span>
                  {["すべて", "Google スライド", "PowerPoint", "Keynote"].map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSelectedFormat(fmt)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        selectedFormat === fmt
                          ? "bg-sky-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={editableOnly}
                      onChange={(e) => setEditableOnly(e.target.checked)}
                      className="rounded border-slate-300 text-sky-600"
                    />
                    一部変更可のみ
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedGrade("すべて");
                      setSelectedSubject("すべて");
                      setSelectedFormat("すべて");
                      setEditableOnly(false);
                      setBookmarksOnly(false);
                    }}
                    className="text-xs font-semibold text-sky-700 hover:underline"
                  >
                    条件をリセット
                  </button>
                </div>
              </div>
            </div>

            {/* 件数表示 */}
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                表示中：<strong>{filteredMaterials.length}件</strong> / 全{MATERIALS_DATA.length}件
              </span>
              <span>※外部教材リンクは元の共有先（Googleスライド / OneDrive / iCloud）へ移動します</span>
            </div>

            {/* 教材カード一覧 */}
            {filteredMaterials.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  条件に合う教材が見つかりませんでした。
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  検索ワードやフィルター条件をゆるめてお試しください。
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredMaterials.map((item) => {
                  const isBookmarked = bookmarkedIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {item.grades.map((g) => (
                              <span
                                key={g}
                                className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700"
                              >
                                {g}
                              </span>
                            ))}
                            {item.subjects.map((s) => (
                              <span
                                key={s}
                                className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700"
                              >
                                {s}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleBookmark(item.id)}
                            title={isBookmarked ? "授業セットから外す" : "授業セットに追加"}
                            className={`rounded-lg p-1.5 transition ${
                              isBookmarked
                                ? "bg-amber-100 text-amber-700"
                                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                            }`}
                          >
                            {isBookmarked ? (
                              <BookmarkCheck className="h-4 w-4" />
                            ) : (
                              <Bookmark className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        <h3 className="mt-2.5 text-base font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {item.summary}
                        </p>

                        {item.teacherNote && (
                          <div className="mt-3 rounded-xl bg-amber-50/80 p-2.5 text-xs leading-relaxed text-amber-950">
                            <span className="font-bold text-amber-800">先生メモ：</span>
                            {item.teacherNote}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-500">
                          <span>形式：{item.formats.join("・")}</span>
                          <span>
                            {item.usageStatus.includes("一部変更して利用可")
                              ? "そのまま・一部変更可"
                              : "そのまま利用可"}
                          </span>
                        </div>

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-700"
                        >
                          教材スライドを開く
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== 2. 子どもミニ学習（7種） ==================== */}
        {activeTab === "kids" && (
          <div className="space-y-5">
            {/* 子ども向けコントロールバー */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  子ども向けインタラクティブ・ミニ学習（7種類）
                </h2>
                <p className="text-xs text-slate-600">
                  初級教材のテーマをもとに、画面上でタップして遊べるミニ体験コーナーです。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFurigana((v) => !v)}
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    showFurigana
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  }`}
                >
                  {showFurigana ? (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      ふりがな：あり
                    </>
                  ) : (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      ふりがな：なし
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 text-xs font-extrabold text-amber-900">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  スター：{starsCount}こ
                </div>
              </div>
            </div>

            {/* 7モジュール選択ボタン */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "kana", label: "① ひらがなカード" },
                { id: "health", label: "② 体調不良を伝える" },
                { id: "shop", label: "③ おかし・かいもの" },
                { id: "position", label: "④ 位置（うえ・した・左右）" },
                { id: "taste", label: "⑤ 食べ物の味" },
                { id: "whoami", label: "⑥ 私は誰でしょう" },
                { id: "homophone", label: "⑦ 同じ音「はかる」" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() =>
                    setKidsModule(
                      m.id as
                        | "kana"
                        | "health"
                        | "shop"
                        | "position"
                        | "taste"
                        | "whoami"
                        | "homophone"
                    )
                  }
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    kidsModule === m.id
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* ① ひらがなカード */}
            {kidsModule === "kana" && (
              <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    ひらがなカード（{kanaIndex + 1} / {KANA_CARDS.length}）
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setKanaIndex((prev) => (prev - 1 + KANA_CARDS.length) % KANA_CARDS.length)
                      }
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold hover:bg-slate-50"
                    >
                      まえへ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setKanaIndex((prev) => (prev + 1) % KANA_CARDS.length);
                        setShowKanaHint(false);
                      }}
                      className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      つぎへ
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
                  <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-emerald-50 to-sky-50 p-8 text-center">
                    <div className="text-7xl font-black text-slate-900">{currentKana.kana}</div>
                    {showFurigana && (
                      <div className="mt-2 text-sm font-bold text-emerald-700">
                        ローマ字：{currentKana.romaji}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        speakJapanese(`${currentKana.kana}。${currentKana.word}`);
                        awardStar(`kana-${currentKana.kana}`);
                      }}
                      className="mt-4 flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-sky-700 shadow-sm ring-1 ring-sky-200 hover:bg-sky-50"
                    >
                      <Volume2 className="h-4 w-4" />
                      よみあげる（＋★）
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                      <div className="text-xs font-bold text-slate-400">ことばの例</div>
                      <div className="mt-1 text-2xl font-extrabold text-slate-900">
                        {currentKana.word}
                      </div>
                      {showFurigana && (
                        <div className="text-xs font-semibold text-slate-500">
                          {currentKana.wordMeaning}
                        </div>
                      )}
                    </div>

                    <div className="rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-800">ヒント</span>
                        <button
                          type="button"
                          onClick={() => setShowKanaHint((v) => !v)}
                          className="text-xs font-bold text-amber-700 underline"
                        >
                          {showKanaHint ? "かくす" : "ヒントを見る"}
                        </button>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-slate-700">
                        {showKanaHint ? currentKana.hint : "「ヒントを見る」をおしてね"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ② 体調不良を伝える */}
            {kidsModule === "health" && (
              <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                    体調不良を伝える練習
                  </span>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <input
                      type="checkbox"
                      checked={showHealthEnglish}
                      onChange={(e) => setShowHealthEnglish(e.target.checked)}
                    />
                    英語訳を表示
                  </label>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {HEALTH_PHRASES.map((hp) => (
                    <button
                      key={hp.id}
                      type="button"
                      onClick={() => {
                        setSelectedHealth(hp);
                        speakJapanese(hp.phrase);
                        awardStar(`health-${hp.id}`);
                      }}
                      className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                        selectedHealth.id === hp.id
                          ? "bg-sky-600 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-sky-50"
                      }`}
                    >
                      {showFurigana ? `${hp.bodyPart}（${hp.bodyReading}）` : hp.bodyPart}
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-sky-50/80 p-6">
                  <div className="text-xs font-bold text-sky-700">つたえることば</div>
                  <div className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                    {selectedHealth.phrase}
                  </div>
                  {showHealthEnglish && (
                    <div className="mt-1 text-sm font-medium text-slate-500">
                      {selectedHealth.english}
                    </div>
                  )}
                  <p className="mt-3 text-xs text-slate-600">
                    場面：{selectedHealth.situation}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakJapanese(selectedHealth.phrase)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-sky-700 shadow-sm ring-1 ring-sky-200 hover:bg-sky-100"
                  >
                    <Volume2 className="h-4 w-4" />
                    もういちど 聞く
                  </button>
                </div>
              </div>
            )}

            {/* ③ おかし・かいもの */}
            {kidsModule === "shop" && (
              <div className="rounded-3xl border border-amber-100 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  おかし・かいもの ロールプレイ
                </span>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SHOP_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedShopItem(item);
                        setShopStep("ask");
                      }}
                      className={`rounded-2xl border p-3 text-center transition ${
                        selectedShopItem.id === item.id
                          ? "border-amber-400 bg-amber-50 shadow-sm"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="text-3xl">{item.emoji}</div>
                      <div className="mt-1 text-sm font-bold text-slate-900">{item.name}</div>
                      <div className="text-xs text-slate-500">
                        {showFurigana ? item.priceText : `${item.price}円`}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-amber-50/70 p-5">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShopStep("ask");
                        speakJapanese(`${selectedShopItem.name}は いくら ですか？`);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                        shopStep === "ask"
                          ? "bg-amber-600 text-white"
                          : "bg-white text-slate-700"
                      }`}
                    >
                      1. ねだんを きく
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShopStep("tellPrice");
                        speakJapanese(`${selectedShopItem.priceText} です。`);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                        shopStep === "tellPrice"
                          ? "bg-amber-600 text-white"
                          : "bg-white text-slate-700"
                      }`}
                    >
                      2. ねだんを こたえる
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShopStep("buy");
                        speakJapanese(`${selectedShopItem.name}を ください。`);
                        awardStar(`shop-${selectedShopItem.id}`);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                        shopStep === "buy"
                          ? "bg-amber-600 text-white"
                          : "bg-white text-slate-700"
                      }`}
                    >
                      3. かう（＋★）
                    </button>
                  </div>

                  <div className="mt-4 text-xl font-black text-slate-900">
                    {shopStep === "ask" && `「${selectedShopItem.name}は いくら ですか？」`}
                    {shopStep === "tellPrice" && `「${selectedShopItem.priceText} です。」`}
                    {shopStep === "buy" && `「${selectedShopItem.name}を ください！」`}
                  </div>
                </div>
              </div>
            )}

            {/* ④ 位置の表現 */}
            {kidsModule === "position" && (
              <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
                    位置の表現（うえ・した・ひだり・みぎ）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPositionIndex((prev) => (prev + 1) % POSITION_ITEMS.length)
                    }
                    className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    つぎのもんだい
                  </button>
                </div>

                <p className="mt-4 text-lg font-extrabold text-slate-900">
                  {currentPosition.sentence}
                </p>
                {showFurigana && (
                  <p className="text-xs text-slate-500">{currentPosition.english}</p>
                )}

                <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-center">
                  <div />
                  <button
                    type="button"
                    onClick={() => {
                      if (currentPosition.targetBox === "top") {
                        setPositionFeedback("せいかい！ いちばん うえ ですね！");
                        awardStar(`pos-${currentPosition.id}`);
                      } else {
                        setPositionFeedback("ちがうばしょだよ。もういちど みてみよう！");
                      }
                    }}
                    className="rounded-xl border-2 border-indigo-200 bg-white py-5 text-sm font-bold text-indigo-800 hover:bg-indigo-50"
                  >
                    うえ
                  </button>
                  <div />

                  <button
                    type="button"
                    onClick={() => {
                      if (currentPosition.targetBox === "left") {
                        setPositionFeedback("せいかい！ ひだり ですね！");
                        awardStar(`pos-${currentPosition.id}`);
                      } else {
                        setPositionFeedback("ちがうばしょだよ。もういちど みてみよう！");
                      }
                    }}
                    className="rounded-xl border-2 border-indigo-200 bg-white py-5 text-sm font-bold text-indigo-800 hover:bg-indigo-50"
                  >
                    ひだり
                  </button>

                  <div className="flex items-center justify-center rounded-xl bg-indigo-100/70 text-xs font-bold text-indigo-900">
                    まんなか
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (currentPosition.targetBox === "right") {
                        setPositionFeedback("せいかい！ みぎ ですね！");
                        awardStar(`pos-${currentPosition.id}`);
                      } else {
                        setPositionFeedback("ちがうばしょだよ。もういちど みてみよう！");
                      }
                    }}
                    className="rounded-xl border-2 border-indigo-200 bg-white py-5 text-sm font-bold text-indigo-800 hover:bg-indigo-50"
                  >
                    みぎ
                  </button>

                  <div />
                  <button
                    type="button"
                    onClick={() => {
                      if (currentPosition.targetBox === "bottom") {
                        setPositionFeedback("せいかい！ いちばん した ですね！");
                        awardStar(`pos-${currentPosition.id}`);
                      } else {
                        setPositionFeedback("ちがうばしょだよ。もういちど みてみよう！");
                      }
                    }}
                    className="rounded-xl border-2 border-indigo-200 bg-white py-5 text-sm font-bold text-indigo-800 hover:bg-indigo-50"
                  >
                    した
                  </button>
                  <div />
                </div>

                {positionFeedback && (
                  <div className="mt-4 rounded-xl bg-indigo-50 p-3 text-sm font-bold text-indigo-900">
                    {positionFeedback}
                  </div>
                )}
              </div>
            )}

            {/* ⑤ 食べ物の味 */}
            {kidsModule === "taste" && (
              <div className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800">
                    食べ物の味（あまい・すっぱい・からい・にがい）
                  </span>
                  <button
                    type="button"
                    onClick={() => setTasteIndex((prev) => (prev + 1) % TASTE_ITEMS.length)}
                    className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    つぎのたべもの
                  </button>
                </div>

                <div className="mt-5 flex flex-col items-center rounded-2xl bg-rose-50/60 p-6 text-center">
                  <div className="text-5xl">{currentTaste.emoji}</div>
                  <div className="mt-2 text-2xl font-black text-slate-900">
                    {currentTaste.food}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    どんな 味（あじ）かな？ えらんでみよう！
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {(["あまい", "すっぱい", "からい", "にがい"] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setTasteChoice(t);
                          if (t === currentTaste.taste) {
                            speakJapanese(currentTaste.sentence);
                            awardStar(`taste-${currentTaste.id}`);
                          }
                        }}
                        className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                          tasteChoice === t
                            ? "bg-rose-600 text-white"
                            : "bg-white text-slate-800 ring-1 ring-rose-200 hover:bg-rose-100"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {tasteChoice && (
                    <div className="mt-4 rounded-xl bg-white p-4 text-sm shadow-sm">
                      {tasteChoice === currentTaste.taste ? (
                        <div className="space-y-1">
                          <div className="font-extrabold text-emerald-700">
                            せいかい！ {currentTaste.sentence}
                          </div>
                          <div className="text-xs text-slate-600">
                            ひていの れんしゅう：{currentTaste.negativeExample}
                          </div>
                        </div>
                      ) : (
                        <div className="font-bold text-rose-700">
                          「{tasteChoice}」かな？ もういちど 考えてみよう！
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ⑥ 私は誰でしょう */}
            {kidsModule === "whoami" && (
              <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
                    私は誰でしょう クイズ（{whoIndex + 1} / {WHO_AM_I_QUESTIONS.length}）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setWhoIndex((prev) => (prev + 1) % WHO_AM_I_QUESTIONS.length)
                    }
                    className="rounded-xl bg-purple-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-700"
                  >
                    つぎのクイズ
                  </button>
                </div>

                <div className="mt-4 space-y-2 rounded-2xl bg-purple-50/70 p-4">
                  {currentWho.hints.slice(0, revealedHints).map((h, i) => (
                    <p key={i} className="text-sm font-bold text-slate-800">
                      {h}
                    </p>
                  ))}
                  {revealedHints < currentWho.hints.length && (
                    <button
                      type="button"
                      onClick={() => setRevealedHints((prev) => prev + 1)}
                      className="mt-2 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-purple-700 ring-1 ring-purple-200 hover:bg-purple-100"
                    >
                      つぎのヒントを見る
                    </button>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {currentWho.choices.map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        if (ch === currentWho.answer) {
                          setWhoAnswerResult("correct");
                          speakJapanese(currentWho.explanation);
                          awardStar(`who-${currentWho.id}`);
                        } else {
                          setWhoAnswerResult("wrong");
                        }
                      }}
                      className="rounded-xl border border-purple-200 bg-white py-3 text-sm font-extrabold text-slate-900 hover:bg-purple-50"
                    >
                      {ch}
                    </button>
                  ))}
                </div>

                {whoAnswerResult === "correct" && (
                  <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-bold text-emerald-800">
                    大せいかい！ {currentWho.explanation}
                  </div>
                )}
                {whoAnswerResult === "wrong" && (
                  <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs font-bold text-amber-800">
                    ヒントを よく みて、もういちど えらんでみよう！
                  </div>
                )}
              </div>
            )}

            {/* ⑦ 同じ音の言葉（はかる） */}
            {kidsModule === "homophone" && (
              <div className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
                    同じ音の言葉「はかる」（小学校高学年・語彙）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setHomoIndex((prev) => (prev + 1) % HOMOPHONE_QUESTIONS.length)
                    }
                    className="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700"
                  >
                    つぎのもんだい
                  </button>
                </div>

                <div className="mt-4 rounded-2xl bg-teal-50/70 p-4">
                  <div className="text-xs font-bold text-teal-700">
                    読み方：{currentHomo.reading}
                  </div>
                  <p className="mt-1.5 text-lg font-extrabold text-slate-900">
                    {currentHomo.sentence}
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {currentHomo.choices.map((c) => {
                    const isPicked = homoSelected === c.kanji;
                    return (
                      <button
                        key={c.kanji}
                        type="button"
                        onClick={() => {
                          setHomoSelected(c.kanji);
                          if (c.kanji === currentHomo.answerKanji) {
                            awardStar(`homo-${currentHomo.id}-${c.kanji}`);
                          }
                        }}
                        className={`rounded-2xl border p-4 text-left transition ${
                          isPicked
                            ? "border-teal-500 bg-teal-50"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <div className="text-xl font-black text-slate-900">{c.kanji}</div>
                        <div className="mt-1 text-xs text-slate-600">{c.meaning}</div>
                      </button>
                    );
                  })}
                </div>

                {homoSelected && (
                  <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs font-bold text-slate-800">
                    {homoSelected === currentHomo.answerKanji
                      ? `せいかい！「${currentHomo.answerKanji}」が この文にあっています。`
                      : `「${homoSelected}」の意味も だいじですが、この文では「${currentHomo.answerKanji}」が ぴったりです。`}
                  </div>
                )}
              </div>
            )}

            {completedModules.length > 0 && (
              <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs font-semibold text-amber-900">
                <Award className="h-4 w-4 text-amber-600" />
                <span>体験したミニ学習：{completedModules.length}種類クリア中</span>
              </div>
            )}
          </div>
        )}

        {/* ==================== 3. 先生ワークベンチ ==================== */}
        {activeTab === "teacher" && (
          <div className="space-y-6">
            {/* 33件データカバレッジ可視化 */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-sky-600" />
                <h2 className="text-base font-bold text-slate-900">
                  登録教材（全{stats.total}件）の傾向・カバレッジ概要
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                「みなとglocal 教材」一覧の傾向をもとに、今後の教材拡充や授業準備の目安をまとめています。
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs font-bold text-slate-500">対象学年の分布</div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>小学校低学年（含む）</span>
                        <span>{stats.lowGrade}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-sky-100">
                        <div
                          className="h-2 rounded-full bg-sky-600"
                          style={{ width: `${Math.round((stats.lowGrade / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>小学校高学年（含む）</span>
                        <span>{stats.highGrade}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-sky-100">
                        <div
                          className="h-2 rounded-full bg-indigo-500"
                          style={{ width: `${Math.round((stats.highGrade / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>全共通</span>
                        <span>{stats.allGrade}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-sky-100">
                        <div
                          className="h-2 rounded-full bg-emerald-500"
                          style={{ width: `${Math.round((stats.allGrade / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs font-bold text-slate-500">教科・分野の分布</div>
                  <div className="mt-2 space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>国語・日本語</span>
                        <span>{stats.kokugo}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-emerald-100">
                        <div
                          className="h-2 rounded-full bg-emerald-600"
                          style={{ width: `${Math.round((stats.kokugo / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>日常会話</span>
                        <span>{stats.kaiwa}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-emerald-100">
                        <div
                          className="h-2 rounded-full bg-teal-500"
                          style={{ width: `${Math.round((stats.kaiwa / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <span>アクティビティ</span>
                        <span>{stats.activity}件</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-emerald-100">
                        <div
                          className="h-2 rounded-full bg-amber-500"
                          style={{ width: `${Math.round((stats.activity / stats.total) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="text-xs font-bold text-slate-500">教材形式・共有の工夫</div>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    <li>• Google スライド：{stats.gSlide}件</li>
                    <li>• PowerPoint：{stats.ppt}件</li>
                    <li>• Keynote：{stats.keynote}件</li>
                    <li>• 一部変更して利用可：{stats.editableCount}件</li>
                  </ul>
                  <div className="mt-3 rounded-lg bg-amber-50 p-2 text-[11px] text-amber-900">
                    <Lightbulb className="mr-1 inline h-3.5 w-3.5 text-amber-600" />
                    中高生向け・中級・教科学習補助の拡充余地が大きい領域です。
                  </div>
                </div>
              </div>
            </div>

            {/* 授業メモビルダー＆教材登録下書きジェネレーター */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* 授業メモビルダー */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-emerald-600" />
                    <h3 className="text-base font-bold text-slate-900">
                      授業メモビルダー（今日の授業セット連携）
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("lesson", generatedLessonPlanText)}
                    className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    {copiedId === "lesson" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        コピー完了
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        メモをコピー
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      セッション名・タイトル
                    </label>
                    <input
                      type="text"
                      value={lessonTitle}
                      onChange={(e) => setLessonTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      対象・ねらい・配慮メモ
                    </label>
                    <textarea
                      rows={2}
                      value={lessonTargetNote}
                      onChange={(e) => setLessonTargetNote(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>選択中の教材（{bookmarkedMaterials.length}件）</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab("catalog")}
                        className="text-sky-700 hover:underline"
                      >
                        カタログで選び直す
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {bookmarkedMaterials.map((m) => (
                        <span
                          key={m.id}
                          className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900"
                        >
                          {m.title}
                          <button
                            type="button"
                            onClick={() => toggleBookmark(m.id)}
                            title="はずす"
                            className="text-amber-700 hover:text-amber-950"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <pre className="max-h-60 overflow-auto rounded-xl bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">
                    {generatedLessonPlanText}
                  </pre>
                </div>
              </div>

              {/* 教材登録下書きジェネレーター */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-sky-600" />
                    <h3 className="text-base font-bold text-slate-900">
                      教材登録フォーム用 下書きジェネレーター
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText("draft", generatedDraftText)}
                    className="flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
                  >
                    {copiedId === "draft" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        コピー完了
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        下書きをコピー
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      教材名
                    </label>
                    <input
                      type="text"
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      placeholder="例：季節・ふゆ"
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      単元・キーワード
                    </label>
                    <input
                      type="text"
                      value={draftKeyword}
                      onChange={(e) => setDraftKeyword(e.target.value)}
                      placeholder="例：冬、行事、防寒"
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      対象学年
                    </label>
                    <input
                      type="text"
                      value={draftGrade}
                      onChange={(e) => setDraftGrade(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      教科・分野
                    </label>
                    <input
                      type="text"
                      value={draftSubject}
                      onChange={(e) => setDraftSubject(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      教材リンク
                    </label>
                    <input
                      type="text"
                      value={draftUrl}
                      onChange={(e) => setDraftUrl(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      教材の一行説明
                    </label>
                    <input
                      type="text"
                      value={draftSummary}
                      onChange={(e) => setDraftSummary(e.target.value)}
                      placeholder="教材のねらいや特徴を1文で入力"
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      メモ・補足（指導のコツや配慮点）
                    </label>
                    <input
                      type="text"
                      value={draftMemo}
                      onChange={(e) => setDraftMemo(e.target.value)}
                      placeholder="例：子どもの出身地域に合わせて例を変えると分かりやすいです"
                      className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>

                <pre className="mt-3 max-h-44 overflow-auto rounded-xl bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">
                  {generatedDraftText}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
