// 12 truyện song ngữ ngắn cho lớp 3, viết bằng câu đơn giản. Bốn truyện kể lại ngụ ngôn Ê-dốp và truyện dân gian, còn lại tự viết.
// Mỗi dòng là một đoạn văn: tiếng Anh|nghĩa. Câu hỏi: hỏi|đúng|sai|sai.
(() => {
  "use strict";
  const T = (id, hinh, ten, vi, kho, cau, hoi) => ({ id, hinh, ten, vi, kho, cau: cau.trim().split("\n").map(l => l.trim().split("|")), hoi: hoi.trim().split("\n").map(l => l.trim().split("|")) });
  window.TIENG_ANH.truyen = [
    T("red-balloon", "🎈", "The Red Balloon", "Quả bóng bay đỏ", 1, `
One sunny day, Cherry has a big red balloon. She is walking in the park and singing a happy song.|Một ngày nắng đẹp, Cherry có một quả bóng bay đỏ thật to. Bạn ấy đi trong công viên và hát một bài hát vui.
Then the wind blows, and the balloon flies up, up, up into the sky! "Oh no, my balloon!" says Cherry.|Rồi gió thổi, và quả bóng bay lên, lên, lên mãi trên trời! “Ôi không, bóng của tớ!” Cherry nói.
A little bird sees the balloon, so it flies up very fast and brings the balloon back to Cherry.|Một chú chim nhỏ nhìn thấy quả bóng, thế là chim bay vút lên và mang bóng về cho Cherry.
"Thank you, little bird! You are my friend," says Cherry, and now she is happy again.|“Cảm ơn chim nhỏ! Bạn là bạn của tớ,” Cherry nói, và giờ bạn ấy lại vui rồi.`, `
What colour is the balloon?|red|blue|green
Who brings the balloon back?|a bird|a cat|Berry`),
    T("where-is-miu", "🐱", "Where Is Miu?", "Miu ở đâu?", 1, `
Berry has a small cat, and her name is Miu. This morning, Berry can't see Miu in the house.|Berry có một con mèo nhỏ tên là Miu. Sáng nay, Berry không thấy Miu đâu trong nhà.
She looks on the bed, but Miu isn't there. Then she looks in the kitchen, but Miu isn't there, too.|Bạn ấy tìm trên giường, nhưng Miu không có ở đó. Rồi bạn ấy tìm trong bếp, nhưng cũng không thấy Miu.
It's time for school, so Berry opens her school bag, and two green eyes look up at her!|Đến giờ đi học rồi, Berry mở cặp sách ra, và hai con mắt xanh đang nhìn bạn ấy!
"Oh, Miu! You can't go to school with me!" says Berry, and Miu says, "Meow!"|“Ôi, Miu! Em không đi học với chị được đâu!” Berry nói, còn Miu kêu: “Meo!”`, `
Where is Miu?|in the school bag|on the bed|in the kitchen
What colour are Miu's eyes?|green|black|blue`),
    T("rainy-day", "🌧️", "A Rainy Day", "Một ngày mưa", 1, `
It is raining today, so Cherry and Berry can't go out. They are sitting at the window and looking at the rain.|Hôm nay trời mưa nên Cherry và Berry không ra ngoài được. Hai bạn ngồi bên cửa sổ ngắm mưa.
"What would you like to do?" asks Berry. "Let's draw a picture!" says Cherry.|“Bạn muốn làm gì?” Berry hỏi. “Mình vẽ tranh đi!” Cherry nói.
Cherry draws a yellow sun, and Berry draws a big rainbow. Then they put the pictures on the window.|Cherry vẽ ông mặt trời vàng, còn Berry vẽ cầu vồng thật to. Rồi hai bạn dán tranh lên cửa sổ.
Now the rain stops, and the girls look up at the sky. There is a big rainbow there, too!|Giờ mưa đã tạnh, hai bạn nhìn lên bầu trời. Trên đó cũng có một cầu vồng thật to!`, `
Why can't they go out?|It is raining.|It is hot.|It is dark.
What does Berry draw?|a rainbow|a sun|a cat`),
    T("lion-mouse", "🦁", "The Lion and the Mouse", "Sư tử và chuột nhắt", 2, `
A big lion is sleeping under a tree when a little mouse runs on his nose. The lion wakes up, and he is very angry!|Một con sư tử to đang ngủ dưới gốc cây thì có chú chuột nhỏ chạy trên mũi nó. Sư tử tỉnh dậy và vô cùng tức giận!
"Please let me go, and I can help you one day," says the mouse. The lion laughs, but he lets the little mouse go.|“Xin thả tôi ra, một ngày nào đó tôi sẽ giúp ông,” chuột nói. Sư tử cười, nhưng nó vẫn thả chú chuột nhỏ đi.
One day, the lion is in a net, and he can't get out. The mouse hears him, so she runs to the lion and bites the net again and again.|Một hôm, sư tử mắc vào lưới và không thoát ra được. Chuột nghe thấy liền chạy đến và cắn lưới, cắn mãi, cắn mãi.
Now the lion is free! "Thank you, my little friend," says the lion. Small friends can be big friends, too.|Giờ thì sư tử được tự do! “Cảm ơn người bạn nhỏ của ta,” sư tử nói. Bạn nhỏ cũng có thể là người bạn lớn.`, `
Who is sleeping?|the lion|the mouse|the bird
How does the mouse help?|She bites the net.|She sings a song.|She opens a door.`),
    T("tortoise-hare", "🐢", "The Rabbit and the Turtle", "Thỏ và rùa", 2, `
Rabbit is very fast, but Turtle is very slow. One morning, Rabbit laughs at Turtle and says, "Let's run to the big tree!"|Thỏ rất nhanh, còn Rùa thì rất chậm. Một buổi sáng, Thỏ cười Rùa và nói: “Mình chạy thi đến cái cây to đi!”
One, two, three, go! Rabbit runs and runs, and soon he can't see Turtle. "I can sleep now," he says, and he sleeps under a tree.|Một, hai, ba, chạy! Thỏ chạy mãi, và chẳng mấy chốc không còn thấy Rùa đâu. “Giờ mình ngủ được rồi,” nó nói rồi ngủ dưới gốc cây.
Turtle is slow, but she doesn't stop. She walks and walks, and she walks past Rabbit.|Rùa chậm nhưng không dừng lại. Rùa cứ đi, đi mãi, rồi đi qua chỗ Thỏ đang ngủ.
Rabbit wakes up and runs very fast, but it's too late, and Turtle is the winner! Slow and steady is good.|Thỏ tỉnh dậy và chạy thật nhanh, nhưng muộn mất rồi, Rùa là người thắng cuộc! Chậm mà chắc thì tốt.`, `
Who is slow?|Turtle|Rabbit|Lion
What does Rabbit do?|He sleeps.|He eats.|He swims.`),
    T("starfruit", "🍈", "The Starfruit Tree", "Cây khế", 3, `
Two brothers live in a small village. The big brother has a big house, but the little brother has only one starfruit tree.|Hai anh em sống ở một ngôi làng nhỏ. Người anh có nhà to, còn người em chỉ có một cây khế.
One day, a very big bird comes and eats the fruit. "Please don't eat my fruit," says the little brother.|Một hôm, có con chim rất lớn đến ăn khế. “Xin đừng ăn khế của tôi,” người em nói.
"I can give you gold for the fruit, so make a small bag," says the bird. The little brother makes a small bag, and the bird takes him to an island of gold.|“Ta sẽ trả vàng cho khế, hãy may một cái túi nhỏ,” chim nói. Người em may cái túi nhỏ, và chim chở anh đến một hòn đảo đầy vàng.
The big brother would like some gold, too, but he makes a very big bag. The bag is too heavy, so he falls into the sea! Don't be greedy.|Người anh cũng muốn có vàng, nhưng hắn may cái túi thật to. Cái túi nặng quá nên hắn rơi xuống biển! Đừng tham lam.`, `
What does the little brother have?|a starfruit tree|a big house|a ship
What does the bird give?|gold|milk|books`),
    T("ant-dove", "🐜", "The Ant and the Dove", "Kiến và chim bồ câu", 2, `
One hot day, a little ant goes to the river because she is thirsty. Splash! She falls into the water, and she can't swim.|Một ngày nóng nực, chú kiến nhỏ ra bờ sông vì khát nước. Tõm! Kiến rơi xuống nước mà lại không biết bơi.
A dove in the tree sees the ant, so she drops a leaf into the river. The ant climbs on the leaf and says, "Thank you, kind dove!"|Bồ câu trên cây nhìn thấy kiến nên thả một chiếc lá xuống sông. Kiến trèo lên lá và nói: “Cảm ơn bồ câu tốt bụng!”
The next day, a man comes to catch the dove, but the ant sees him and bites his foot. "Ouch!" says the man.|Hôm sau, có người đến bắt bồ câu, nhưng kiến nhìn thấy và đốt vào chân ông ta. “Ối!” ông ta kêu lên.
The dove hears him and flies away. Now the ant and the dove are very good friends.|Bồ câu nghe thấy liền bay đi. Từ đó kiến và bồ câu là đôi bạn rất thân.`, `
What does the dove drop?|a leaf|a flower|an egg
What does the ant bite?|the man's foot|the leaf|the dove`),
    T("lunch-box", "🍱", "Two Lunch Boxes", "Hai hộp cơm trưa", 2, `
It's lunchtime at school, and the children are at the table. Cherry has some rice and fish in her lunch box.|Đến giờ ăn trưa ở trường, các bạn đang ngồi bên bàn. Trong hộp cơm của Cherry có cơm và cá.
Berry opens her school bag, but there is no lunch in it! "Oh no, I'm so hungry," she says, and she is very sad.|Berry mở cặp ra, nhưng trong cặp không có cơm trưa! “Ôi không, tớ đói quá,” bạn ấy nói và rất buồn.
"Would you like some rice and fish?" asks Cherry. "Yes, please! Thank you, Cherry," says Berry, and the two friends eat together.|“Bạn ăn cơm với cá nhé?” Cherry hỏi. “Ừ, cảm ơn Cherry nhé!” Berry nói, và hai bạn cùng ăn chung.
Then Berry's mum comes with a lunch box, and there are two big cakes in it. One is for Berry, and one is for Cherry!|Lúc đó mẹ Berry mang hộp cơm đến, trong hộp có hai cái bánh thật to. Một cái cho Berry, và một cái cho Cherry!`, `
What does Cherry have?|rice and fish|bread and milk|two cakes
How many cakes are there?|two|one|three`),
    T("zoo-photo", "📸", "Say Cheese!", "Cười lên nào!", 2, `
Today the class is at the zoo, and everyone is very happy. Mr Long has a new camera and a big hat.|Hôm nay cả lớp đi vườn thú, ai cũng rất vui. Thầy Long có máy ảnh mới và đội chiếc mũ to.
"Stand here, please, and say cheese!" says Mr Long. The children stand under a tree and smile.|“Các em đứng đây và cười lên nào!” thầy Long nói. Các bạn đứng dưới gốc cây và mỉm cười.
But a monkey is swinging in the tree, and it takes Mr Long's hat! The children laugh and laugh, and then, click!|Nhưng có con khỉ đang đu trên cây, và nó lấy mất mũ của thầy Long! Các bạn cười mãi, cười mãi, và rồi, tách!
Now there is a funny photo in the classroom. You can see all the children, and you can see a monkey with a big hat!|Giờ trong lớp có một bức ảnh thật ngộ. Em có thể thấy tất cả các bạn, và thấy một con khỉ đội chiếc mũ to!`, `
What does the monkey take?|a hat|a camera|a banana
Who has a camera?|Mr Long|Ms Hoa|the monkey`),
    T("new-friend", "🏫", "The New Friend", "Người bạn mới", 1, `
There is a new girl in our class today. She sits down at a desk near the window, but she doesn't speak.|Hôm nay lớp mình có một bạn gái mới. Bạn ấy ngồi xuống chiếc bàn gần cửa sổ, nhưng không nói gì.
At break time, Berry goes to the new girl and smiles. "Hello, I'm Berry. What's your name?" she asks.|Giờ ra chơi, Berry đến chỗ bạn mới và mỉm cười. “Chào bạn, tớ là Berry. Bạn tên là gì?” bạn ấy hỏi.
"My name's Sao, and I like skipping," says the girl. "I like skipping, too, so let's go to the playground!" says Berry.|“Tớ tên là Sao, tớ thích nhảy dây,” bạn gái nói. “Tớ cũng thích nhảy dây, mình ra sân chơi đi!” Berry nói.
Cherry comes and plays with them, and the three girls skip and laugh. Now Sao has two new friends.|Cherry cũng đến chơi cùng, và ba bạn vừa nhảy dây vừa cười. Giờ Sao có hai người bạn mới.`, `
What's the new girl's name?|Sao|Mai|Lucy
What does she like?|skipping|swimming|cooking`),
    T("birthday-cake", "🎂", "Grandma's Birthday", "Sinh nhật bà", 2, `
Today is Grandma's birthday, and she is seventy years old. Dad is cooking chicken in the kitchen, and Mum is making a big cake.|Hôm nay là sinh nhật bà, bà tròn bảy mươi tuổi. Bố đang nấu thịt gà trong bếp, còn mẹ đang làm một cái bánh to.
"What can I do for Grandma?" asks Cherry. Then she takes her pencils and draws a card with a big red heart on it.|“Con làm gì cho bà được ạ?” Cherry hỏi. Rồi bạn ấy lấy bút chì vẽ một tấm thiệp có trái tim đỏ thật to.
"Happy birthday, Grandma! I love you," says Cherry, and she gives the card to Grandma.|“Chúc mừng sinh nhật bà! Cháu yêu bà,” Cherry nói và đưa tấm thiệp cho bà.
Grandma has many presents today, but she likes the little card best, and she puts it on the table near her bed.|Hôm nay bà có nhiều quà, nhưng bà thích tấm thiệp nhỏ nhất, và bà đặt nó trên bàn cạnh giường.`, `
Who is cooking chicken?|Dad|Mum|Cherry
What does Grandma like best?|the card|the cake|the chicken`),
    T("moon-lantern", "🏮", "The Star Lantern", "Đèn ông sao", 2, `
Tonight is the Mid-Autumn Festival, and the moon is big and yellow. Berry has a beautiful red star lantern.|Tối nay là Tết Trung thu, mặt trăng to và vàng óng. Berry có một chiếc đèn ông sao đỏ rất đẹp.
But her little brother is crying because he has no lantern. "Don't cry, we can walk together," says Berry.|Nhưng em trai Berry đang khóc vì em không có đèn. “Em đừng khóc, chị em mình cùng đi nhé,” Berry nói.
She gives him one hand, and she has the red lantern in the other hand. They walk under the moon, and they sing a happy song.|Bạn ấy đưa một tay cho em, còn tay kia cầm chiếc đèn đỏ. Hai chị em đi dưới ánh trăng và hát một bài hát vui.
Now the little brother is smiling, and he isn't sad. There is only one lantern, but there are two happy children!|Giờ em trai đã mỉm cười và không buồn nữa. Chỉ có một chiếc đèn, nhưng có đến hai em bé vui!`, `
What colour is the lantern?|red|yellow|green
Why is the little brother crying?|He has no lantern.|He is hungry.|He is tired.`)
  ];
})();
