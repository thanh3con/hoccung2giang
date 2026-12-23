// Tiếng Anh 3: 20 Unit theo bảng nội dung sách Tiếng Anh 3 Global Success (từ vựng, mẫu câu, âm).
// Ví dụ, hội thoại, đoạn đọc và bài tập tự soạn. Dòng từ vựng: từ|hình|nghĩa|câu ví dụ|nghĩa câu ví dụ. Phiên âm lấy từ tieng-anh-tu-dien.js, chỗ thiếu ghi ở IPA.
// Hình: biểu tượng cảm xúc, "so:12" là số, "mau:#ff0000" là màu, "ten:Ben" là tên người.
(() => {
  "use strict";
  const IPA = { "hi": "haɪ", "bye": "baɪ", "how old": "haʊ ˈəʊld", "singing": "ˈsɪŋɪŋ", "walking": "ˈwɔːkɪŋ", "library": "ˈlaɪbrəri", "playground": "ˈpleɪɡraʊnd", "plane": "pleɪn", "writing": "ˈraɪtɪŋ", "goodbye": "ˌɡʊdˈbaɪ", "thank you": "ˈθæŋk juː", "art room": "ˈɑːt ruːm", "computer room": "kəmˈpjuːtə ruːm", "music room": "ˈmjuːzɪk ruːm", "come in": "kʌm ˈɪn", "go out": "ɡəʊ ˈaʊt", "sit down": "sɪt ˈdaʊn", "stand up": "stænd ˈʌp", "pencil case": "ˈpensl keɪs", "school bag": "ˈskuːl bæɡ", "break time": "ˈbreɪk taɪm", "do word puzzles": "duː ˈwɜːd pʌzlz", "table tennis": "ˈteɪbl tenɪs", "living room": "ˈlɪvɪŋ ruːm", "teddy bear": "ˈtedi beə", "drawing a picture": "ˈdrɔːɪŋ ə ˈpɪktʃə", "listening to music": "ˈlɪsnɪŋ tə ˈmjuːzɪk", "playing basketball": "ˈpleɪɪŋ ˈbɑːskɪtbɔːl", "watching TV": "ˈwɒtʃɪŋ ˌtiː ˈviː", "flying a kite": "ˈflaɪɪŋ ə ˈkaɪt", "playing badminton": "ˈpleɪɪŋ ˈbædmɪntən", "years old": "jɪəz ˈəʊld", "Mr": "ˈmɪstə", "Ms": "mɪz", "word puzzle": "ˈwɜːd pʌzl", "notebook": "ˈnəʊtbʊk", "eraser": "ɪˈreɪzə", "goldfish": "ˈɡəʊldfɪʃ", "counting": "ˈkaʊntɪŋ", "swinging": "ˈswɪŋɪŋ", "climbing": "ˈklaɪmɪŋ", "skipping": "ˈskɪpɪŋ", "skating": "ˈskeɪtɪŋ", "cycling": "ˈsaɪklɪŋ" };
  const units = [];
  const U = (n, title, vi, goal, remember, words, mau, am, thoai, dien, dap, xep, doc, hoi) => units.push({
    id: `e-${n}`, n, title, vi, goal, remember,
    tu: words.trim().split("\n").map(l => { const [tu, hinh, nghia, vd, vdVi] = l.trim().split("|"); return { tu, hinh, nghia, vd, vdVi }; }),
    mau, am, thoai: thoai.trim().split("\n").map(l => l.trim().split("|")), dien: dien.trim().split("\n").map(l => l.trim().split("|")), dap: dap.trim().split("\n").map(l => l.trim().split("|")), xep: xep.trim().split("\n").map(l => l.trim().split("|")), doc: doc.trim().split("\n").map(l => l.trim().split("|")), hoi: hoi.trim().split("\n").map(l => l.trim().split("|"))
  });

  U(1, "Hello", "Xin chào", "Chào hỏi, giới thiệu tên, hỏi thăm sức khỏe và tạm biệt.", "Gặp nhau nói Hello hoặc Hi. Chia tay nói Goodbye hoặc Bye.", `
hello|👋|xin chào|Hello, I'm Cherry.|Xin chào, tớ là Cherry.
hi|🙋‍♀️|chào|Hi, Berry!|Chào Berry!
goodbye|🚪|tạm biệt|Goodbye, Ms Hoa.|Em chào cô Hoa ạ.
bye|👋🏻|tạm biệt|Bye, Ben!|Tạm biệt Ben!
fine|😊|khỏe, ổn|I'm fine.|Tớ khỏe.
thank you|🙏|cảm ơn|Thank you, Mum.|Con cảm ơn mẹ.
how|❓|thế nào|How are you?|Bạn có khỏe không?
you|ve:ban2|bạn|You are my friend.|Bạn là bạn của tớ.`,
    [["Hello. I'm Mai.", "Hi, Mai. I'm Ben.", "Chào hỏi và nói tên"], ["How are you?", "Fine, thank you.", "Hỏi thăm sức khỏe"], ["Goodbye, Ben.", "Bye, Mai.", "Chào tạm biệt"]],
    [["h", "Thở nhẹ ra như hà hơi vào gương.", ["hello", "hi", "how"]], ["b", "Mím hai môi rồi bật ra, giống chữ b.", ["bye", "Ben", "ball"]]], `
Cherry|Hello! I'm Cherry.|Xin chào! Tớ là Cherry.
Berry|Hi, Cherry. I'm Berry.|Chào Cherry. Tớ là Berry.
Cherry|How are you, Berry?|Bạn khỏe không, Berry?
Berry|Fine, thank you.|Tớ khỏe, cảm ơn bạn.
Cherry|Goodbye, Berry.|Tạm biệt Berry.
Berry|Bye, Cherry!|Tạm biệt Cherry!`, `
Hello, ___ Nam.|I'm|You|Bye|Xin chào, tớ là Nam.
How are ___?|you|I|fine|Bạn có khỏe không?
___, thank you.|Fine|How|Hello|Tớ khỏe, cảm ơn bạn.
___, Ms Hoa. See you tomorrow.|Goodbye|Hello|How|Tạm biệt cô Hoa. Hẹn gặp cô ngày mai.`, `
How are you?|Fine, thank you.|Goodbye.|Hello, Ben.
Hello. I'm Lucy.|Hi, Lucy. I'm Mai.|Fine, thank you.|Bye, Lucy.
Goodbye, Minh.|Bye, Ben.|Hi, Ben.|I'm Minh.`, `
Hello, / I'm / Berry.|Xin chào, tớ là Berry.
How / are / you?|Bạn có khỏe không?
Fine, / thank / you.|Tớ khỏe, cảm ơn bạn.`, `
Hello! I'm Lan.|Xin chào! Tớ là Lan.
I'm fine today.|Hôm nay tớ khỏe.
Hi, Nam! How are you?|Chào Nam! Bạn khỏe không?
Nam is fine, too.|Nam cũng khỏe.
Goodbye, Nam!|Tạm biệt Nam!`, `
Who is fine?|Lan and Nam|Ms Hoa|Ben
What does Lan say at the end?|Goodbye, Nam!|How are you?|Thank you.`);

  U(2, "Our names", "Tên của chúng mình", "Hỏi và nói tên, hỏi và nói tuổi.", "What's = What is. My name's = My name is.", `
name|🏷️|tên|My name is Linh.|Tên tớ là Linh.
my|🙋|của tớ|This is my book.|Đây là sách của tớ.
your|🤲|của bạn|What's your name?|Tên bạn là gì?
what|❔|gì, cái gì|What is this?|Đây là cái gì?
how old|🎂|bao nhiêu tuổi|How old are you?|Bạn bao nhiêu tuổi?
years old|🎈|tuổi|I'm eight years old.|Tớ tám tuổi.
eight|so:8|số tám|I have eight pens.|Tớ có tám chiếc bút.
nine|so:9|số chín|She is nine.|Bạn ấy chín tuổi.`,
    [["What's your name?", "My name's Linh.", "Hỏi tên"], ["How old are you?", "I'm eight years old.", "Hỏi tuổi"]],
    [["m", "Ngậm hai môi, hơi ra đường mũi.", ["Mary", "my", "mum"]], ["n", "Đầu lưỡi chạm lợi trên, hơi ra đường mũi.", ["Nam", "name", "nine"]]], `
Cherry|Hi! What's your name?|Chào bạn! Bạn tên là gì?
Mary|My name's Mary.|Tớ tên là Mary.
Cherry|How old are you, Mary?|Bạn bao nhiêu tuổi, Mary?
Mary|I'm eight years old. And you?|Tớ tám tuổi. Còn bạn?
Cherry|I'm eight years old, too.|Tớ cũng tám tuổi.`, `
What's your ___?|name|old|years|Tên bạn là gì?
My ___ Nam.|name's|name|you|Tên tớ là Nam.
How ___ are you?|old|name|my|Bạn bao nhiêu tuổi?
I'm nine years ___.|old|name|your|Tớ chín tuổi.`, `
What's your name?|My name's Bill.|I'm nine years old.|Fine, thank you.
How old are you?|I'm eight years old.|My name's Linh.|Goodbye.
Hello. My name's Mary.|Hi, Mary. I'm Nam.|I'm eight.|Bye, Mary.`, `
What's / your / name?|Tên bạn là gì?
My name's / Berry.|Tên tớ là Berry.
How old / are / you?|Bạn bao nhiêu tuổi?
I'm / eight / years old.|Tớ tám tuổi.`, `
Hi! My name's Bill.|Chào! Tớ tên là Bill.
I'm eight years old.|Tớ tám tuổi.
This is my friend. Her name's Linh.|Đây là bạn tớ. Bạn ấy tên là Linh.
Linh is nine years old.|Linh chín tuổi.`, `
How old is Bill?|eight|nine|ten
Who is nine years old?|Linh|Bill|Nam`);

  U(3, "Our friends", "Bạn bè của chúng mình", "Giới thiệu một người, hỏi có phải người đó không.", "This is dùng khi ở gần, That's dùng khi ở xa.", `
friend|👭|bạn bè|Berry is my friend.|Berry là bạn của tớ.
teacher|👩‍🏫|giáo viên|Ms Hoa is my teacher.|Cô Hoa là cô giáo của tớ.
this|👇|đây, này|This is Nam.|Đây là Nam.
that|👉|kia, đó|That's Mary.|Kia là Mary.
yes|✅|đúng, vâng|Yes, it is.|Đúng vậy.
no|❌|không|No, it isn't.|Không phải.
Mr|👨|thầy, ông (trước tên)|This is Mr Long.|Đây là thầy Long.
Ms|👩|cô, bà (trước tên)|That's Ms Hoa.|Kia là cô Hoa.`,
    [["This is Lucy.", "Hello, Lucy.", "Giới thiệu người ở gần"], ["That's Mr Long.", "Oh, hello, Mr Long.", "Giới thiệu người ở xa"], ["Is that Nam?", "Yes, it is. / No, it isn't. It's Minh.", "Hỏi có phải ai đó không"]],
    [["th (đọc rung)", "Đặt đầu lưỡi giữa hai hàm răng, cổ họng rung.", ["that", "this", "they"]], ["th (không rung)", "Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi.", ["thank", "three", "thin"]]], `
Berry|Cherry, this is Lucy.|Cherry ơi, đây là Lucy.
Cherry|Hello, Lucy.|Chào Lucy.
Lucy|Hi, Cherry. Is that Minh?|Chào Cherry. Kia có phải Minh không?
Cherry|No, it isn't. It's Nam.|Không phải. Đó là Nam.
Lucy|Is that your teacher?|Kia có phải cô giáo của bạn không?
Berry|Yes, it is. That's Ms Hoa.|Đúng rồi. Kia là cô Hoa.`, `
___ is my friend, Ben. (bạn đứng ngay cạnh)|This|That|What|Đây là bạn tớ, Ben.
Is that Mary? - Yes, it ___.|is|isn't|are|Kia có phải Mary không? - Đúng vậy.
Is this Bill? - No, it ___.|isn't|is|not|Đây có phải Bill không? - Không phải.
Mr Long is my ___.|teacher|name|yes|Thầy Long là giáo viên của tớ.`, `
Is that Mai?|Yes, it is.|I'm Mai.|Fine, thank you.
This is my friend, Linh.|Hello, Linh.|No, it isn't.|Goodbye.
Is this Ms Hoa?|No, it isn't. It's Mary.|Thank you.|How old are you?`, `
This / is / my friend.|Đây là bạn của tớ.
Is / that / Mr Long?|Kia có phải thầy Long không?
No, / it / isn't.|Không phải.`, `
This is my friend, Mary.|Đây là bạn tớ, Mary.
That's Minh. He is my friend, too.|Kia là Minh. Bạn ấy cũng là bạn tớ.
Is that Ben? No, it isn't. It's Bill.|Kia có phải Ben không? Không phải. Đó là Bill.
We are good friends.|Chúng tớ là những người bạn tốt.`, `
Is that Ben?|No, it's Bill.|Yes, it's Ben.|No, it's Mary.
Who are good friends?|Mary, Minh and Bill|Mr Long|Ms Hoa`);

  U(4, "Our bodies", "Cơ thể của chúng mình", "Gọi tên bộ phận cơ thể, làm theo lời hướng dẫn.", "Một bộ phận: It's a nose. Bắt đầu bằng u, e, o, a, i thì dùng an: an eye, an ear.", `
ear|👂|cái tai|Touch your ears!|Hãy chạm vào tai của bạn!
eye|👁️|con mắt|I have two eyes.|Tớ có hai mắt.
face|🙂|khuôn mặt|Wash your face!|Hãy rửa mặt đi!
hair|💇‍♀️|tóc|Her hair is black.|Tóc bạn ấy màu đen.
hand|✋|bàn tay|This is my hand.|Đây là bàn tay của tớ.
mouth|👄|cái miệng|Open your mouth!|Hãy mở miệng ra!
nose|👃|cái mũi|It's a nose.|Đó là cái mũi.
touch|👆|chạm vào|Touch your nose!|Hãy chạm vào mũi!
open|😮|mở ra|Open your eyes!|Hãy mở mắt ra!`,
    [["What's this?", "It's a hand.", "Hỏi tên một vật ở gần"], ["Touch your hair!", "", "Bảo ai làm gì: động từ đứng đầu câu"], ["Open your mouth!", "", "Bảo ai mở miệng"]],
    [["air", "Đọc gần như “e-ơ”, nối liền nhau.", ["hair", "chair", "fair"]], ["ear", "Đọc gần như “i-ơ”, nối liền nhau.", ["ear", "hear", "near"]]], `
Cherry|Let's play! What's this?|Chơi nào! Đây là cái gì?
Berry|It's an ear.|Đó là cái tai.
Cherry|Touch your nose!|Chạm vào mũi nào!
Berry|OK. This is my nose.|Được. Đây là mũi của tớ.
Cherry|Open your mouth!|Há miệng ra nào!
Berry|Ha ha! It's a big mouth.|Ha ha! Cái miệng to ghê.`, `
What's this? - It's a ___. (✋)|hand|eye|ear|Đây là cái gì? - Đó là bàn tay.
___ your nose!|Touch|What|It's|Hãy chạm vào mũi!
Open your ___! (👄)|mouth|hair|nose|Hãy mở miệng ra!
It's ___ eye.|an|a|two|Đó là một con mắt.`, `
What's this? (👂)|It's an ear.|It's a nose.|Yes, it is.
Touch your hair!|OK.|It's a hand.|I'm Ben.
What's this? (👃)|It's a nose.|It's a mouth.|Thank you.`, `
What's / this?|Đây là cái gì?
It's / a / hand.|Đó là bàn tay.
Touch / your / ears!|Hãy chạm vào tai!
Open / your / mouth!|Hãy mở miệng ra!`, `
This is my doll, Lola.|Đây là búp bê của tớ, Lola.
Lola has pink hair.|Lola có tóc màu hồng.
She has two big eyes.|Cô bé có hai mắt to.
She has a small nose and a red mouth.|Cô bé có mũi nhỏ và miệng đỏ.
I touch her hand and say hello.|Tớ chạm vào tay cô bé và nói xin chào.`, `
What colour is Lola's hair?|pink|black|brown
What is small?|her nose|her eyes|her hair`);

  U(5, "My hobbies", "Sở thích của tớ", "Hỏi và nói về sở thích.", "Nói sở thích thì động từ thêm -ing: sing thành singing, run thành running.", `
cooking|🍳|nấu ăn|I like cooking.|Tớ thích nấu ăn.
dancing|💃|nhảy múa|It's dancing.|Đó là nhảy múa.
drawing|✏️|vẽ (bút chì)|My hobby is drawing.|Sở thích của tớ là vẽ.
painting|🎨|vẽ, tô màu|She likes painting.|Bạn ấy thích vẽ tranh.
running|🏃‍♀️|chạy|I like running.|Tớ thích chạy.
singing|🎤|hát|Berry likes singing.|Berry thích hát.
swimming|🏊‍♀️|bơi|Swimming is fun.|Bơi rất vui.
walking|🚶‍♀️|đi bộ|Grandma likes walking.|Bà thích đi bộ.`,
    [["What's your hobby?", "It's singing.", "Hỏi sở thích"], ["What's your hobby?", "I like dancing.", "Trả lời bằng I like"]],
    [["p", "Mím môi rồi bật hơi mạnh hơn chữ p tiếng Việt.", ["painting", "pen", "pink"]], ["r", "Cong lưỡi lên nhưng không chạm lợi.", ["running", "red", "rabbit"]]], `
Berry|What's your hobby, Cherry?|Sở thích của bạn là gì, Cherry?
Cherry|It's dancing. I like dancing.|Là nhảy múa. Tớ thích nhảy múa.
Berry|I like singing.|Tớ thích hát.
Cherry|Great! You sing and I dance.|Tuyệt! Bạn hát còn tớ múa.
Berry|Let's go!|Bắt đầu nào!`, `
What's your ___?|hobby|name's|like|Sở thích của bạn là gì?
I like ___. (🏊‍♀️)|swimming|swim|swims|Tớ thích bơi.
___ painting.|It's|I|Your|Đó là vẽ tranh.
I ___ cooking.|like|hobby|is|Tớ thích nấu ăn.`, `
What's your hobby?|It's drawing.|I'm eight years old.|It's a hand.
I like running. And you?|I like walking.|Yes, it is.|Goodbye.
Do you like singing?|Yes, I do.|It's an ear.|This is Mai.`, `
What's / your / hobby?|Sở thích của bạn là gì?
It's / painting.|Đó là vẽ tranh.
I / like / swimming.|Tớ thích bơi.`, `
My name's Linh. My hobby is drawing.|Tớ tên là Linh. Sở thích của tớ là vẽ.
I draw flowers and cats.|Tớ vẽ hoa và mèo.
My friend Ben likes swimming.|Bạn tớ, Ben, thích bơi.
Mary likes cooking. Her cakes are yummy!|Mary thích nấu ăn. Bánh của bạn ấy ngon tuyệt!`, `
What's Linh's hobby?|drawing|swimming|cooking
Who likes cooking?|Mary|Ben|Linh`);

  U(6, "Our school", "Trường của chúng mình", "Hỏi về các phòng trong trường, rủ bạn đến một nơi.", "Rủ bạn cùng làm: Let's go to the … Trả lời: OK, let's go.", `
school|🏫|trường học|This is our school.|Đây là trường của chúng tớ.
classroom|🧑‍🏫|lớp học|Our classroom is big.|Lớp học của chúng tớ to.
art room|🖼️|phòng mĩ thuật|We paint in the art room.|Chúng tớ vẽ trong phòng mĩ thuật.
computer room|🖥️|phòng máy tính|Is this the computer room?|Đây có phải phòng máy tính không?
gym|🤸|phòng thể dục|Let's go to the gym.|Mình đến phòng thể dục đi.
library|📚|thư viện|The library has many books.|Thư viện có nhiều sách.
music room|🎹|phòng âm nhạc|We sing in the music room.|Chúng tớ hát trong phòng âm nhạc.
playground|ve:sanchoi|sân chơi|I play in the playground.|Tớ chơi ở sân chơi.`,
    [["Is this our classroom?", "Yes, it is. / No, it isn't.", "Hỏi có phải nơi đó không"], ["Let's go to the library.", "OK, let's go.", "Rủ bạn đi đâu"]],
    [["pl", "Đọc p rồi lướt nhanh sang l.", ["playground", "play", "please"]], ["cl", "Đọc k rồi lướt nhanh sang l.", ["classroom", "close", "clap"]]], `
Cherry|Is this our music room?|Đây có phải phòng âm nhạc của mình không?
Berry|No, it isn't. It's the art room.|Không phải. Đó là phòng mĩ thuật.
Cherry|Oh, it's beautiful!|Ôi, đẹp quá!
Berry|Let's go to the playground.|Mình ra sân chơi đi.
Cherry|OK, let's go.|Được, đi nào.`, `
Is ___ our school?|this|our|go|Đây có phải trường của chúng mình không?
Let's ___ to the library.|go|goes|going|Mình đến thư viện đi.
We read books in the ___. (📚)|library|gym|music room|Chúng tớ đọc sách trong thư viện.
Yes, it ___.|is|isn't|are|Đúng vậy.`, `
Let's go to the gym.|OK, let's go.|It's a gym.|I'm fine.
Is this the computer room?|No, it isn't.|Let's go.|My name's Nam.
Is that our classroom?|Yes, it is.|I like singing.|Bye.`, `
Is / this / our school?|Đây có phải trường mình không?
Let's / go / to the / playground.|Mình ra sân chơi đi.
OK, / let's / go.|Được, đi nào.`, `
This is my school. It is big.|Đây là trường của tớ. Trường rất to.
We have a library and a music room.|Chúng tớ có thư viện và phòng âm nhạc.
I like the library. I read books there.|Tớ thích thư viện. Tớ đọc sách ở đó.
Ben likes the gym.|Ben thích phòng thể dục.
At break time, we go to the playground.|Giờ ra chơi, chúng tớ ra sân chơi.`, `
Where do I read books?|in the library|in the gym|in the music room
What does Ben like?|the gym|the library|the art room`);

  U(7, "Classroom instructions", "Lời hướng dẫn trong lớp", "Hiểu lời thầy cô, xin phép làm việc gì.", "Muốn lịch sự, thêm please. Xin phép thì hỏi May I …?", `
close|📕|đóng, gấp lại|Close your book, please!|Hãy gấp sách lại!
open|📖|mở ra|Open your book, please!|Hãy mở sách ra!
come in|🚪|đi vào|May I come in?|Em vào lớp được không ạ?
go out|🚶|đi ra ngoài|May I go out?|Em ra ngoài được không ạ?
sit down|🪑|ngồi xuống|Sit down, please!|Mời em ngồi xuống!
stand up|🧍|đứng lên|Stand up, please!|Mời em đứng lên!
speak|🗣️|nói|May I speak?|Em nói được không ạ?
please|🥺|làm ơn, xin mời|Come in, please!|Mời em vào!`,
    [["Stand up, please!", "", "Lời hướng dẫn lịch sự"], ["May I come in?", "Yes, you can.", "Xin phép và được đồng ý"], ["May I go out?", "No, you can't.", "Xin phép và chưa được đồng ý"]],
    [["sp", "Đọc s dài rồi bật p nhẹ.", ["speak", "spell", "spoon"]], ["st", "Đọc s dài rồi bật t nhẹ.", ["stand", "star", "stop"]]], `
Berry|May I come in, Ms Hoa?|Em vào lớp được không ạ, cô Hoa?
Ms Hoa|Yes, you can. Sit down, please!|Được chứ. Mời em ngồi!
Berry|Thank you.|Em cảm ơn cô.
Ms Hoa|Open your book, please!|Các em mở sách ra nào!
Cherry|May I speak, Ms Hoa?|Em phát biểu được không ạ?
Ms Hoa|Yes, you can.|Được, mời em.`, `
Sit ___, please!|down|up|out|Mời em ngồi xuống!
Stand ___, please!|up|down|in|Mời em đứng lên!
___ I go out?|May|Can't|Please|Em ra ngoài được không ạ?
Yes, you ___.|can|can't|may I|Được, em ra đi.`, `
May I come in?|Yes, you can.|It's a book.|OK, let's go.
May I go out?|No, you can't.|I like running.|Fine, thank you.
Close your book, please!|Yes, Ms Hoa.|It's a pencil.|My name's Mai.`, `
Stand / up, / please!|Mời em đứng lên!
May / I / come in?|Em vào được không ạ?
Open / your / book, / please!|Hãy mở sách ra!
Yes, / you / can.|Được.`, `
Ms Hoa is in the classroom.|Cô Hoa ở trong lớp.
"Stand up, please!" We stand up.|“Mời các em đứng lên!” Chúng tớ đứng lên.
"Good morning, Ms Hoa!" we say.|“Chúng em chào cô ạ!” chúng tớ nói.
"Sit down and open your books, please!"|“Các em ngồi xuống và mở sách ra nào!”
Nam is late. "May I come in?"|Nam đến muộn. “Em vào được không ạ?”
"Yes, you can," says Ms Hoa.|“Được, em vào đi,” cô Hoa nói.`, `
Who is late?|Nam|Ms Hoa|Berry
What does Nam say?|May I come in?|Sit down!|Goodbye.`);

  U(8, "My school things", "Đồ dùng học tập", "Nói mình có gì, hỏi bạn có gì.", "Khẳng định: I have a pen. Phủ định khi trả lời ngắn: No, I don't.", `
book|📗|quyển sách|I have a book.|Tớ có một quyển sách.
eraser|ve:tay|cục tẩy|I have an eraser.|Tớ có một cục tẩy.
notebook|📓|quyển vở|My notebook is new.|Quyển vở của tớ mới.
pen|🖊️|bút mực|Do you have a pen?|Bạn có bút không?
pencil|✏️|bút chì|This is my pencil.|Đây là bút chì của tớ.
pencil case|👝|hộp bút|I have a pink pencil case.|Tớ có hộp bút màu hồng.
ruler|📏|thước kẻ|It's a long ruler.|Đó là chiếc thước dài.
school bag|🎒|cặp sách|My school bag is blue.|Cặp sách của tớ màu xanh.`,
    [["I have a ruler.", "", "Nói mình có gì"], ["Do you have a pen?", "Yes, I do. / No, I don't.", "Hỏi bạn có gì"]],
    [["oo (ngắn)", "Tròn môi, đọc “u” thật ngắn.", ["book", "look", "good"]], ["a (dài)", "Đọc “ây”, miệng khép dần.", ["eraser", "name", "face"]]], `
Berry|Do you have a pencil, Cherry?|Bạn có bút chì không, Cherry?
Cherry|Yes, I do. Here you are.|Có. Của bạn đây.
Berry|Thank you. Do you have an eraser?|Cảm ơn. Bạn có tẩy không?
Cherry|No, I don't. I have a ruler.|Không. Tớ có thước kẻ.
Berry|It's OK. Let's draw!|Không sao. Mình vẽ nào!`, `
I ___ a notebook.|have|has|am|Tớ có một quyển vở.
Do you have ___ eraser?|an|a|two|Bạn có cục tẩy không?
Do you have a pen? - No, I ___.|don't|do|am|Bạn có bút không? - Không.
My books are in my school ___. (🎒)|bag|pen|ruler|Sách của tớ ở trong cặp.`, `
Do you have a ruler?|Yes, I do.|Yes, it is.|It's a ruler.
Do you have a book?|No, I don't.|No, it isn't.|I'm a book.
Here you are.|Thank you.|Yes, I do.|How are you?`, `
I / have / a school bag.|Tớ có một chiếc cặp.
Do / you / have / a pencil?|Bạn có bút chì không?
No, / I / don't.|Không.`, `
This is my school bag. It is purple.|Đây là cặp sách của tớ. Nó màu tím.
I have three books and two notebooks.|Tớ có ba quyển sách và hai quyển vở.
I have a pencil case, too.|Tớ còn có một hộp bút.
In it, I have a pen, a pencil and a ruler.|Trong đó tớ có bút mực, bút chì và thước.
I don't have an eraser. Oh no!|Tớ không có tẩy. Ôi không!`, `
How many books do I have?|three|two|one
What do I not have?|an eraser|a pen|a ruler`);

  U(9, "Colours", "Màu sắc", "Hỏi và nói màu của một vật, nhiều vật.", "Một vật: It's red. Nhiều vật: They're red.", `
black|mau:#2b2b33|màu đen|My hair is black.|Tóc tớ màu đen.
blue|mau:#2f7fe0|màu xanh dương|The sky is blue.|Bầu trời màu xanh.
brown|mau:#8b5a34|màu nâu|The bear is brown.|Con gấu màu nâu.
green|mau:#3faa55|màu xanh lá|Leaves are green.|Lá cây màu xanh.
orange|mau:#f58a1f|màu cam|It's orange.|Nó màu cam.
red|mau:#dd2c3c|màu đỏ|The apple is red.|Quả táo màu đỏ.
white|mau:#ffffff|màu trắng|Milk is white.|Sữa màu trắng.
yellow|mau:#ffd22e|màu vàng|The sun is yellow.|Mặt trời màu vàng.
colour|🌈|màu sắc|What colour is it?|Nó màu gì?`,
    [["What colour is it?", "It's green.", "Hỏi màu của một vật"], ["What colour are they?", "They're yellow.", "Hỏi màu của nhiều vật"]],
    [["bl", "Đọc b rồi lướt nhanh sang l.", ["blue", "black", "blow"]], ["br", "Đọc b rồi cong lưỡi sang r.", ["brown", "brother", "bread"]]], `
Cherry|Look! I have a box.|Nhìn này! Tớ có một cái hộp.
Berry|What colour is it?|Nó màu gì?
Cherry|It's red. I have pencils in it.|Màu đỏ. Tớ có bút chì ở trong.
Berry|What colour are they?|Chúng màu gì?
Cherry|They're blue, green and yellow.|Xanh dương, xanh lá và vàng.
Berry|They're beautiful!|Đẹp quá!`, `
What colour ___ it?|is|are|am|Nó màu gì?
What colour are ___?|they|it|he|Chúng màu gì?
They're ___. (🍋🍋)|yellow|blue|black|Chúng màu vàng.
___ red. (🍎)|It's|They're|I'm|Nó màu đỏ.`, `
What colour is it? (🍊)|It's orange.|They're orange.|It's a pen.
What colour are they? (🍃🍃)|They're green.|It's green.|Yes, they are.
What colour is your bag?|It's brown.|I have a bag.|It's a bag.`, `
What / colour / is / it?|Nó màu gì?
What / colour / are / they?|Chúng màu gì?
They're / white / and / blue.|Chúng màu trắng và xanh.`, `
Look at the rainbow!|Nhìn cầu vồng kìa!
It has red, orange and yellow.|Nó có màu đỏ, cam và vàng.
It has green, blue and purple, too.|Nó có cả màu xanh lá, xanh dương và tím.
The clouds are white.|Những đám mây màu trắng.
Berry draws the rainbow. She is happy.|Berry vẽ cầu vồng. Bạn ấy rất vui.`, `
What colour are the clouds?|white|black|brown
What does Berry draw?|the rainbow|the sun|a cat`);

  U(10, "Break time activities", "Giờ ra chơi", "Hỏi và nói em làm gì vào giờ ra chơi.", "Các môn thể thao đi với play: play football. Trò chuyện là chat, giải ô chữ là do word puzzles.", `
break time|🔔|giờ ra chơi|I play at break time.|Tớ chơi vào giờ ra chơi.
chat|💬|trò chuyện|We chat at break time.|Chúng tớ trò chuyện giờ ra chơi.
do word puzzles|🧩|giải ô chữ|I do word puzzles.|Tớ giải ô chữ.
badminton|🏸|cầu lông|I play badminton.|Tớ chơi cầu lông.
basketball|🏀|bóng rổ|Ben plays basketball.|Ben chơi bóng rổ.
chess|♟️|cờ vua|Let's play chess.|Mình chơi cờ vua đi.
football|⚽|bóng đá|I play football.|Tớ chơi bóng đá.
table tennis|🏓|bóng bàn|Dad plays table tennis.|Bố chơi bóng bàn.
volleyball|🏐|bóng chuyền|They play volleyball.|Họ chơi bóng chuyền.`,
    [["What do you do at break time?", "I play chess.", "Hỏi làm gì giờ ra chơi"], ["I chat with my friends at break time.", "", "Kể việc mình làm"]],
    [["f", "Răng trên chạm nhẹ môi dưới rồi thổi hơi, giống ph.", ["football", "face", "five"]], ["v", "Răng trên chạm môi dưới và rung cổ họng.", ["volleyball", "van", "very"]]], `
Berry|What do you do at break time?|Giờ ra chơi bạn làm gì?
Cherry|I play badminton. And you?|Tớ chơi cầu lông. Còn bạn?
Berry|I do word puzzles.|Tớ giải ô chữ.
Cherry|Do you like chess?|Bạn có thích cờ vua không?
Berry|Yes, I do. Let's play chess!|Có. Mình chơi cờ vua đi!`, `
What do you ___ at break time?|do|play|are|Giờ ra chơi bạn làm gì?
I ___ football.|play|do|chat|Tớ chơi bóng đá.
I ___ word puzzles.|do|play|chat|Tớ giải ô chữ.
We ___ with our friends.|chat|play chess|do|Chúng tớ trò chuyện với các bạn.`, `
What do you do at break time?|I play volleyball.|It's volleyball.|I'm fine.
Let's play table tennis.|OK, let's go.|I'm nine.|They're red.
Do you like basketball?|Yes, I do.|Yes, it is.|It's white.`, `
What / do you / do / at break time?|Giờ ra chơi bạn làm gì?
I / play / basketball.|Tớ chơi bóng rổ.
I / chat / with my friends.|Tớ trò chuyện với bạn.`, `
It's break time!|Đến giờ ra chơi rồi!
Minh and Ben play football.|Minh và Ben chơi bóng đá.
Mary and Lucy play badminton.|Mary và Lucy chơi cầu lông.
Linh does word puzzles in the classroom.|Linh giải ô chữ trong lớp.
I chat with my friend. We are happy.|Tớ trò chuyện với bạn. Chúng tớ rất vui.`, `
Who plays football?|Minh and Ben|Mary and Lucy|Linh
What does Linh do?|word puzzles|badminton|football`);

  U(11, "My family", "Gia đình tớ", "Hỏi về người thân và tuổi của họ.", "Nam thì He's, nữ thì She's. Hỏi tuổi: How old is he / she?", `
father|👨|bố|This is my father.|Đây là bố tớ.
mother|👩|mẹ|My mother is kind.|Mẹ tớ hiền.
brother|👦|anh, em trai|He's my brother.|Đó là anh trai tớ.
sister|👧|chị, em gái|She's my sister.|Đó là em gái tớ.
family|👨‍👩‍👧‍👦|gia đình|I love my family.|Tớ yêu gia đình tớ.
eleven|so:11|số mười một|She's eleven.|Chị ấy mười một tuổi.
twelve|so:12|số mười hai|He's twelve years old.|Anh ấy mười hai tuổi.
fifteen|so:15|số mười lăm|My brother is fifteen.|Anh tớ mười lăm tuổi.
twenty|so:20|số hai mươi|I have twenty pens.|Tớ có hai mươi cây bút.`,
    [["Who's this?", "It's my mother.", "Hỏi về người ở gần"], ["Who's that?", "It's my brother.", "Hỏi về người ở xa"], ["How old is she?", "She's twelve years old.", "Hỏi tuổi của người khác"]],
    [["o (dài)", "Đọc “âu”, tròn môi dần.", ["old", "no", "go"]], ["ure", "Đọc sh rồi “o” dài, nhẹ.", ["sure"]]], `
Berry|Who's this?|Đây là ai?
Cherry|It's my sister.|Đó là chị tớ.
Berry|How old is she?|Chị ấy bao nhiêu tuổi?
Cherry|She's twelve years old.|Chị ấy mười hai tuổi.
Berry|Is that your father?|Kia có phải bố bạn không?
Cherry|Sure! He's my father.|Đúng rồi! Đó là bố tớ.`, `
___ this? - It's my mother.|Who's|What|How|Đây là ai? - Đó là mẹ tớ.
How old is he? - ___ fifteen.|He's|She's|I'm|Anh ấy bao nhiêu tuổi? - Anh ấy mười lăm tuổi.
How old ___ she?|is|are|am|Chị ấy bao nhiêu tuổi?
This is my ___. She is ten. (👧)|sister|brother|father|Đây là chị tớ. Chị ấy mười tuổi.`, `
Who's that?|It's my father.|He's twelve.|Yes, I do.
How old is your sister?|She's eleven.|He's eleven.|It's my sister.
Is this your brother?|Yes, it is.|He's twenty.|They're red.`, `
Who's / this?|Đây là ai?
It's / my / brother.|Đó là anh trai tớ.
How old / is / she?|Chị ấy bao nhiêu tuổi?
He's / twenty / years old.|Anh ấy hai mươi tuổi.`, `
This is a photo of my family.|Đây là ảnh gia đình tớ.
This is my father and this is my mother.|Đây là bố tớ và đây là mẹ tớ.
My brother is fifteen years old.|Anh tớ mười lăm tuổi.
My little sister is three.|Em gái tớ ba tuổi.
I'm eight. I love my family.|Tớ tám tuổi. Tớ yêu gia đình tớ.`, `
How old is the brother?|fifteen|three|eight
Who is three years old?|the little sister|the mother|the brother`);

  U(12, "Jobs", "Nghề nghiệp", "Hỏi và nói về nghề của người thân.", "Nói nghề phải có a hoặc an: He's a doctor. Hỏi nam: his job, hỏi nữ: her job.", `
cook|👨‍🍳|đầu bếp|He's a cook.|Chú ấy là đầu bếp.
doctor|👩‍⚕️|bác sĩ|She's a doctor.|Cô ấy là bác sĩ.
driver|🚕|lái xe|My uncle is a driver.|Chú tớ là lái xe.
farmer|👩‍🌾|nông dân|The farmer has a cow.|Bác nông dân có một con bò.
nurse|ve:yta|y tá|She's a nurse.|Cô ấy là y tá.
singer|👩‍🎤|ca sĩ|I like that singer.|Tớ thích ca sĩ đó.
teacher|👩‍🏫|giáo viên|My mother is a teacher.|Mẹ tớ là giáo viên.
worker|👷|công nhân|He's a worker.|Chú ấy là công nhân.
job|💼|nghề nghiệp|What's her job?|Cô ấy làm nghề gì?`,
    [["What's his job?", "He's a driver.", "Hỏi nghề của nam"], ["What's her job?", "She's a nurse.", "Hỏi nghề của nữ"], ["Is he a cook?", "Yes, he is. / No, he isn't. He's a farmer.", "Hỏi có phải nghề đó không"]],
    [["er (cuối từ)", "Đọc “ơ” thật nhẹ.", ["mother", "teacher", "driver"]], ["or (cuối từ)", "Cũng đọc “ơ” thật nhẹ.", ["doctor", "actor"]]], `
Cherry|Who's that, Berry?|Kia là ai thế, Berry?
Berry|It's my mother.|Đó là mẹ tớ.
Cherry|What's her job?|Mẹ bạn làm nghề gì?
Berry|She's a doctor. Is your mother a doctor?|Mẹ tớ là bác sĩ. Mẹ bạn có phải bác sĩ không?
Cherry|No, she isn't. She's a teacher.|Không. Mẹ tớ là giáo viên.`, `
What's ___ job? (👨)|his|her|he|Chú ấy làm nghề gì?
She's ___ nurse.|a|an|two|Cô ấy là y tá.
Is she a singer? - Yes, she ___.|is|isn't|does|Cô ấy là ca sĩ à? - Đúng vậy.
He grows rice. He's a ___.|farmer|singer|nurse|Bác ấy trồng lúa. Bác ấy là nông dân.`, `
What's his job?|He's a worker.|She's a worker.|It's a job.
Is he a driver?|No, he isn't.|No, she isn't.|He's my brother.
What's her job?|She's a teacher.|He's a teacher.|She's eleven.`, `
What's / her / job?|Cô ấy làm nghề gì?
She's / a / doctor.|Cô ấy là bác sĩ.
Is / he / a / farmer?|Bác ấy có phải nông dân không?`, `
My name's Nam. This is my family.|Tớ tên là Nam. Đây là gia đình tớ.
My father is a farmer. He has many hens.|Bố tớ là nông dân. Bố có nhiều gà mái.
My mother is a cook. Her food is yummy.|Mẹ tớ là đầu bếp. Đồ ăn mẹ nấu rất ngon.
My brother is a driver. He drives a bus.|Anh tớ là lái xe. Anh lái xe buýt.
I want to be a singer!|Tớ muốn làm ca sĩ!`, `
What's his father's job?|a farmer|a cook|a driver
What does Nam want to be?|a singer|a doctor|a teacher`);

  U(13, "My house", "Ngôi nhà của tớ", "Hỏi vị trí các phòng và đồ vật.", "Một thứ: Where's … It's … Nhiều thứ: Where are … They're … in là trong, on là trên.", `
house|🏠|ngôi nhà|This is my house.|Đây là nhà tớ.
bathroom|🛁|phòng tắm|The bathroom is there.|Phòng tắm ở kia.
bedroom|🛏️|phòng ngủ|Where's the bedroom?|Phòng ngủ ở đâu?
kitchen|🍽️|nhà bếp|Mum is in the kitchen.|Mẹ ở trong bếp.
living room|🛋️|phòng khách|It's in the living room.|Nó ở trong phòng khách.
chair|🪑|cái ghế|The cat is on the chair.|Con mèo ở trên ghế.
lamp|💡|cái đèn|The lamp is on the desk.|Cái đèn ở trên bàn học.
table|ve:ban|cái bàn|The books are on the table.|Sách ở trên bàn.
here|📍|ở đây|It's here.|Nó ở đây.
there|👉|ở kia|It's there.|Nó ở kia.`,
    [["Where's the kitchen?", "It's here. / It's there.", "Hỏi một phòng ở đâu"], ["Where are the chairs?", "They're in the living room.", "Hỏi nhiều thứ ở đâu"], ["Where's the lamp?", "It's on the table.", "in: ở trong, on: ở trên"]],
    [["ou", "Đọc “ao”, miệng mở rồi tròn lại.", ["house", "mouth", "out"]], ["ow", "Cũng đọc “ao”.", ["brown", "now", "cow"]]], `
Berry|Your house is nice!|Nhà bạn đẹp quá!
Cherry|Thank you. This is the living room.|Cảm ơn. Đây là phòng khách.
Berry|Where's your bedroom?|Phòng ngủ của bạn ở đâu?
Cherry|It's there. Come in!|Ở kia. Vào đi!
Berry|Where are your books?|Sách của bạn ở đâu?
Cherry|They're on the table.|Ở trên bàn.`, `
Where's the lamp? - It's ___ the table. (trên)|on|in|at|Cái đèn ở đâu? - Ở trên bàn.
Where ___ the chairs?|are|is|am|Những cái ghế ở đâu?
The bed is ___ the bedroom. (trong)|in|on|up|Cái giường ở trong phòng ngủ.
___ in the kitchen. (nhiều cái ghế)|They're|It's|He's|Chúng ở trong bếp.`, `
Where's the bathroom?|It's there.|They're there.|Yes, it is.
Where are the books?|They're on the table.|It's on the table.|They're red.
Is this the kitchen?|Yes, it is.|It's on the chair.|I'm in the house.`, `
Where's / the / living room?|Phòng khách ở đâu?
The lamp / is / on / the table.|Cái đèn ở trên bàn.
They're / in / the kitchen.|Chúng ở trong bếp.`, `
Where is Miu? Miu is my cat.|Miu đâu rồi? Miu là mèo của tớ.
Is Miu in the kitchen? No.|Miu ở trong bếp à? Không.
Is Miu on the chair? No.|Miu ở trên ghế à? Không.
Is Miu in the bathroom? No!|Miu ở trong phòng tắm à? Không!
Miu is in the bedroom, on my bed!|Miu ở trong phòng ngủ, trên giường của tớ!`, `
What is Miu?|a cat|a dog|a chair
Where is Miu?|on the bed|in the kitchen|in the bathroom`);

  U(14, "My bedroom", "Phòng ngủ của tớ", "Nói trong phòng có gì, đồ vật trông thế nào.", "Một thứ: There's a … Nhiều thứ: There are two …s.", `
bed|🛏️|cái giường|My bed is big.|Giường của tớ to.
desk|ve:banhoc|bàn học|There's a desk in the room.|Có một bàn học trong phòng.
door|🚪|cái cửa|The door is white.|Cái cửa màu trắng.
window|ve:cuaso|cửa sổ|There are two windows.|Có hai cửa sổ.
room|🏠|căn phòng|This room is nice.|Căn phòng này đẹp.
big|🐘|to, lớn|The bed is big.|Cái giường to.
small|🐜|nhỏ|The chair is small.|Cái ghế nhỏ.
new|✨|mới|My desk is new.|Bàn học của tớ mới.
old|🏚️|cũ|The door is old.|Cái cửa cũ.`,
    [["There's a desk in the room.", "", "Có một thứ"], ["There are two windows in the room.", "", "Có nhiều thứ, thêm s"], ["The bed is big.", "The windows are small.", "Tả đồ vật"]],
    [["oo (dài)", "Tròn môi, đọc “u” kéo dài.", ["room", "school", "zoo"]], ["oor", "Đọc “o” dài.", ["door", "floor"]]], `
Cherry|Come in! This is my bedroom.|Vào đi! Đây là phòng ngủ của tớ.
Berry|Wow! There's a big bed.|Ồ! Có cái giường to quá.
Cherry|There are two windows, too.|Còn có hai cửa sổ nữa.
Berry|Is the desk new?|Bàn học mới à?
Cherry|Yes. The desk is new, but the lamp is old.|Ừ. Bàn mới nhưng đèn thì cũ.`, `
There ___ a bed in the room.|is|are|have|Có một cái giường trong phòng.
There are two ___.|windows|window|a window|Có hai cửa sổ.
The door ___ big.|is|are|have|Cái cửa to.
The chairs ___ small.|are|is|has|Những cái ghế nhỏ.`, `
Is the bed big?|No, it isn't. It's small.|No, they aren't.|There's a bed.
How many windows are there?|There are two.|There's a door.|They're old.
Is your desk new?|Yes, it is.|Yes, I do.|It's a desk.`, `
There's / a door / in / the room.|Có một cái cửa trong phòng.
There are / two / chairs.|Có hai cái ghế.
The desk / is / new.|Bàn học mới.`, `
This is my bedroom. It is small but nice.|Đây là phòng ngủ của tớ. Nó nhỏ nhưng xinh.
There's a bed, a desk and a chair.|Có một cái giường, một bàn học và một cái ghế.
There are two windows. They are big.|Có hai cửa sổ. Chúng to.
There are three dolls on my bed.|Có ba con búp bê trên giường của tớ.
I like my room.|Tớ thích phòng của tớ.`, `
How many windows are there?|two|three|one
What is on the bed?|three dolls|a desk|a cat`);

  U(15, "At the dining table", "Bên bàn ăn", "Mời đồ ăn, thức uống; nói muốn ăn uống gì.", "Mời: Would you like some …? Nhận: Yes, please. Từ chối: No, thanks.", `
bean|ve:dau|hạt đậu|Would you like some beans?|Bạn ăn đậu nhé?
bread|🍞|bánh mì|I'd like some bread.|Tớ muốn ăn bánh mì.
chicken|🍗|thịt gà|The chicken is yummy.|Thịt gà ngon.
egg|🥚|quả trứng|I have an egg.|Tớ có một quả trứng.
fish|🐟|cá|Would you like some fish?|Bạn ăn cá nhé?
juice|🧃|nước ép|I'd like some juice.|Tớ muốn uống nước ép.
meat|🥩|thịt|Dad likes meat.|Bố thích thịt.
milk|🥛|sữa|Drink your milk!|Uống sữa đi nào!
rice|🍚|cơm|I like rice.|Tớ thích cơm.
water|💧|nước|Some water, please.|Cho tớ xin nước.`,
    [["Would you like some milk?", "Yes, please. / No, thanks.", "Mời ăn uống"], ["What would you like to eat?", "I'd like some rice, please.", "Hỏi muốn ăn gì"], ["What would you like to drink?", "I'd like some juice, please.", "Hỏi muốn uống gì"]],
    [["ea (ngắn)", "Đọc “e” ngắn.", ["bread", "head"]], ["ea (dài)", "Đọc “i” kéo dài, cười rộng miệng.", ["meat", "eat", "read"]]], `
Berry|I'm hungry.|Tớ đói quá.
Cherry|What would you like to eat?|Bạn muốn ăn gì?
Berry|I'd like some bread, please.|Cho tớ bánh mì nhé.
Cherry|Would you like some milk?|Bạn uống sữa không?
Berry|No, thanks. I'd like some juice.|Không, cảm ơn. Tớ muốn nước ép.
Cherry|Here you are.|Của bạn đây.`, `
Would you ___ some fish?|like|likes|have|Bạn ăn cá nhé?
What would you like to ___? (🥛)|drink|eat|play|Bạn muốn uống gì?
I'd like some ___, please. (🍚)|rice|milk|water|Cho tớ ít cơm nhé.
Would you like some beans? - No, ___.|thanks|please|I do|Bạn ăn đậu không? - Không, cảm ơn.`, `
Would you like some chicken?|Yes, please.|Yes, it is.|It's chicken.
What would you like to drink?|I'd like some water, please.|I'd like some meat, please.|No, thanks.
What would you like to eat?|I'd like some eggs, please.|I'd like some juice, please.|It's yummy.`, `
Would you / like / some / bread?|Bạn ăn bánh mì nhé?
I'd like / some / juice, / please.|Cho tớ nước ép nhé.
What / would you like / to eat?|Bạn muốn ăn gì?`, `
It's lunchtime. My family is at the table.|Đến giờ ăn trưa. Gia đình tớ ngồi bên bàn ăn.
There is rice, fish and chicken.|Có cơm, cá và thịt gà.
"Would you like some fish?" asks Mum.|“Con ăn cá không?” mẹ hỏi.
"Yes, please!" I say.|“Có ạ!” tớ nói.
My brother would like some juice.|Em trai tớ muốn uống nước ép.
Lunch is yummy!|Bữa trưa ngon tuyệt!`, `
What does Mum ask about?|fish|milk|bread
What would the brother like?|some juice|some rice|some meat`);

  U(16, "My pets", "Thú cưng của tớ", "Hỏi bạn có con vật nào không, có mấy con.", "Hỏi thì dùng any: Do you have any cats? Hỏi số lượng: How many … do you have?", `
bird|🐦|con chim|I have a bird.|Tớ có một con chim.
cat|🐱|con mèo|My cat is white.|Mèo của tớ màu trắng.
dog|🐶|con chó|The dog is big.|Con chó to.
goldfish|🐠|cá vàng|I have five goldfish.|Tớ có năm con cá vàng.
parrot|🦜|con vẹt|The parrot can talk.|Con vẹt biết nói.
rabbit|🐰|con thỏ|I have two rabbits.|Tớ có hai con thỏ.
many|🐝🐝🐝|nhiều|How many cats do you have?|Bạn có mấy con mèo?
some|🐝🐝|một vài|I have some birds.|Tớ có vài con chim.
pet|🐕|thú cưng|Do you have a pet?|Bạn có thú cưng không?`,
    [["Do you have any cats?", "Yes, I do. / No, I don't.", "Hỏi có con nào không"], ["How many rabbits do you have?", "I have two.", "Hỏi số lượng"]],
    [["o (ngắn)", "Mở miệng tròn, đọc “o” ngắn.", ["dog", "hot", "box"]], ["o (dài)", "Đọc “âu”, tròn môi dần.", ["goldfish", "old", "nose"]]], `
Cherry|Do you have any pets, Berry?|Bạn có thú cưng không, Berry?
Berry|Yes, I do. I have some rabbits.|Có. Tớ có mấy con thỏ.
Cherry|How many rabbits do you have?|Bạn có mấy con thỏ?
Berry|I have two. They're white.|Tớ có hai con. Chúng màu trắng.
Cherry|So cute! I have a parrot.|Dễ thương quá! Tớ có một con vẹt.`, `
Do you have ___ dogs?|any|a|one|Bạn có con chó nào không?
How ___ birds do you have?|many|old|some|Bạn có mấy con chim?
I have two ___.|cats|cat|a cat|Tớ có hai con mèo.
I have ___ goldfish.|some|any|how|Tớ có vài con cá vàng.`, `
Do you have any parrots?|No, I don't.|No, it isn't.|I have a parrot, please.
How many dogs do you have?|I have one.|I'm one.|Yes, I do.
Do you have any pets?|Yes, I do. I have a cat.|Yes, it is.|They're pets.`, `
Do you / have / any / rabbits?|Bạn có con thỏ nào không?
How many / goldfish / do you / have?|Bạn có mấy con cá vàng?
I / have / three / birds.|Tớ có ba con chim.`, `
I have a lot of pets.|Tớ có rất nhiều thú cưng.
I have one dog. His name is Vang.|Tớ có một con chó. Tên nó là Vàng.
I have two cats and four goldfish.|Tớ có hai con mèo và bốn con cá vàng.
My cats look at the goldfish all day!|Mấy con mèo nhìn cá vàng cả ngày!
I don't have any rabbits.|Tớ không có con thỏ nào.`, `
How many cats do I have?|two|four|one
What do I not have?|rabbits|cats|goldfish`);

  U(17, "Our toys", "Đồ chơi của chúng mình", "Nói bạn khác có đồ chơi gì.", "He và She đi với has. They, I, We, You đi với have.", `
bus|🚌|xe buýt|He has a bus.|Bạn ấy có xe buýt.
car|🚗|ô tô|The car is red.|Chiếc ô tô màu đỏ.
kite|🪁|con diều|She has a kite.|Bạn ấy có con diều.
plane|✈️|máy bay|They have a plane.|Các bạn ấy có máy bay.
ship|🚢|tàu thủy|It's a big ship.|Đó là con tàu to.
teddy bear|🧸|gấu bông|I have a teddy bear.|Tớ có gấu bông.
toy|🪀|đồ chơi|These are my toys.|Đây là đồ chơi của tớ.
train|🚂|tàu hỏa|The train is long.|Đoàn tàu dài.
truck|🚚|xe tải|He has two trucks.|Bạn ấy có hai xe tải.`,
    [["She has a teddy bear.", "", "Một bạn nữ có gì"], ["He has a truck.", "", "Một bạn nam có gì"], ["They have some kites.", "", "Nhiều bạn có gì"]],
    [["i (dài)", "Đọc “ai”.", ["kite", "bike", "five"]], ["oy", "Đọc “oi”.", ["toy", "boy", "joy"]]], `
Berry|Look at Minh! He has a plane.|Nhìn Minh kìa! Bạn ấy có máy bay.
Cherry|And Mary has a teddy bear.|Còn Mary có gấu bông.
Berry|What do Ben and Bill have?|Ben và Bill có gì?
Cherry|They have some trucks.|Các bạn ấy có mấy chiếc xe tải.
Berry|I have a kite. Let's play!|Tớ có diều. Chơi nào!`, `
She ___ a ship.|has|have|is|Bạn ấy có con tàu thủy.
They ___ two trains.|have|has|are|Các bạn ấy có hai đoàn tàu.
___ has a car. (👦)|He|They|I|Bạn ấy có ô tô.
I ___ a teddy bear.|have|has|am|Tớ có gấu bông.`, `
What toys does she have?|She has a kite.|She have a kite.|They have a kite.
What toys do they have?|They have some buses.|He has some buses.|It's a bus.
Do you have a plane?|No, I don't.|No, she doesn't.|He has a plane.`, `
He / has / a / truck.|Bạn ấy có xe tải.
They / have / some / kites.|Các bạn ấy có mấy con diều.
She / has / a teddy bear.|Bạn ấy có gấu bông.`, `
This is our toy box.|Đây là hộp đồ chơi của chúng tớ.
Berry has a teddy bear. It is pink.|Berry có gấu bông. Nó màu hồng.
Minh has a train and a ship.|Minh có tàu hỏa và tàu thủy.
Lucy and Mai have some kites.|Lucy và Mai có mấy con diều.
We share our toys. Sharing is fun!|Chúng tớ chơi chung đồ chơi. Chia sẻ thật vui!`, `
Who has a train?|Minh|Berry|Lucy
What do Lucy and Mai have?|some kites|a ship|a teddy bear`);

  U(18, "Playing and doing", "Đang chơi, đang làm", "Nói và hỏi việc đang làm ngay lúc này.", "Việc đang diễn ra: I'm + động từ thêm -ing.", `
dancing|💃|đang múa|I'm dancing.|Tớ đang múa.
drawing a picture|🖍️|đang vẽ tranh|I'm drawing a picture.|Tớ đang vẽ tranh.
listening to music|🎧|đang nghe nhạc|I'm listening to music.|Tớ đang nghe nhạc.
playing basketball|⛹️|đang chơi bóng rổ|I'm playing basketball.|Tớ đang chơi bóng rổ.
reading|📖|đang đọc|I'm reading a book.|Tớ đang đọc sách.
singing|🎤|đang hát|I'm singing.|Tớ đang hát.
watching TV|📺|đang xem ti vi|I'm watching TV.|Tớ đang xem ti vi.
writing|✍️|đang viết|I'm writing.|Tớ đang viết.`,
    [["What are you doing?", "I'm reading.", "Hỏi bạn đang làm gì"], ["I'm drawing a picture.", "", "Nói mình đang làm gì"]],
    [["n (cuối từ)", "Đầu lưỡi chạm lợi trên và giữ lại.", ["listen", "pen", "ten"]], ["ng", "Giống âm “ng” cuối từ tiếng Việt.", ["singing", "long", "song"]]], `
Cherry|Hello, Berry. What are you doing?|A lô Berry. Bạn đang làm gì đấy?
Berry|I'm drawing a picture. And you?|Tớ đang vẽ tranh. Còn bạn?
Cherry|I'm listening to music.|Tớ đang nghe nhạc.
Berry|Are you dancing, too?|Bạn có đang múa không?
Cherry|Yes, I am! It's fun.|Có! Vui lắm.`, `
What are you ___?|doing|do|does|Bạn đang làm gì?
I'm ___ TV.|watching|watch|watches|Tớ đang xem ti vi.
___ writing.|I'm|I|My|Tớ đang viết.
I'm listening ___ music.|to|in|on|Tớ đang nghe nhạc.`, `
What are you doing?|I'm singing.|I sing at break time.|I'm eight.
Are you reading?|Yes, I am.|Yes, I do.|It's a book.
What are you doing, Ben?|I'm playing basketball.|I like basketball, please.|He's Ben.`, `
What / are you / doing?|Bạn đang làm gì?
I'm / watching / TV.|Tớ đang xem ti vi.
I'm / drawing / a / picture.|Tớ đang vẽ tranh.`, `
It is Sunday. I'm at home.|Hôm nay là chủ nhật. Tớ ở nhà.
I'm drawing a picture of a cat.|Tớ đang vẽ một con mèo.
My mother is reading a book.|Mẹ tớ đang đọc sách.
My father is watching TV.|Bố tớ đang xem ti vi.
My sister is singing. She is loud!|Em tớ đang hát. Em hát to lắm!`, `
What am I doing?|drawing a picture|watching TV|reading
Who is reading?|my mother|my father|my sister`);

  U(19, "Outdoor activities", "Hoạt động ngoài trời", "Nói người khác đang làm gì ở ngoài trời.", "He's / She's + động từ thêm -ing. Hỏi: What's he / she doing?", `
cycling|🚴‍♀️|đạp xe|She's cycling.|Bạn ấy đang đạp xe.
flying a kite|🪁|thả diều|He's flying a kite.|Bạn ấy đang thả diều.
painting|🎨|vẽ tranh|She's painting.|Bạn ấy đang vẽ.
playing badminton|🏸|chơi cầu lông|He's playing badminton.|Bạn ấy đang chơi cầu lông.
running|🏃|chạy|He's running.|Bạn ấy đang chạy.
skating|ve:truot|trượt pa-tanh|She's skating.|Bạn ấy đang trượt pa-tanh.
skipping|ve:nhayday|nhảy dây|She's skipping.|Bạn ấy đang nhảy dây.
walking|🚶|đi bộ|He's walking.|Bác ấy đang đi bộ.`,
    [["What's he doing?", "He's running.", "Hỏi bạn nam đang làm gì"], ["What's she doing?", "She's skipping.", "Hỏi bạn nữ đang làm gì"]],
    [["pl", "Đọc p rồi lướt nhanh sang l.", ["play", "plane", "plate"]], ["fl", "Đọc f rồi lướt nhanh sang l.", ["fly", "flower", "flag"]]], `
Berry|The park is fun today!|Công viên hôm nay vui quá!
Cherry|Look at Mary. What's she doing?|Nhìn Mary kìa. Bạn ấy đang làm gì?
Berry|She's skipping.|Bạn ấy đang nhảy dây.
Cherry|What's Ben doing?|Ben đang làm gì?
Berry|He's flying a kite.|Bạn ấy đang thả diều.
Cherry|Let's play, too!|Mình cũng chơi đi!`, `
What's she ___?|doing|do|does|Bạn ấy đang làm gì?
___ cycling. (👦)|He's|She's|They|Bạn ấy đang đạp xe.
She's ___ a kite.|flying|fly|flies|Bạn ấy đang thả diều.
What's ___ doing? (👧)|she|he|you|Bạn ấy đang làm gì?`, `
What's he doing?|He's walking.|She's walking.|He walks, please.
What's she doing?|She's skating.|He's skating.|She's nine.
Is he running?|Yes, he is.|Yes, he does.|Yes, I am.`, `
What's / she / doing?|Bạn ấy đang làm gì?
He's / playing / badminton.|Bạn ấy đang chơi cầu lông.
She's / flying / a / kite.|Bạn ấy đang thả diều.`, `
We are in the park. It is sunny.|Chúng tớ ở công viên. Trời nắng.
Minh is cycling. He is fast!|Minh đang đạp xe. Bạn ấy đi nhanh lắm!
Linh is painting a tree.|Linh đang vẽ một cái cây.
Lucy is skipping. One, two, three!|Lucy đang nhảy dây. Một, hai, ba!
My grandpa is walking with his dog.|Ông tớ đang đi bộ với con chó.`, `
What is Linh doing?|painting|cycling|skipping
Who is walking?|grandpa|Minh|Lucy`);

  U(20, "At the zoo", "Ở vườn thú", "Nói nhìn thấy con vật gì, nó đang làm gì.", "I can see a tiger: tớ nhìn thấy một con hổ. Sau can, động từ giữ nguyên.", `
elephant|🐘|con voi|I can see an elephant.|Tớ nhìn thấy một con voi.
horse|🐴|con ngựa|The horse is brown.|Con ngựa màu nâu.
monkey|🐒|con khỉ|The monkey is swinging.|Con khỉ đang đu cành.
peacock|🦚|con công|The peacock is dancing.|Con công đang múa.
tiger|🐯|con hổ|The tiger is big.|Con hổ to.
climbing|🧗|đang leo trèo|It's climbing a tree.|Nó đang trèo cây.
counting|🔢|đang đếm|I'm counting the birds.|Tớ đang đếm chim.
swinging|ve:dudua|đang đu đưa|It's swinging.|Nó đang đu đưa.
zoo|🦁|vườn thú|We are at the zoo.|Chúng tớ ở vườn thú.`,
    [["What can you see?", "I can see a tiger.", "Hỏi nhìn thấy gì"], ["What's the monkey doing?", "It's climbing.", "Hỏi con vật đang làm gì"]],
    [["a (ngắn, mở rộng)", "Mở rộng miệng, đọc giữa “a” và “e”.", ["parrot", "cat", "black"]], ["a (dài)", "Mở miệng, đọc “a” kéo dài.", ["dancing", "car", "father"]]], `
Cherry|We're at the zoo! What can you see?|Mình đến vườn thú rồi! Bạn thấy gì?
Berry|I can see an elephant. It's big!|Tớ thấy một con voi. To quá!
Cherry|What's the monkey doing?|Con khỉ đang làm gì?
Berry|It's swinging. Ha ha!|Nó đang đu cành. Ha ha!
Cherry|Look! The peacock is dancing.|Nhìn kìa! Con công đang múa.`, `
What ___ you see?|can|are|do you|Bạn nhìn thấy gì?
I can ___ a horse.|see|sees|seeing|Tớ nhìn thấy một con ngựa.
What's the peacock doing? - It's ___.|dancing|dance|dances|Con công đang làm gì? - Nó đang múa.
I can see ___ elephant.|an|a|two|Tớ nhìn thấy một con voi.`, `
What can you see?|I can see a monkey.|I'm a monkey.|It's climbing.
What's the tiger doing?|It's walking.|He's a tiger.|I can see a tiger.
Can you see a parrot?|Yes, I can.|Yes, I do.|It's a zoo.`, `
What / can / you / see?|Bạn nhìn thấy gì?
I / can see / a / peacock.|Tớ nhìn thấy một con công.
The monkey / is / climbing / a tree.|Con khỉ đang trèo cây.`, `
Today we are at the zoo.|Hôm nay chúng tớ ở vườn thú.
I can see two tigers. They are sleeping.|Tớ thấy hai con hổ. Chúng đang ngủ.
The monkeys are climbing and swinging.|Mấy con khỉ đang trèo và đu cành.
One monkey has my banana!|Một con khỉ cầm quả chuối của tớ!
Ben is counting the birds: one, two, three…|Ben đang đếm chim: một, hai, ba…`, `
What are the tigers doing?|sleeping|dancing|climbing
What does the monkey have?|a banana|a bird|a book`);

  const CD = [["Me and my friends", "Tớ và bạn bè", 0], ["Me and my school", "Tớ và trường học", 5], ["Me and my family", "Tớ và gia đình", 10], ["Me and the world around", "Tớ và thế giới", 15]];
  const CHU = "A|apple|🍎|quả táo;B|ball|⚽|quả bóng;C|cat|🐱|con mèo;D|dog|🐶|con chó;E|egg|🥚|quả trứng;F|fish|🐟|con cá;G|girl|👧|bạn gái;H|hat|👒|cái mũ;I|ice cream|🍦|kem;J|juice|🧃|nước ép;K|kite|🪁|con diều;L|lion|🦁|sư tử;M|moon|🌙|mặt trăng;N|nose|👃|cái mũi;O|orange|🍊|quả cam;P|pig|🐷|con lợn;Q|queen|👸|nữ hoàng;R|rabbit|🐰|con thỏ;S|sun|☀️|mặt trời;T|tiger|🐯|con hổ;U|umbrella|☂️|cái ô;V|violin|🎻|đàn vi-ô-lông;W|water|💧|nước;X|box|📦|cái hộp;Y|yo-yo|🪀|con quay yo-yo;Z|zebra|🦓|ngựa vằn".split(";").map(x => x.split("|"));
  const SO = "one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
  window.NEM_TIENG_ANH = window.NEM_TIENG_ANH || {}; // chỗ chứa dữ liệu từ điển mang từ app lớp 7 sang
  window.TIENG_ANH = { units, IPA, chuDe: CD, chuCai: CHU, soDem: SO };
})();
