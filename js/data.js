// Données embarquées : 30 bénédictions et prières familiales
export const PRAYERS = [
  { id: 1, text: "Seigneur, bénis ce repas et nos mains qui l'ont préparé. Merci pour ce moment de partage en famille.", context: "gratitude" },
  { id: 2, text: "Merci pour le pain quotidien et la joie d'être réunis autour de cette table ce soir.", context: "gratitude" },
  { id: 3, text: "Seigneur, accorde-nous la grâce de lâcher prise sur les tracas de la journée pour savourer l'instant présent.", context: "lacher-prise" },
  { id: 4, text: "Que ce repas efface la fatigue de la journée et renouvelle notre patience et notre douceur.", context: "lacher-prise" },
  { id: 5, text: "Seigneur, bénis notre couple. Renouvelle notre complicité et notre amour au cœur du tourbillon quotidien.", context: "couple" },
  { id: 6, text: "Merci pour ton soutien dans notre vie à deux. Que ce dîner soit un havre de paix pour nous.", context: "couple" },
  { id: 7, text: "Seigneur, bénis notre bébé et veille sur notre sommeil. Donne-nous la force et la sérénité nécessaires.", context: "bebe" },
  { id: 8, text: "Protège notre foyer, Seigneur. Fais grandir nos enfants dans l'amour, la joie et la bienveillance.", context: "bebe" },
  { id: 9, text: "Pour cette journée parfois rude, merci. Donne-nous la paix pour aborder la soirée en douceur.", context: "fatigue" },
  { id: 10, text: "Quand la fatigue pèse, Seigneur, viens déposer ta douce lumière dans nos cœurs et sur nos visages.", context: "fatigue" },
  { id: 11, text: "Seigneur, bénis les fruits de la terre et ceux qui les ont cultivés, ainsi que notre belle tablée.", context: "gratitude" },
  { id: 12, text: "Une minute de silence pour dire merci pour le souffle de vie et les petits bonheurs de ce jour.", context: "gratitude" },
  { id: 13, text: "Père, aide-nous à déposer nos soucis au seuil de cette pièce pour ne garder que l'essentiel.", context: "lacher-prise" },
  { id: 14, text: "Que nos cœurs s'allègent en ce début de soirée et trouvent refuge dans ta présence.", context: "lacher-prise" },
  { id: 15, text: "Seigneur, bénis mon époux/épouse. Merci pour sa fidélité et son soutien de chaque instant.", context: "couple" },
  { id: 16, text: "Que notre amour grandisse chaque jour un peu plus, nourri par les petits riens du quotidien.", context: "couple" },
  { id: 17, text: "Seigneur, bénis notre tout-petit. Guide ses premiers pas et veille sur ses douces nuits.", context: "bebe" },
  { id: 18, text: "Que notre maison résonne toujours de rires d'enfants et de mots doux.", context: "bebe" },
  { id: 19, text: "Ce soir, la fatigue est grande mais ton amour l'est encore plus. Sois notre force.", context: "fatigue" },
  { id: 20, text: "Offre-nous le repos dont notre corps et notre esprit ont tant besoin, Seigneur.", context: "fatigue" },
  { id: 21, text: "Béni sois-tu, Seigneur, pour ce repas simple partagé dans l'harmonie et la paix.", context: "gratitude" },
  { id: 22, text: "Merci pour le toit qui nous abrite et la chaleur de notre foyer en cette soirée.", context: "gratitude" },
  { id: 23, text: "Apprends-nous à ne pas nous inquiéter du lendemain et à goûter la paix de ce soir.", context: "lacher-prise" },
  { id: 24, text: "Que nos rancœurs s'envolent et que la concorde règne à notre table.", context: "lacher-prise" },
  { id: 25, text: "À deux, nous sommes plus forts. Merci pour ton souffle sur notre mariage.", context: "couple" },
  { id: 26, text: "Seigneur, bénis nos moments de complicité silencieuse autour de ce plat chaud.", context: "couple" },
  { id: 27, text: "Bénis nos enfants, Seigneur, qu'ils grandissent en sagesse et en tendresse.", context: "bebe" },
  { id: 28, text: "Donne aux parents fatigués la patience et la tendresse nécessaire ce soir.", context: "bebe" },
  { id: 29, text: "Une pause pour souffler, un moment pour respirer. Merci pour ta grâce, Seigneur.", context: "fatigue" },
  { id: 30, text: "Que la douceur de ce dîner apaise les tensions et réchauffe nos âmes.", context: "fatigue" }
];

export const WHATSAPP_TEMPLATES = {
  mari: "Coucou mon chéri ❤️ Voici la petite bénédiction que je voulais partager avec toi ce soir pour notre dîner : \\\"{{prayer}}\\\" Bon appétit !",
  famille: "Bonsoir la famille ! Petite pensée bénie pour notre repas de ce soir : \\\"{{prayer}}\\\" Belle soirée à tous ✨",
  amies: "Coucou les mamans ! Petite bulle de douceur pour notre soirée : \\\"{{prayer}}\\\" Des bises !"
};