// 12 truyện song ngữ ngắn cho lớp 3, viết bằng câu đơn giản. Bốn truyện kể lại ngụ ngôn Ê-dốp và truyện dân gian, còn lại tự viết.
// Mỗi dòng: câu tiếng Anh|nghĩa. Câu hỏi: hỏi|đúng|sai|sai.
(() => {
  "use strict";
  const T = (id, hinh, ten, vi, kho, cau, hoi) => ({ id, hinh, ten, vi, kho, cau: cau.trim().split("\n").map(l => l.trim().split("|")), hoi: hoi.trim().split("\n").map(l => l.trim().split("|")) });
  window.TIENG_ANH.truyen = [
    T("red-balloon", "🎈", "The Red Balloon", "Quả bóng bay đỏ", 1, `
Cherry has a red balloon.|Cherry có một quả bóng bay đỏ.
The wind blows. Whoosh!|Gió thổi. Vù!
The balloon flies up, up, up.|Quả bóng bay lên, lên mãi.
"Oh no! My balloon!" says Cherry.|“Ôi không! Bóng của tớ!” Cherry nói.
A bird sees the balloon.|Một chú chim nhìn thấy quả bóng.
The bird brings it back.|Chú chim mang bóng về.
"Thank you, little bird!"|“Cảm ơn chim nhỏ nhé!”
Cherry is happy.|Cherry rất vui.`, `
What colour is the balloon?|red|blue|green
Who brings the balloon back?|a bird|a cat|Berry`),
    T("where-is-miu", "🐱", "Where Is Miu?", "Miu ở đâu?", 1, `
Berry has a small cat. Her name is Miu.|Berry có một con mèo nhỏ. Tên nó là Miu.
"Miu! Where are you?" says Berry.|“Miu ơi! Em ở đâu?” Berry gọi.
Is Miu on the bed? No, she isn't.|Miu ở trên giường à? Không phải.
Is Miu in the kitchen? No, she isn't.|Miu ở trong bếp à? Không phải.
Berry opens her school bag.|Berry mở cặp sách.
Two green eyes look at her.|Hai con mắt xanh nhìn bạn ấy.
"Miu! You can't go to school!"|“Miu! Em không đi học được đâu!”
"Meow!" says Miu.|“Meo!” Miu kêu.`, `
Where is Miu?|in the school bag|on the bed|in the kitchen
What colour are Miu's eyes?|green|black|blue`),
    T("rainy-day", "🌧️", "A Rainy Day", "Một ngày mưa", 1, `
It is raining. We can't go out.|Trời đang mưa. Chúng mình không ra ngoài được.
"What would you like to do?" asks Berry.|“Bạn muốn làm gì?” Berry hỏi.
"Let's draw!" says Cherry.|“Mình vẽ đi!” Cherry nói.
Cherry draws a yellow sun.|Cherry vẽ ông mặt trời vàng.
Berry draws a big rainbow.|Berry vẽ cầu vồng to.
They put the pictures on the window.|Hai bạn dán tranh lên cửa sổ.
Look! The rain stops.|Nhìn kìa! Mưa tạnh rồi.
There is a rainbow in the sky, too!|Trên trời cũng có cầu vồng!`, `
Why can't they go out?|It is raining.|It is hot.|It is dark.
What does Berry draw?|a rainbow|a sun|a cat`),
    T("lion-mouse", "🦁", "The Lion and the Mouse", "Sư tử và chuột nhắt", 2, `
A big lion is sleeping.|Một con sư tử to đang ngủ.
A little mouse runs on his nose.|Một chú chuột nhỏ chạy trên mũi nó.
The lion wakes up. He is angry.|Sư tử tỉnh dậy. Nó tức giận.
"Please let me go," says the mouse. "I can help you one day."|“Xin tha cho tôi,” chuột nói. “Một ngày nào đó tôi sẽ giúp ông.”
The lion laughs, but he lets the mouse go.|Sư tử cười, nhưng nó thả chuột ra.
One day, the lion is in a net.|Một hôm, sư tử mắc vào lưới.
The mouse comes. He bites the net.|Chuột chạy đến. Chuột cắn lưới.
The lion is free. "Thank you, my friend!"|Sư tử được tự do. “Cảm ơn bạn của ta!”
Small friends can be big friends.|Bạn nhỏ cũng có thể là người bạn lớn.`, `
Who is sleeping?|the lion|the mouse|the bird
How does the mouse help?|He bites the net.|He sings a song.|He opens a door.`),
    T("tortoise-hare", "🐢", "The Rabbit and the Turtle", "Thỏ và rùa", 2, `
Rabbit is fast. Turtle is slow.|Thỏ thì nhanh. Rùa thì chậm.
"Let's run!" says Rabbit.|“Chạy thi đi!” Thỏ nói.
One, two, three, go!|Một, hai, ba, chạy!
Rabbit runs fast. He can't see Turtle.|Thỏ chạy nhanh. Nó không nhìn thấy Rùa đâu.
"I can sleep now," he says.|“Giờ mình ngủ được rồi,” nó nói.
Turtle walks and walks. She doesn't stop.|Rùa cứ đi, đi mãi. Rùa không dừng lại.
Rabbit wakes up and runs. It's too late!|Thỏ tỉnh dậy và chạy. Muộn mất rồi!
Turtle is the winner.|Rùa là người thắng.
Slow and steady is good.|Chậm mà chắc thì tốt.`, `
Who is slow?|Turtle|Rabbit|Lion
What does Rabbit do?|He sleeps.|He eats.|He swims.`),
    T("starfruit", "🍈", "The Starfruit Tree", "Cây khế", 3, `
Two brothers live in a village.|Hai anh em sống ở một ngôi làng.
The big brother has a big house. The little brother has one starfruit tree.|Người anh có nhà to. Người em có một cây khế.
A big bird comes and eats the fruit.|Một con chim lớn đến ăn khế.
"Please don't eat my fruit," says the little brother.|“Xin đừng ăn khế của tôi,” người em nói.
"I can give you gold," says the bird. "Make a small bag."|“Ta sẽ trả vàng,” chim nói. “Hãy may một cái túi nhỏ.”
The little brother makes a small bag. He gets some gold.|Người em may túi nhỏ. Anh lấy được ít vàng.
The big brother makes a very big bag.|Người anh may một cái túi thật to.
The bag is too heavy. He falls into the sea!|Cái túi nặng quá. Hắn rơi xuống biển!
Don't be greedy.|Đừng tham lam.`, `
What does the little brother have?|a starfruit tree|a big house|a ship
What does the bird give?|gold|milk|books`),
    T("ant-dove", "🐜", "The Ant and the Dove", "Kiến và chim bồ câu", 2, `
An ant is thirsty. She goes to the river.|Một chú kiến khát nước. Kiến ra bờ sông.
Splash! She falls into the water.|Tõm! Kiến rơi xuống nước.
A dove sees the ant.|Chim bồ câu nhìn thấy kiến.
The dove drops a leaf. The ant climbs on it.|Bồ câu thả một chiếc lá. Kiến trèo lên lá.
"Thank you!" says the ant.|“Cảm ơn bạn!” kiến nói.
One day, a man wants to catch the dove.|Một hôm, có người muốn bắt bồ câu.
The ant bites his foot. "Ouch!"|Kiến đốt vào chân người đó. “Ối!”
The dove flies away. They are good friends.|Bồ câu bay đi. Hai bạn trở thành bạn tốt.`, `
What does the dove drop?|a leaf|a flower|an egg
What does the ant bite?|the man's foot|the leaf|the dove`),
    T("lunch-box", "🍱", "Two Lunch Boxes", "Hai hộp cơm trưa", 2, `
It's lunchtime at school.|Đến giờ ăn trưa ở trường.
Cherry has rice and fish.|Cherry có cơm và cá.
Berry opens her bag. She has no lunch!|Berry mở cặp. Bạn ấy không có cơm trưa!
"I'm hungry," says Berry. She is sad.|“Tớ đói,” Berry nói. Bạn ấy buồn.
"Would you like some fish?" asks Cherry.|“Bạn ăn cá không?” Cherry hỏi.
"Yes, please. Thank you!"|“Có, cảm ơn bạn!”
Now Mum comes with a lunch box.|Lúc đó mẹ mang hộp cơm đến.
It has two big cakes. One for Cherry, one for Berry!|Trong hộp có hai cái bánh to. Một cho Cherry, một cho Berry!`, `
What does Cherry have?|rice and fish|bread and milk|two cakes
How many cakes are there?|two|one|three`),
    T("zoo-photo", "📸", "Say Cheese!", "Cười lên nào!", 2, `
The class is at the zoo.|Cả lớp đang ở vườn thú.
Mr Long has a camera.|Thầy Long có máy ảnh.
"Stand here, please. Say cheese!"|“Đứng đây nào. Cười lên!”
A monkey is swinging in the tree.|Một con khỉ đang đu trên cây.
The monkey takes Mr Long's hat!|Con khỉ lấy mũ của thầy Long!
Everyone laughs. Click!|Mọi người cười ồ. Tách!
In the photo, the monkey has a hat.|Trong ảnh, con khỉ đội mũ.
It's the best photo.|Đó là bức ảnh đẹp nhất.`, `
What does the monkey take?|a hat|a camera|a banana
Who has a camera?|Mr Long|Ms Hoa|the monkey`),
    T("new-friend", "🏫", "The New Friend", "Người bạn mới", 1, `
There is a new girl in our class.|Lớp mình có một bạn gái mới.
She sits down. She doesn't speak.|Bạn ấy ngồi xuống. Bạn ấy không nói gì.
At break time, Berry goes to her.|Giờ ra chơi, Berry đến chỗ bạn ấy.
"Hello. I'm Berry. What's your name?"|“Chào bạn. Tớ là Berry. Bạn tên là gì?”
"My name's Sao," says the girl.|“Tớ tên là Sao,” bạn gái nói.
"What's your hobby, Sao?"|“Sở thích của bạn là gì, Sao?”
"I like skipping."|“Tớ thích nhảy dây.”
"Me too! Let's skip!"|“Tớ cũng thế! Mình nhảy dây đi!”
Now Sao has two friends: Berry and Cherry.|Giờ Sao có hai người bạn: Berry và Cherry.`, `
What's the new girl's name?|Sao|Mai|Lucy
What does she like?|skipping|swimming|cooking`),
    T("birthday-cake", "🎂", "Grandma's Birthday", "Sinh nhật bà", 2, `
Today is Grandma's birthday. She is seventy.|Hôm nay là sinh nhật bà. Bà bảy mươi tuổi.
Dad is cooking chicken.|Bố đang nấu thịt gà.
Mum is making a cake.|Mẹ đang làm bánh.
"What can I do?" asks Cherry.|“Con làm gì được ạ?” Cherry hỏi.
She draws a card. There is a big heart on it.|Bạn ấy vẽ tấm thiệp. Trên thiệp có trái tim to.
"Happy birthday, Grandma! I love you."|“Chúc mừng sinh nhật bà! Cháu yêu bà.”
Grandma has many presents.|Bà có nhiều quà.
But she likes the card best.|Nhưng bà thích tấm thiệp nhất.`, `
Who is cooking chicken?|Dad|Mum|Cherry
What does Grandma like best?|the card|the cake|the chicken`),
    T("moon-lantern", "🏮", "The Star Lantern", "Đèn ông sao", 2, `
Tonight is the Mid-Autumn Festival.|Tối nay là Tết Trung thu.
The moon is big and yellow.|Mặt trăng to và vàng.
Berry has a red star lantern.|Berry có đèn ông sao đỏ.
Her little brother has no lantern. He is crying.|Em trai Berry không có đèn. Em đang khóc.
"Don't cry. We can walk together," says Berry.|“Em đừng khóc. Mình cùng đi nhé,” Berry nói.
She gives him one hand. The lantern is in the other hand.|Bạn ấy đưa một tay cho em. Tay kia cầm đèn.
They sing and walk under the moon.|Hai chị em vừa hát vừa đi dưới trăng.
One lantern, two happy children!|Một chiếc đèn, hai em bé vui!`, `
What colour is the lantern?|red|yellow|green
Why is the little brother crying?|He has no lantern.|He is hungry.|He is tired.`)
  ];
})();
