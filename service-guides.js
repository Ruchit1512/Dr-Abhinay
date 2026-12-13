/* Each guide contains concerns, check-up, risks, and a service-specific FAQ. */
const clinicServiceGuides = {
  'critical-care': [
    'Call 112 in India for severe trouble breathing, chest pain with sweating or breathlessness, or a person who cannot be woken. Sudden face drooping, arm weakness or trouble speaking can be signs of a stroke and need emergency help. Also seek emergency help for heavy bleeding that will not stop or a seizure that does not stop.',
    'For a planned review, the doctor may ask what happened, what treatment you received and how you feel now. Depending on the concern, the doctor may check breathing, pulse, blood pressure or oxygen level and review your hospital reports. If you need continuous monitoring, urgent tests or hospital treatment, the doctor may recommend hospital care.',
    'The risks depend on why you were unwell and the medicines or procedures you received. Tell the doctor about any rash, dizziness or other new symptoms after starting a medicine so they can decide whether it needs review. Severe trouble breathing, swelling of the face or throat, or fainting after a medicine needs emergency help.',
    'Can I use the booking form if someone is seriously unwell right now?', 'Call 112 for a life-threatening emergency in India. Use the form for planned consultations or follow-up after hospital care.'
  ],
  endocrine: [
    'Extra thirst, frequent urination, weight changes or tiredness.',
    'Review of symptoms, medicines and sugar or thyroid reports.',
    'A blood test may leave a small bruise.',
    'Should I fast before coming?', 'Ask the clinic first. Some blood tests need fasting, while others do not.'
  ],
  cardiovascular: [
    'Uneven heartbeat, breathlessness or swelling. High BP often has no symptoms.',
    'Blood pressure and pulse check. An ECG may be discussed.',
    'ECG stickers can sometimes irritate the skin.',
    'Can I bring my home BP readings?', 'Yes. Bring a log if you have one, along with any previous ECG reports.'
  ],
  respiratory: [
    'Ongoing cough, wheezing or shortness of breath.',
    'Chest exam and inhaler review. A breathing test may be discussed.',
    'Ask about the risks of any suggested test or medicine.',
    'Should I bring my inhaler?', 'Yes. Bring the inhaler or a photo of its label and any prior breathing test reports.'
  ],
  gastrointestinal: [
    'Stomach pain, long-lasting diarrhoea or yellow eyes or skin.',
    'The doctor may suggest blood tests, a stool test or a scan.',
    'Ask about test preparation or medicine side effects.',
    'Should I come on an empty stomach?', 'Ask the clinic before your visit. Preparation depends on which test, if any, is planned.'
  ],
  neurological: [
    'Repeated headaches, numbness, shaking, balance changes or past seizures.',
    'The doctor may check strength, balance or sensation.',
    'Tell the doctor about allergies and past side effects.',
    'What information should I note before the visit?', 'If you can, write down when the symptoms started, how long they lasted and what you were doing when they began.'
  ],
  kidney: [
    'Pain or blood when passing urine, swelling or changes in urination.',
    'Blood pressure review and possible blood or urine tests.',
    'A blood test may leave a small bruise.',
    'Do I need to bring a urine sample?', 'Ask the clinic before collecting one. The instructions depend on the test.'
  ],
  joint: [
    'Joint pain, swelling, stiffness or trouble moving.',
    'Joint exam. The doctor may discuss an X-ray or blood test.',
    'Ask about side effects of pain medicines.',
    'Can I bring an old X-ray?', 'Yes. Bring the report and the images if you have them.'
  ],
  infectious: [
    'Fever, chills, rash or loose stools.',
    'The doctor may examine you and suggest tests based on your symptoms.',
    'Mention allergies and medicines already taken.',
    'Should I call before arriving with a fever?', 'You can call the clinic for visit instructions and to confirm availability.'
  ],
  preventive: [
    'A check-up can be useful even when you feel well.',
    'Review of your health history, medicines and previous reports.',
    'Ask what to expect if a test or vaccine is suggested.',
    'Do I need to book a fixed set of tests?', 'Ask the doctor which checks are appropriate for you before booking tests.'
  ],
  cataract: [
    'Cloudy vision, glare or difficulty seeing at night.',
    'Vision and eye lens check. Exam drops may be used.',
    'Drops can briefly blur vision. Ask about surgical risks if surgery is discussed.',
    'Does a cataract check-up mean I need surgery?', 'The eye doctor will discuss options based on the exam and how much vision changes affect daily life.'
  ],
  glaucoma: [
    'Often no early symptoms. Mention family history or changes in side vision.',
    'Eye pressure, optic nerve and side vision may be checked.',
    'Exam drops can blur vision for a few hours.',
    'Can eye pressure alone tell me if I have glaucoma?', 'Pressure is one part of the check-up. The eye doctor may also examine the nerve and test side vision.'
  ],
  cornea: [
    'Blurry vision, dryness, glare or repeated irritation.',
    'Vision check and exam of the clear front of the eye.',
    'Ask about the risks of any suggested drops, lenses or procedure.',
    'Can I bring my current glasses or contacts?', 'Yes. Bring your current glasses or prescription and ask the clinic whether to wear contacts on the day of the exam.'
  ],
  retina: [
    'Sudden flashes, many new floaters or a curtain over your vision need urgent eye care.',
    'The eye doctor may use drops to check the back of the eye.',
    'Drops can blur vision and increase light sensitivity for a few hours.',
    'Can I have a retina check even if I can see well?', 'Yes. An eye doctor can discuss when to check your retina, including if you have diabetes.'
  ],
  eyelid: [
    'Eyelid swelling, irritation or changes in lid position. Serious eye injuries need urgent care.',
    'The doctor may check the eyelid, eye surface and vision.',
    'Ask about recovery and risks before a procedure.',
    'What should I tell the clinic about an injury?', 'Tell the team when it happened, what struck the eye and whether vision changed.'
  ],
  optical: [
    'Trouble reading, seeing far away or wearing contact lenses.',
    'Vision check for glasses or contact lens fitting.',
    'Poor lens care can raise the risk of eye infection.',
    'Should I bring my current glasses?', 'Yes. Bring your glasses, any old prescription and contact lens details if you use them.'
  ],
  laboratory: [
    'Tests can help check symptoms or follow up on previous results.',
    'Call to confirm the test and ask how to prepare.',
    'A blood sample may leave brief soreness or a small bruise.',
    'Do all blood tests need fasting?', 'No. Ask which instructions apply to your test before you come.'
  ],
  'day-care': [
    'For planned short visits or observation recommended by a doctor.',
    'Confirm the care, arrival time and preparation by phone.',
    'Ask about possible side effects of the care planned.',
    'Should someone come with me?', 'Ask when booking. It depends on the care planned and how you may feel afterward.'
  ],
  ecg: [
    'A doctor may request an ECG for an uneven heartbeat.',
    'Small skin pads record your heart’s electrical activity.',
    'Pads may cause mild skin irritation.',
    'Does a resting ECG hurt?', 'The test usually does not hurt. Removing the sticky pads can feel briefly uncomfortable.'
  ],
  pharmacy: [
    'For filling prescriptions and questions about medicines.',
    'Show your prescription and mention allergies and other medicines.',
    'Ask which side effects to watch for.',
    'Is my medicine in stock?', 'Call the clinic with the name and strength written on your prescription to check availability.'
  ]
};

const clinicServiceSources = {
  critical: 'https://medlineplus.gov/ency/article/001927.htm',
  medicine: 'https://medlineplus.gov/healthtopics.html',
  diabetes: 'https://medlineplus.gov/ency/article/001214.htm',
  kidney: 'https://medlineplus.gov/kidneytests.html',
  lab: 'https://medlineplus.gov/lab-tests/how-to-prepare-for-a-lab-test/',
  cataract: 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/cataracts/cataract-surgery',
  eye: 'https://www.nei.nih.gov/eye-health-information/healthy-vision/finding-eye-doctor/get-dilated-eye-exam',
  retina: 'https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment',
  optical: 'https://www.nei.nih.gov/eye-health-information/healthy-vision/contact-lenses',
  ecg: 'https://www.nhs.uk/tests-and-treatments/electrocardiogram/'
};

const clinicServiceGuidesHindi = {
  'critical-care': ['साँस लेने में बहुत तकलीफ़, सीने में दर्द के साथ पसीना या साँस फूलना, या किसी का न जागना हो तो भारत में 112 पर फ़ोन करें। चेहरा अचानक टेढ़ा होना, हाथ में कमजोरी या बोलने में दिक्कत स्ट्रोक के संकेत हो सकते हैं और तुरंत मदद चाहिए। बहुत खून बह रहा हो और रुक न रहा हो या दौरा रुक न रहा हो तो भी तुरंत मदद लें।','पहले से तय मुलाकात में डॉक्टर पूछ सकते हैं कि क्या हुआ, क्या इलाज मिला और अब कैसा महसूस हो रहा है। तकलीफ़ के हिसाब से डॉक्टर साँस, नब्ज़, बीपी या ऑक्सीजन का स्तर देख सकते हैं और अस्पताल की रिपोर्ट पढ़ सकते हैं। लगातार निगरानी, तुरंत जाँच या अस्पताल के इलाज की ज़रूरत हो तो डॉक्टर अस्पताल जाने की सलाह दे सकते हैं।','जोखिम बीमारी और दी गई दवा या प्रक्रिया पर निर्भर हैं। नई दवा शुरू करने के बाद दाने, चक्कर या कोई नई तकलीफ़ हो तो डॉक्टर को बताएँ ताकि वे तय कर सकें कि जाँच चाहिए या नहीं। दवा के बाद साँस लेने में बहुत तकलीफ़, चेहरा या गला सूजना या बेहोशी हो तो तुरंत आपातकालीन मदद लें।','अगर किसी की हालत अभी बहुत गंभीर है तो क्या बुकिंग फ़ॉर्म भरूँ?','भारत में जान का खतरा हो तो 112 पर फ़ोन करें। फ़ॉर्म पहले से तय मुलाकात या अस्पताल के बाद की जाँच के लिए है।'],
  endocrine: ['ज़्यादा प्यास, बार-बार पेशाब, वज़न बदलना या थकान।','लक्षण, दवाएँ और शुगर या थायरॉइड रिपोर्ट देखी जाती हैं।','खून की जाँच से छोटा नीला निशान हो सकता है।','क्या खाली पेट आना चाहिए?','पहले क्लिनिक से पूछें। कुछ खून की जाँच खाली पेट होती हैं, कुछ नहीं।'],
  cardiovascular: ['अनियमित धड़कन, साँस फूलना या सूजन। बढ़े बीपी में अक्सर लक्षण नहीं होते।','बीपी और नब्ज़ की जाँच। ईसीजी पर बात हो सकती है।','ईसीजी के स्टिकर से कभी-कभी जलन हो सकती है।','क्या घर के बीपी का रिकॉर्ड साथ लाऊँ?','हाँ। अगर रिकॉर्ड और पुरानी ईसीजी रिपोर्ट हैं, तो साथ लाएँ।'],
  respiratory: ['खाँसी, घरघराहट या साँस फूलना।','छाती और इनहेलर की जाँच। साँस की जाँच पर बात हो सकती है।','सुझाई गई जाँच या दवा के जोखिम पूछें।','क्या अपना इनहेलर साथ लाऊँ?','हाँ। इनहेलर या उसके लेबल की फोटो और पुरानी साँस की जाँच की रिपोर्ट लाएँ।'],
  gastrointestinal: ['पेट दर्द, लंबे समय से दस्त या आँखों और त्वचा का पीला होना।','खून, मल या स्कैन की जाँच सुझाई जा सकती है।','जाँच की तैयारी या दवा के दुष्प्रभाव पूछें।','क्या मुझे खाली पेट आना है?','आने से पहले फ़ोन करें। तैयारी इस पर निर्भर है कि कौन-सी जाँच होगी।'],
  neurological: ['सिरदर्द, सुन्नपन, काँपना, संतुलन बिगड़ना या पुराने दौरे।','डॉक्टर ताकत, संतुलन या संवेदना देख सकते हैं।','एलर्जी और पहले हुए दुष्प्रभाव बताएँ।','आने से पहले क्या लिखकर रखूँ?','अगर हो सके तो कब शुरू हुआ, कितनी देर रहा और उस वक्त क्या कर रहे थे, लिख लें।'],
  kidney: ['पेशाब में दर्द या खून, सूजन या पेशाब की आदत में बदलाव।','बीपी की जाँच। खून या पेशाब की जाँच हो सकती है।','खून की जाँच से छोटा नीला निशान हो सकता है।','क्या पेशाब का सैंपल घर से लाऊँ?','पहले क्लिनिक से पूछें। निर्देश जाँच पर निर्भर हैं।'],
  joint: ['जोड़ में दर्द, सूजन, अकड़न या हिलाने में परेशानी।','जोड़ की जाँच। एक्स-रे या खून की जाँच पर बात हो सकती है।','दर्द की दवा के दुष्प्रभाव पूछें।','क्या पुराना एक्स-रे साथ ला सकता हूँ?','हाँ। रिपोर्ट और तस्वीरें हैं तो दोनों लाएँ।'],
  infectious: ['बुखार, ठंड लगना, दाने या दस्त।','डॉक्टर लक्षणों के आधार पर जाँच सुझा सकते हैं।','एलर्जी और पहले ली दवाएँ बताएँ।','बुखार में आने से पहले फ़ोन करूँ?','आप आने के निर्देश और उपलब्ध समय जानने के लिए क्लिनिक को फ़ोन कर सकते हैं।'],
  preventive: ['ठीक महसूस होने पर भी सामान्य जाँच करा सकते हैं।','पुरानी बीमारियों, दवाओं और रिपोर्ट की समीक्षा।','जाँच या टीका सुझाया जाए तो पूछें क्या उम्मीद रखें।','क्या तय टेस्ट पैकेज लेना ज़रूरी है?','टेस्ट बुक करने से पहले डॉक्टर से पूछें कि आपके लिए कौन-सी जाँच सही है।'],
  cataract: ['धुंधला दिखना, चकाचौंध या रात में कम दिखना।','नज़र और लेंस की जाँच। ड्रॉप डाली जा सकती है।','ड्रॉप से कुछ समय धुंधला दिख सकता है। सर्जरी के जोखिम पूछें।','क्या जाँच का मतलब सर्जरी करवानी होगी?','डॉक्टर जाँच और रोज़मर्रा के काम पर पड़ रहे असर के हिसाब से विकल्प बताएँगे।'],
  glaucoma: ['शुरू में अक्सर लक्षण नहीं होते। परिवार में बीमारी या बगल की नज़र में बदलाव बताएँ।','आँख के दबाव, नस और बगल की नज़र की जाँच हो सकती है।','जाँच वाली ड्रॉप से कुछ घंटे धुंधला दिख सकता है।','क्या सिर्फ आँख के दबाव से काला मोतिया पता चलता है?','दबाव एक जाँच है। डॉक्टर पीछे की नस और बगल की नज़र भी देख सकते हैं।'],
  cornea: ['धुंधलापन, सूखापन, चकाचौंध या बार-बार जलन।','नज़र और आँख की सामने वाली साफ़ परत की जाँच।','सुझाई गई ड्रॉप, लेंस या प्रक्रिया के जोखिम पूछें।','क्या अपना चश्मा या लेंस लाऊँ?','हाँ। चश्मा या पर्चा लाएँ और क्लिनिक से पूछें कि जाँच के दिन लेंस पहनकर आएँ या नहीं।'],
  retina: ['अचानक चमक, बहुत से नए तैरते धब्बे या पर्दा जैसा दिखे तो तुरंत आँखों की जाँच कराएँ।','ड्रॉप डालकर आँख के पीछे की जाँच हो सकती है।','कुछ घंटे धुंधला दिख सकता है या तेज़ रोशनी चुभ सकती है।','क्या ठीक दिखने पर भी रेटिना की जाँच करा सकते हैं?','हाँ। डॉक्टर से पूछें कि कब जाँच करानी चाहिए, खासकर अगर आपको शुगर है।'],
  eyelid: ['पलक की सूजन, जलन या जगह बदलना। गंभीर आँख की चोट में तुरंत इलाज लें।','पलक, आँख की सतह और नज़र की जाँच हो सकती है।','प्रक्रिया से पहले ठीक होने का समय और जोखिम पूछें।','आँख की चोट के बारे में क्या बताऊँ?','कब और किस चीज़ से चोट लगी, और उसके बाद नज़र बदली या नहीं, बताएँ।'],
  optical: ['पढ़ने, दूर देखने या लेंस पहनने में तकलीफ़।','चश्मे का नंबर या लेंस की फिटिंग देखने के लिए नज़र की जाँच।','लेंस की सही देखभाल न करने से संक्रमण का खतरा बढ़ सकता है।','क्या अपना चश्मा साथ लाऊँ?','हाँ। अपना चश्मा, पुराना पर्चा और लेंस की जानकारी लाएँ।'],
  laboratory: ['लक्षणों या पुरानी रिपोर्ट की जाँच के लिए टेस्ट हो सकते हैं।','टेस्ट और उसकी तैयारी के लिए फ़ोन करें।','खून लेने की जगह थोड़ा दर्द या नीला निशान हो सकता है।','क्या सभी खून की जाँच खाली पेट होती हैं?','नहीं। आने से पहले अपनी जाँच के लिए सही निर्देश पूछें।'],
  'day-care': ['डॉक्टर की सुझाई कम समय की देखभाल या निगरानी के लिए।','सेवा, आने का समय और तैयारी फ़ोन पर पूछें।','तय देखभाल के संभावित दुष्प्रभाव पूछें।','क्या किसी को अपने साथ लाना चाहिए?','बुक करते समय पूछें। यह तय देखभाल और उसके बाद आपकी हालत पर निर्भर है।'],
  ecg: ['अनियमित धड़कन होने पर डॉक्टर ईसीजी सुझा सकते हैं।','त्वचा पर छोटे पैड दिल की गतिविधि रिकॉर्ड करते हैं।','पैड से त्वचा पर हल्की जलन हो सकती है।','क्या आराम करते हुए ईसीजी में दर्द होता है?','जाँच में आम तौर पर दर्द नहीं होता। पैड हटाते समय कुछ पल तक खिंचाव लग सकता है।'],
  pharmacy: ['पर्चे की दवा लेने और दवाओं के बारे में पूछने के लिए।','पर्चा दिखाएँ और एलर्जी व दूसरी दवाएँ बताएँ।','पूछें किन दुष्प्रभावों पर ध्यान देना है।','क्या मेरी दवा उपलब्ध है?','पर्चे पर लिखे नाम और मात्रा के साथ क्लिनिक को फ़ोन करके पूछें।']
};

for (const [id, guide] of Object.entries(clinicServiceGuides)) {
  guide.forEach((text, index) => { hindiCopy[text] = clinicServiceGuidesHindi[id][index]; });
}

const clinicVisitGuides = {
  'critical-care': [
    ['For a planned visit after hospital care, bring the discharge summary, recent reports and the medicines you are currently taking or photos of their labels. Note when the illness started, what has changed since discharge, and any allergies. If the patient is seriously unwell now, call for help first; paperwork can wait.', 'अस्पताल के बाद की तय मुलाकात में छुट्टी की रिपोर्ट, हाल की जाँच और अभी ली जा रही दवाएँ या उनके लेबल की फोटो लाएँ। बीमारी कब शुरू हुई, छुट्टी के बाद क्या बदला और कोई एलर्जी है या नहीं, लिख लें। अभी हालत गंभीर है तो पहले मदद बुलाएँ। कागज़ बाद में देखे जा सकते हैं।'],
    ['Before leaving, make sure you know which medicines to take, which reports still need review and when to follow up. Ask whom to call if symptoms return or get worse. If the doctor refers you to a hospital, ask where to go, how soon to go and which records to take.', 'जाने से पहले समझ लें कौन-सी दवाएँ लेनी हैं, कौन-सी रिपोर्ट अभी दिखानी हैं और दोबारा कब आना है। लक्षण लौटें या बढ़ें तो किसे फ़ोन करें, पूछें। अस्पताल जाने की सलाह मिले तो कहाँ और कितनी जल्दी जाना है और कौन-से कागज़ ले जाने हैं, पूछें।'],
    ['Can I book a follow-up after being discharged from hospital?', 'क्या अस्पताल से छुट्टी के बाद दोबारा दिखाने का समय ले सकता हूँ?'],
    ['Yes. Call Arugn Clinic to confirm availability and mention that you are booking a post-discharge review. Bring the discharge summary so the doctor can review the hospital’s instructions.', 'हाँ। अरुग्ण क्लिनिक में फ़ोन करके उपलब्ध समय पूछें और बताएँ कि अस्पताल से छुट्टी के बाद दिखाना है। छुट्टी की रिपोर्ट लाएँ ताकि डॉक्टर अस्पताल के निर्देश देख सकें।']
  ],
  endocrine: [
    ['Bring any recent blood sugar, HbA1c or thyroid results. If you track sugar at home, bring your readings and note when you took them.', 'हाल की शुगर, HbA1c या थायरॉइड रिपोर्ट लाएँ। घर पर शुगर मापते हैं तो रिकॉर्ड और मापने का समय भी लिखें।'],
    ['Ask whether you need further tests, how to get the results reviewed and when to return. Tell the doctor if you have difficulty following your current plan.', 'पूछें कि कौन-सी जाँच चाहिए, रिपोर्ट किसे दिखानी है और दोबारा कब आना है। मौजूदा योजना अपनाने में कोई परेशानी हो तो बताएँ।'],
    ['Can I discuss side effects from my current medicine?', 'क्या मैं अपनी मौजूदा दवा के दुष्प्रभाव के बारे में पूछ सकता हूँ?'],
    ['Yes. Bring the medicine name or packaging and describe what you noticed and when it started.', 'हाँ। दवा का नाम या पैक लाएँ और बताएँ क्या तकलीफ़ हुई और कब शुरू हुई।']
  ],
  cardiovascular: [
    ['If available, bring home BP readings with the date and time, prior heart reports and the medicines you actually take.', 'अगर उपलब्ध हों तो तारीख और समय के साथ घर के बीपी रिकॉर्ड, दिल की पुरानी रिपोर्ट और जो दवाएँ वास्तव में लेते हैं, उनकी सूची लाएँ।'],
    ['Ask what the readings mean for you, whether to keep recording them at home and when the doctor wants to review them.', 'पूछें कि आपके रिकॉर्ड का क्या मतलब है, घर पर आगे भी बीपी लिखना है या नहीं और डॉक्टर उन्हें कब देखेंगे।'],
    ['Can I bring a BP machine to ask about my readings?', 'क्या मैं अपना बीपी मशीन साथ ला सकता हूँ?'],
    ['Yes. Tell the clinic if you would like to discuss how you use the machine or compare your home readings with the clinic reading.', 'हाँ। अगर मशीन इस्तेमाल करने का तरीका पूछना है या घर और क्लिनिक के रिकॉर्ड की तुलना करनी है, तो बताएँ।']
  ],
  respiratory: [
    ['Note when breathing problems occur, such as during activity, at night or around dust or smoke. Bring current inhalers and any previous reports.', 'लिखें साँस की तकलीफ़ कब होती है, जैसे चलने पर, रात में, या धूल और धुएँ के पास। इनहेलर और पुरानी रिपोर्ट लाएँ।'],
    ['If a test or inhaler is recommended, ask how it will be used and how to arrange a review of your symptoms or results.', 'टेस्ट या इनहेलर सुझाया जाए तो पूछें उसका इस्तेमाल कैसे होगा और लक्षण या रिपोर्ट दोबारा कब दिखाने हैं।'],
    ['Can I ask someone to check how I use my inhaler?', 'क्या मैं इनहेलर इस्तेमाल करने का सही तरीका पूछ सकता हूँ?'],
    ['Yes. Bring the actual inhaler so the clinician can discuss your technique with the device you use.', 'हाँ। अपना इनहेलर लाएँ ताकि डॉक्टर उसी उपकरण से आपका तरीका समझ सकें।']
  ],
  gastrointestinal: [
    ['Write down when symptoms started, whether they change with meals and any recent medicines or travel. Bring previous scans or lab reports if available.', 'लिखें तकलीफ़ कब शुरू हुई, खाने से बदलती है या नहीं, और हाल में कौन-सी दवा ली या यात्रा की। पुरानी रिपोर्ट या स्कैन लाएँ।'],
    ['If a sample test, scan or referral is suggested, ask how to prepare and who will discuss the results with you.', 'सैंपल, स्कैन या किसी विशेषज्ञ की सलाह मिले तो पूछें तैयारी कैसे करनी है और रिपोर्ट कौन समझाएगा।'],
    ['Should I bring a stool sample to the first appointment?', 'क्या पहली मुलाकात में मल का सैंपल लाना है?'],
    ['Call before collecting a sample. The clinic can tell you whether one is needed and explain the collection instructions.', 'सैंपल लेने से पहले फ़ोन करें। क्लिनिक बताएगा कि सैंपल चाहिए या नहीं और कैसे लेना है।']
  ],
  neurological: [
    ['Write down when symptoms happen and how long they last. If a relative saw an episode, their description can help the doctor understand what happened.', 'लिखें लक्षण कब और कितनी देर होते हैं। अगर किसी रिश्तेदार ने घटना देखी है, तो उनका विवरण डॉक्टर को समझने में मदद कर सकता है।'],
    ['Ask whether you need to keep a symptom diary, return for a review or see a specialist. Confirm whom to contact if symptoms change.', 'पूछें कि लक्षण लिखते रहना है, दोबारा दिखाना है या विशेषज्ञ से मिलना है। लक्षण बदलें तो किससे संपर्क करें, यह भी पूछें।'],
    ['Can a family member come to explain what they saw?', 'क्या घटना देखने वाला परिवार का सदस्य साथ आ सकता है?'],
    ['Yes. If they cannot come, bring their notes about when the episode started and what they observed.', 'हाँ। अगर वे नहीं आ सकते, तो कब शुरू हुआ और उन्होंने क्या देखा, इसका लिखित विवरण लाएँ।']
  ],
  kidney: [
    ['Bring any urine or kidney function reports, prior stone scans and a list of medicines or supplements you take.', 'पेशाब या किडनी की पुरानी रिपोर्ट, पथरी के स्कैन और दवाओं या सप्लीमेंट की सूची लाएँ।'],
    ['Ask whether any tests need repeating, when to bring the reports and whether a specialist should review them.', 'पूछें कि कौन-सी जाँच दोहरानी है, रिपोर्ट कब दिखानी है और विशेषज्ञ को दिखाने की ज़रूरत है या नहीं।'],
    ['Can I bring reports from another lab?', 'क्या मैं दूसरी लैब की रिपोर्ट ला सकता हूँ?'],
    ['Yes. Reports with dates can help the doctor compare results over time.', 'हाँ। तारीख वाली रिपोर्ट से डॉक्टर समय के साथ नतीजों की तुलना कर सकते हैं।']
  ],
  joint: [
    ['Note which joint hurts, when it feels stiff, whether there was an injury and which daily tasks are difficult.', 'लिखें किस जोड़ में दर्द है, कब अकड़ता है, चोट लगी थी या नहीं और रोज़ के कौन-से काम मुश्किल हैं।'],
    ['Ask what the exam suggests, whether you need imaging and whether a review or referral would help.', 'पूछें जाँच से क्या पता चला, एक्स-रे या स्कैन चाहिए या नहीं, और दोबारा या किसी विशेषज्ञ को दिखाना है या नहीं।'],
    ['Should I mention pain relief products I bought myself?', 'क्या खुद से खरीदी दर्द की दवा के बारे में बताऊँ?'],
    ['Yes. Mention tablets, gels and supplements so the doctor knows everything you are using.', 'हाँ। गोली, जेल और सप्लीमेंट सब बताएँ ताकि डॉक्टर को पता हो कि आप क्या इस्तेमाल कर रहे हैं।']
  ],
  infectious: [
    ['Note when fever or other symptoms began, any temperature readings, recent trips and what you have already taken.', 'लिखें बुखार या दूसरे लक्षण कब शुरू हुए, तापमान कितना था, हाल की यात्रा और अब तक ली गई दवाएँ।'],
    ['If a test is requested, ask when the report is expected and when the doctor wants to review it.', 'जाँच लिखी जाए तो पूछें रिपोर्ट कब आएगी और डॉक्टर कब देखेंगे।'],
    ['Should I mention medicines I took before coming?', 'क्या आने से पहले ली दवाओं के बारे में बताऊँ?'],
    ['Yes. Bring the packaging or note the name and when you last took it.', 'हाँ। पैक लाएँ या दवा का नाम और आखिरी बार कब ली, लिख लें।']
  ],
  preventive: [
    ['Bring previous check-up results, vaccine records if available and any family health history you want to discuss.', 'पुरानी जाँच की रिपोर्ट, उपलब्ध टीकाकरण रिकॉर्ड और परिवार की बीमारियों के बारे में जो पूछना चाहते हैं, उसकी जानकारी लाएँ।'],
    ['Before leaving, ask which checks are relevant now, which can wait and how to follow up on any results.', 'जाने से पहले पूछें अभी कौन-सी जाँच ज़रूरी है, कौन-सी बाद में हो सकती है और रिपोर्ट कैसे दिखानी है।'],
    ['Can I ask about vaccines for adults?', 'क्या बड़ों के टीकों के बारे में पूछ सकते हैं?'],
    ['Yes. Bring any vaccine records you have so the doctor can discuss what applies to you.', 'हाँ। जो टीकाकरण रिकॉर्ड हैं उन्हें लाएँ ताकि डॉक्टर आपके लिए सही जानकारी दे सकें।']
  ],
  cataract: [
    ['Bring your glasses and note which tasks have become harder, such as reading, driving at night or seeing in bright light.', 'अपना चश्मा लाएँ और लिखें पढ़ने, रात में गाड़ी चलाने या तेज़ रोशनी में देखने जैसे कौन-से काम मुश्किल हो गए हैं।'],
    ['If surgery is discussed, ask about lens choices, expected recovery, follow-up visits and how to contact the eye team if problems arise.', 'सर्जरी पर चर्चा हो तो लेंस के विकल्प, ठीक होने का समय, दोबारा जाँच और तकलीफ़ हो तो किससे बात करें, यह पूछें।'],
    ['Will I need glasses after cataract surgery?', 'क्या मोतियाबिंद की सर्जरी के बाद चश्मा लगेगा?'],
    ['Some people still need glasses after recovery. Ask the eye doctor how the lens choice may affect your need for glasses.', 'कुछ लोगों को ठीक होने के बाद भी चश्मा लगता है। डॉक्टर से पूछें कि चुने गए लेंस से चश्मे की ज़रूरत पर क्या असर पड़ेगा।']
  ],
  glaucoma: [
    ['Bring any old eye pressure readings, side-vision tests, scans and the names of eye drops you currently use.', 'आँख के दबाव, बगल की नज़र और स्कैन की पुरानी रिपोर्ट और जो ड्रॉप डालते हैं उनके नाम लाएँ।'],
    ['Ask which tests should be repeated and when. If eye drops are prescribed, ask the doctor to explain how to use them and what to report.', 'पूछें कौन-सी जाँच कब दोहरानी है। ड्रॉप दी जाए तो डालने का तरीका और किस तकलीफ़ की सूचना देनी है, समझ लें।'],
    ['Can I book a check if glaucoma runs in my family?', 'परिवार में काला मोतिया हो तो क्या जाँच करा सकते हैं?'],
    ['Yes. Tell the eye doctor which family member has glaucoma so they can discuss what checks are appropriate.', 'हाँ। बताएँ परिवार में किसे काला मोतिया है ताकि डॉक्टर सही जाँच के बारे में बता सकें।']
  ],
  cornea: [
    ['Bring your glasses or contact lens details and note when discomfort or blur is worse, such as while reading or wearing lenses.', 'अपना चश्मा या लेंस की जानकारी लाएँ। धुंधलापन या तकलीफ़ कब बढ़ती है, जैसे पढ़ते या लेंस पहनते समय, लिखें।'],
    ['If the doctor suggests drops, a lens change or further tests, ask what each option is meant to help with and when it will be reviewed.', 'ड्रॉप, लेंस में बदलाव या जाँच सुझाई जाए तो पूछें उससे क्या फायदा होगा और दोबारा कब देखा जाएगा।'],
    ['What if my glasses prescription has changed several times?', 'अगर चश्मे का नंबर कई बार बदला है तो क्या करूँ?'],
    ['Bring the old prescriptions if possible. The eye doctor can compare changes over time.', 'हो सके तो पुराने पर्चे लाएँ। डॉक्टर समय के साथ नंबर में बदलाव देख सकते हैं।']
  ],
  retina: [
    ['Bring previous eye scans and recent diabetes reports if available. If the clinic plans exam drops, ask whether to arrange a ride home.', 'पुराने आँख के स्कैन और उपलब्ध शुगर रिपोर्ट लाएँ। जाँच में ड्रॉप डालने की बात हो तो पूछें घर लौटने के लिए गाड़ी का इंतज़ाम करना है या नहीं।'],
    ['Ask when the next retina check is due and what changes in vision should prompt an earlier call or urgent visit.', 'पूछें रेटिना की अगली जाँच कब है और नज़र में कौन-सा बदलाव हो तो पहले फ़ोन करना है या तुरंत दिखाना है।'],
    ['Can I drive after drops that widen the pupil?', 'पुतली फैलाने वाली ड्रॉप के बाद गाड़ी चला सकता हूँ?'],
    ['The drops can temporarily affect vision. Ask the clinic in advance and arrange transport if needed.', 'ड्रॉप से कुछ समय नज़र पर असर हो सकता है। पहले क्लिनिक से पूछें और ज़रूरत हो तो आने-जाने का इंतज़ाम करें।']
  ],
  eyelid: [
    ['For a planned visit, note when the eyelid problem began and bring any previous prescriptions or reports. An urgent injury needs prompt care.', 'तय मुलाकात के लिए लिखें पलक की समस्या कब शुरू हुई और पुरानी रिपोर्ट या पर्चा लाएँ। गंभीर चोट में तुरंत इलाज लें।'],
    ['If repair or another procedure is suggested, ask about the expected recovery, wound care and who can help if the problem gets worse.', 'मरम्मत या इलाज सुझाया जाए तो ठीक होने का समय, घाव की देखभाल और तकलीफ़ बढ़े तो किससे बात करें, पूछें।'],
    ['Can I bring a photo if the swelling comes and goes?', 'अगर सूजन आती-जाती है तो क्या फोटो ला सकता हूँ?'],
    ['Yes. A photo and a note of the date can help the doctor understand what you noticed.', 'हाँ। फोटो और उसकी तारीख से डॉक्टर को आपकी तकलीफ़ समझने में मदद मिल सकती है।']
  ],
  optical: [
    ['Tell the eye doctor whether you mainly need help reading, using a screen, driving or seeing at a distance.', 'डॉक्टर को बताएँ कि पढ़ने, स्क्रीन देखने, गाड़ी चलाने या दूर देखने में से किसमें ज़्यादा परेशानी है।'],
    ['Ask how to tell whether the new prescription or lens fitting is working and when to come back if it feels uncomfortable.', 'पूछें नया नंबर या लेंस सही है यह कैसे पता चलेगा और तकलीफ़ हो तो कब वापस आना है।'],
    ['Can I discuss glasses and contacts at the same visit?', 'क्या उसी मुलाकात में चश्मे और लेंस दोनों पर बात कर सकते हैं?'],
    ['Yes. Ask whether a contact lens fitting or a separate visit is needed for what you want.', 'हाँ। अपने लिए लेंस की फिटिंग या अलग मुलाकात चाहिए या नहीं, पूछ लें।']
  ],
  laboratory: [
    ['Bring the test request and follow the preparation instructions. If you did not follow them exactly, tell the lab before the sample is taken.', 'जाँच का पर्चा लाएँ और तैयारी के निर्देश मानें। अगर निर्देश पूरे नहीं हो पाए, तो सैंपल देने से पहले लैब को बताएँ।'],
    ['Ask when and how the report will be available and which doctor should review it with you.', 'पूछें रिपोर्ट कब और कैसे मिलेगी और कौन-से डॉक्टर उसे समझाएँगे।'],
    ['Will the clinic tell me how to get my report?', 'क्या क्लिनिक बताएगा कि रिपोर्ट कैसे मिलेगी?'],
    ['Ask at collection. Timing and delivery depend on the test.', 'सैंपल देते समय पूछें। रिपोर्ट का समय और तरीका जाँच पर निर्भर है।']
  ],
  'day-care': [
    ['Confirm what to bring, whether you need a companion and what time to arrive. Share any allergies and current medicines ahead of the visit.', 'पूछें क्या लाना है, किसी को साथ लाना है या नहीं और कितने बजे आना है। एलर्जी और मौजूदा दवाएँ पहले बताएँ।'],
    ['Before going home, ask for instructions, the follow-up date if needed and whom to call if you have concerns.', 'घर जाने से पहले देखभाल के निर्देश, ज़रूरत हो तो अगली तारीख और परेशानी में किसे फ़ोन करना है, पूछें।'],
    ['How long will I need to stay?', 'मुझे कितनी देर रुकना होगा?'],
    ['Ask the clinic when booking. The length of a visit depends on the care your doctor has requested.', 'बुक करते समय पूछें। रुकने का समय डॉक्टर ने जो देखभाल सुझाई है उस पर निर्भर है।']
  ],
  ecg: [
    ['Bring the test request and any previous heart reports. Ask the clinic if you need to avoid creams or lotions on your skin before the test.', 'जाँच का पर्चा और दिल की पुरानी रिपोर्ट लाएँ। पूछें कि जाँच से पहले त्वचा पर क्रीम या लोशन लगाने से बचना है या नहीं।'],
    ['Ask when the ECG will be ready and who will explain what it shows in the context of your symptoms.', 'पूछें ईसीजी रिपोर्ट कब मिलेगी और लक्षणों के हिसाब से उसे कौन समझाएगा।'],
    ['Can the ECG be compared with an older report?', 'क्या ईसीजी की तुलना पुरानी रिपोर्ट से हो सकती है?'],
    ['Yes. If you have an older ECG, bring it so the clinician can compare it when useful.', 'हाँ। पुरानी ईसीजी है तो लाएँ ताकि ज़रूरत पर डॉक्टर तुलना कर सकें।']
  ],
  pharmacy: [
    ['Have your prescription and the list of medicines you already use ready, especially if you are asking about a new medicine.', 'पर्चा और पहले से ली जा रही दवाओं की सूची तैयार रखें, खासकर नई दवा के बारे में पूछते समय।'],
    ['Before leaving, check the medicine name and strength against the prescription, and ask the pharmacist about storage and when to contact the prescriber.', 'जाने से पहले दवा का नाम और ताकत पर्चे से मिलाएँ। फार्मासिस्ट से पूछें दवा कैसे रखें और डॉक्टर से कब संपर्क करें।'],
    ['What if the exact medicine is unavailable?', 'अगर पर्चे में लिखी दवा न मिले तो क्या करें?'],
    ['Ask the pharmacist and prescribing doctor about the next step before making a substitution.', 'दूसरी दवा लेने से पहले फार्मासिस्ट और पर्चा लिखने वाले डॉक्टर से अगला कदम पूछें।']
  ]
};

for (const guide of Object.values(clinicVisitGuides)) {
  for (const [english, hindi] of guide) hindiCopy[english] = hindi;
}

/* Additional patient-facing points, paired with their Hindi translations. */
const clinicServiceExtraPoints = {
  endocrine: [
    ['Mention any blurred vision or recent changes in weight. Tell the doctor whether the concern is new or part of ongoing diabetes or thyroid care.', 'धुंधला दिखने या हाल में वज़न बदलने के बारे में बताएँ। डॉक्टर को बताएँ कि यह नई तकलीफ़ है या शुगर या थायरॉइड की पुरानी समस्या है।'],
    ['Bring home sugar readings if you have them. The doctor can explain whether a sugar test, HbA1c or thyroid test would help answer your question.', 'घर की शुगर रीडिंग हों तो लाएँ। डॉक्टर बता सकते हैं कि शुगर, HbA1c या थायरॉइड की जाँच में से कौन-सी मदद करेगी।'],
    ['Tell the doctor if a medicine has caused a problem before. Ask what effects to watch for if a new medicine or a dose change is suggested.', 'पहले किसी दवा से तकलीफ़ हुई हो तो बताएँ। नई दवा या खुराक बदलने पर किन असर पर ध्यान देना है, पूछें।']
  ],
  cardiovascular: [
    ['Tell the doctor when you notice the heartbeat changes and whether they happen at rest or during activity. Bring unusually high or low BP readings if you have them.', 'बताएँ धड़कन में बदलाव कब होता है, आराम के समय या काम करते वक्त। घर में बहुत बढ़े या कम बीपी का रिकॉर्ड हो तो लाएँ।'],
    ['The doctor may compare your home and clinic readings. An ECG records the heart’s electrical activity and may help check its rhythm.', 'डॉक्टर घर और क्लिनिक के बीपी रिकॉर्ड की तुलना कर सकते हैं। ईसीजी दिल की गतिविधि रिकॉर्ड करती है और धड़कन की लय की जाँच में मदद कर सकती है।'],
    ['Tell the team if adhesive pads have irritated your skin before. If a heart or BP medicine is suggested, ask what to report and whom to call.', 'चिपकने वाले पैड से पहले जलन हुई हो तो टीम को बताएँ। दिल या बीपी की दवा सुझाई जाए तो पूछें कौन-सी तकलीफ़ बतानी है और किसे फ़ोन करना है।']
  ],
  respiratory: [
    ['Tell the doctor if the cough or breathlessness wakes you at night or makes walking harder. Note if you notice it around dust or smoke.', 'बताएँ खाँसी या साँस फूलने से रात में नींद टूटती है या चलना मुश्किल होता है। धूल या धुएँ के पास तकलीफ़ होती है तो लिख लें।'],
    ['The doctor may ask you to show how you use your inhaler. For a breathing test, ask what you will need to do and how the results will be reviewed.', 'डॉक्टर पूछ सकते हैं कि आप इनहेलर कैसे इस्तेमाल करते हैं। साँस की जाँच के लिए पूछें उसमें क्या करना होगा और रिपोर्ट कैसे दिखानी है।'],
    ['Ask the doctor to explain what side effects to watch for with the specific inhaler or medicine. Mention any previous reaction or trouble using an inhaler.', 'डॉक्टर से उसी इनहेलर या दवा के संभावित दुष्प्रभाव पूछें। पहले कोई प्रतिक्रिया हुई हो या इनहेलर इस्तेमाल करने में दिक्कत हो तो बताएँ।']
  ],
  gastrointestinal: [
    ['Mention when the discomfort starts and if it changes after eating or using the toilet. Tell the doctor how long any change in bowel habits has lasted.', 'बताएँ दर्द कब होता है और खाने या शौच के बाद बदलता है या नहीं। शौच की आदत में बदलाव कितने समय से है, यह भी बताएँ।'],
    ['The doctor may ask about your diet, travel and medicines. If a sample or scan is suggested, ask what to bring or how to prepare.', 'डॉक्टर खान-पान, यात्रा और दवाओं के बारे में पूछ सकते हैं। सैंपल या स्कैन सुझाया जाए तो पूछें क्या लाना है और तैयारी कैसे करनी है।'],
    ['Blood sampling may cause brief soreness or a small bruise. The risks of other tests or treatments depend on what is recommended.', 'खून लेने की जगह हल्का दर्द या नीला निशान हो सकता है। दूसरी जाँच या इलाज का जोखिम सुझाए गए तरीके पर निर्भर है।']
  ],
  neurological: [
    ['Note whether symptoms happen once or keep coming back. If another person saw an episode, ask them what they noticed.', 'लिखें लक्षण एक बार हुए या बार-बार होते हैं। किसी ने घटना देखी हो तो उनसे पूछें उन्होंने क्या देखा।'],
    ['The doctor may ask when symptoms began and whether they affect walking, work or sleep. A referral or further tests may be discussed after the exam.', 'डॉक्टर पूछ सकते हैं लक्षण कब शुरू हुए और चलने, काम या नींद पर असर है या नहीं। जाँच के बाद अन्य टेस्ट या विशेषज्ञ से मिलने पर बात हो सकती है।'],
    ['Bring the names of medicines that caused problems before. Ask about the specific risks of any scan, test or medicine the doctor suggests.', 'जो दवाएँ पहले परेशानी कर चुकी हैं उनके नाम लाएँ। सुझाव में दिए गए स्कैन, जाँच या दवा के जोखिम अलग से पूछें।']
  ],
  kidney: [
    ['Mention any history of stones or urine infections. Tell the doctor if symptoms are new or have come back after a previous visit.', 'पथरी या पेशाब के संक्रमण का इतिहास बताएँ। तकलीफ़ नई है या पहले दिखाने के बाद फिर हुई है, यह भी बताएँ।'],
    ['Blood or urine tests can help check how the kidneys are working. Bring older results so the doctor can compare them if needed.', 'खून या पेशाब की जाँच से किडनी के काम की जानकारी मिल सकती है। ज़रूरत होने पर तुलना के लिए पुरानी रिपोर्ट लाएँ।'],
    ['If a scan or new medicine is discussed, mention any previous allergy or reaction. Ask how to prepare for the specific test.', 'स्कैन या नई दवा पर बात हो तो पुरानी एलर्जी या प्रतिक्रिया बताएँ। उसी जाँच की तैयारी कैसे करनी है, पूछें।']
  ],
  joint: [
    ['Point out which joint is affected and whether it is stiff in the morning or after activity. Mention a recent injury if there was one.', 'बताएँ किस जोड़ में तकलीफ़ है और अकड़न सुबह या काम के बाद होती है। हाल में चोट लगी हो तो बताएँ।'],
    ['The doctor may ask which movements or tasks are difficult. Bring old X-rays and reports so they can decide whether more checks are useful.', 'डॉक्टर पूछ सकते हैं कौन-सी हरकत या काम करना मुश्किल है। पुरानी एक्स-रे और रिपोर्ट लाएँ ताकि और जाँच की ज़रूरत समझी जा सके।'],
    ['Mention pain tablets, gels and supplements you already use. Ask which side effects to watch for with any new pain medicine.', 'दर्द की गोली, जेल और सप्लीमेंट जो लेते हैं, बताएँ। नई दर्द की दवा के किन दुष्प्रभावों पर ध्यान देना है, पूछें।']
  ],
  infectious: [
    ['Write down when the fever or other symptoms started and how they changed. Mention recent travel or contact with someone who was unwell.', 'बुखार या दूसरे लक्षण कब शुरू हुए और कैसे बदले, लिखें। हाल की यात्रा या किसी बीमार व्यक्ति के संपर्क के बारे में बताएँ।'],
    ['The doctor may use the symptoms and their timing to decide which tests could help. Ask when results are expected and how they will be reviewed.', 'डॉक्टर लक्षणों और उनके समय के आधार पर जाँच तय कर सकते हैं। पूछें रिपोर्ट कब आएगी और कैसे दिखानी है।'],
    ['Tell the doctor if you have had a reaction to a medicine before. If a medicine is prescribed, ask which unwanted effects need a call.', 'पहले किसी दवा से प्रतिक्रिया हुई हो तो बताएँ। दवा लिखी जाए तो पूछें किस दुष्प्रभाव पर फ़ोन करना चाहिए।']
  ],
  preventive: [
    ['Mention previous results you are worried about or changes you have noticed since your last check-up. Bring vaccination records if available.', 'जिन पुरानी रिपोर्टों की चिंता है या पिछली जाँच के बाद जो बदलाव दिखे हैं, बताएँ। टीकाकरण रिकॉर्ड हों तो लाएँ।'],
    ['The doctor can discuss which checks fit your age, health history and concerns. Ask how you will get the results and whether a review is needed.', 'डॉक्टर उम्र, स्वास्थ्य के इतिहास और आपकी चिंता के हिसाब से जाँच पर बात कर सकते हैं। पूछें रिपोर्ट कैसे मिलेगी और दोबारा दिखाना है या नहीं।'],
    ['For a vaccine, ask which effects are expected and when to contact the clinic. A blood draw can leave a small bruise.', 'टीका लगे तो पूछें कौन-से असर सामान्य हो सकते हैं और कब क्लिनिक से संपर्क करना है। खून लेने पर छोटा नीला निशान पड़ सकता है।']
  ],
  cataract: [
    ['Tell the eye doctor if reading, recognising faces or seeing in bright light has become difficult. Bring your current glasses.', 'बताएँ पढ़ने, चेहरे पहचानने या तेज़ रोशनी में देखने में परेशानी हो रही है या नहीं। अपना चश्मा लाएँ।'],
    ['The eye doctor can check how much of the vision change is due to a cloudy lens. If surgery is discussed, ask which lens options are relevant for you.', 'डॉक्टर देख सकते हैं कि नज़र में बदलाव कितना आँख के धुंधले लेंस की वजह से है। सर्जरी की बात हो तो अपने लिए सही लेंस विकल्प पूछें।'],
    ['Exam drops may also make light feel brighter for a few hours. Surgery has risks such as swelling or infection, which the eye doctor can explain before you decide.', 'जाँच वाली ड्रॉप से कुछ घंटे रोशनी ज़्यादा तेज़ लग सकती है। सर्जरी में सूजन या संक्रमण जैसे जोखिम हो सकते हैं। फैसला करने से पहले डॉक्टर से समझें।']
  ],
  glaucoma: [
    ['Mention past high eye pressure or a close relative with glaucoma. Share any changes you notice in what you can see to either side.', 'आँख का दबाव पहले ज़्यादा था या परिवार के किसी करीबी को काला मोतिया है तो बताएँ। बगल में देखने में बदलाव हो तो उसका ज़िक्र करें।'],
    ['Bring old vision field tests, pressure readings or scans for comparison. Eye pressure is only one part of the assessment.', 'तुलना के लिए बगल की नज़र की जाँच, दबाव की पुरानी रीडिंग या स्कैन लाएँ। आँख का दबाव देखना पूरी जाँच का एक हिस्सा है।'],
    ['If treatment drops are suggested, ask how to use them and what changes to report. Ask about risks separately if laser or surgery is being considered.', 'इलाज की ड्रॉप सुझाई जाए तो पूछें कैसे डालनी है और क्या बदलाव बताना है। लेज़र या सर्जरी पर बात हो तो उसके जोखिम अलग से पूछें।']
  ],
  cornea: [
    ['Mention if the blur or discomfort is worse while reading or when wearing contact lenses. Bring any past change in glasses prescription you know about.', 'बताएँ पढ़ते या लेंस पहनते समय धुंधलापन या तकलीफ़ बढ़ती है या नहीं। चश्मे के नंबर में पुराना बदलाव पता हो तो उसकी जानकारी लाएँ।'],
    ['The doctor can look at the clear front of the eye with a bright exam light. Ask whether your concern is related to eyesight, the eye surface or both.', 'डॉक्टर जाँच की रोशनी से आँख की साफ़ सामने वाली परत देख सकते हैं। पूछें शिकायत नज़र से जुड़ी है, आँख की सतह से या दोनों से।'],
    ['If an eye drop or contact lens is recommended, ask what to do if it irritates your eye. Discuss risks and expected recovery before deciding on a procedure.', 'ड्रॉप या कॉन्टैक्ट लेंस सुझाया जाए तो पूछें जलन हो तो क्या करें। प्रक्रिया तय करने से पहले जोखिम और ठीक होने का समय समझें।']
  ],
  retina: [
    ['Tell the doctor whether the vision change is in one eye or both and when it started. If you have diabetes, bring any previous retina check reports.', 'बताएँ बदलाव एक आँख में है या दोनों में और कब शुरू हुआ। शुगर है तो रेटिना की पुरानी रिपोर्ट लाएँ।'],
    ['The eye doctor may take pictures or suggest a scan if the examination shows a reason to look more closely. Ask how soon a repeat exam is needed.', 'जाँच में ज़रूरत दिखे तो डॉक्टर तस्वीर ले सकते हैं या स्कैन सुझा सकते हैं। पूछें दोबारा जाँच कितनी जल्दी चाहिए।'],
    ['Bring sunglasses if you have them and ask in advance about arranging transport after drops. If a procedure is proposed, ask about its specific risks.', 'धूप का चश्मा हो तो लाएँ और ड्रॉप के बाद घर लौटने के इंतज़ाम के बारे में पहले पूछें। प्रक्रिया सुझाई जाए तो उसके जोखिम पूछें।']
  ],
  eyelid: [
    ['For a planned visit, mention whether the swelling or irritation comes and goes. A dated photo can help show how it looked earlier.', 'तय मुलाकात में बताएँ सूजन या जलन आती-जाती है या नहीं। तारीख वाली फोटो से पहले की हालत दिखाने में मदद मिल सकती है।'],
    ['The doctor may ask about any injury and whether the lid problem affects vision or comfort. Bring any prior eye prescriptions or reports.', 'डॉक्टर चोट और पलक की समस्या का नज़र या आराम पर असर पूछ सकते हैं। आँख का पुराना पर्चा या रिपोर्ट लाएँ।'],
    ['Before a repair, ask what discomfort or healing changes to expect. Confirm whom to contact if symptoms become worse after the procedure.', 'मरम्मत से पहले पूछें कितनी तकलीफ़ हो सकती है और ठीक होने में क्या बदलाव दिखेंगे। बाद में परेशानी बढ़े तो किससे बात करनी है, जान लें।']
  ],
  optical: [
    ['Tell the doctor whether near vision or distance vision bothers you most. Mention whether your current glasses work for screens, reading or driving.', 'बताएँ पास या दूर देखने में से किसमें ज़्यादा परेशानी है। मौजूदा चश्मे से स्क्रीन, पढ़ने या गाड़ी चलाने में कैसा दिखता है, बताएँ।'],
    ['Bring your current glasses or prescription for comparison. If you want contacts, ask what a fitting visit involves and what care the lenses need.', 'तुलना के लिए अपना चश्मा या पर्चा लाएँ। लेंस चाहिए तो पूछें फिटिंग कैसे होगी और उनकी देखभाल कैसे करनी है।'],
    ['Ask what to do if a contact lens feels uncomfortable or your eye becomes red. Follow your eye doctor’s instructions for handling and cleaning lenses.', 'लेंस से तकलीफ़ हो या आँख लाल हो तो क्या करना है, पूछें। लेंस लगाने और साफ़ करने के डॉक्टर के निर्देश मानें।']
  ],
  laboratory: [
    ['Bring the test request so staff can see which samples the doctor asked for. Mention a previous fainting episode with needles if you have had one.', 'जाँच का पर्चा लाएँ ताकि लैब को पता चले डॉक्टर ने कौन-सा सैंपल माँगा है। सुई से पहले बेहोशी हुई हो तो बताएँ।'],
    ['Ask whether you need to fast, provide a urine sample or bring anything else. If preparation instructions were missed, tell staff before collection.', 'पूछें खाली पेट आना है, पेशाब का सैंपल देना है या कुछ और लाना है। तैयारी पूरी नहीं हुई तो सैंपल देने से पहले बताएँ।'],
    ['A brief pinch is common when the needle goes in. Tell staff if you feel faint during or just after a blood draw.', 'सुई लगते समय हल्की चुभन हो सकती है। खून लेते समय या उसके तुरंत बाद चक्कर जैसा लगे तो स्टाफ को बताएँ।']
  ],
  'day-care': [
    ['Day care enquiries are for a planned short visit when your doctor has suggested care or observation. Call to check what support the clinic can provide.', 'डे केयर की जानकारी उस छोटी तय मुलाकात के लिए है जिसमें डॉक्टर ने देखभाल या निगरानी सुझाई है। सुविधा की पुष्टि के लिए फ़ोन करें।'],
    ['Confirm the expected length of the visit, what to bring, and whether a companion is needed. Ask who will give you instructions before you go home.', 'पूछें कितनी देर रुकना है, क्या लाना है और किसी को साथ लाने की ज़रूरत है या नहीं। घर जाने से पहले निर्देश कौन देगा, पूछ लें।'],
    ['Ask about side effects of the specific care or medicine planned. Before leaving, confirm which problems to report and whom to contact.', 'तय देखभाल या दवा के दुष्प्रभाव पूछें। जाने से पहले समझें कौन-सी तकलीफ़ बतानी है और किससे संपर्क करना है।']
  ],
  ecg: [
    ['Share what the doctor asked the ECG to check and when you notice symptoms. Bring earlier ECG reports if you have them.', 'बताएँ डॉक्टर ने किस बात की जाँच के लिए ईसीजी लिखी है और लक्षण कब आते हैं। पुरानी ईसीजी रिपोर्ट हों तो लाएँ।'],
    ['Staff may ask you to lie still while pads are attached to the skin. Ask how to collect the report and who will explain it.', 'स्टाफ त्वचा पर पैड लगाकर आपको कुछ देर स्थिर लेटने को कह सकता है। पूछें रिपोर्ट कैसे मिलेगी और उसे कौन समझाएगा।'],
    ['An ECG records signals from your heart. The skin pads may pull briefly when removed, or leave mild redness.', 'ईसीजी दिल के संकेत रिकॉर्ड करती है। पैड हटाते समय थोड़ा खिंचाव लग सकता है या हल्की लालिमा हो सकती है।']
  ],
  pharmacy: [
    ['Call with the exact medicine name and strength if you want to check stock. Bring the prescription or its clear photo when you visit.', 'स्टॉक पूछना हो तो दवा का सही नाम और ताकत बताकर फ़ोन करें। आते वक्त पर्चा या उसकी साफ़ फोटो लाएँ।'],
    ['Ask the pharmacist to explain the label if the timing or storage is unclear. Mention other prescriptions, supplements or over-the-counter products you use.', 'समय या रखने का तरीका साफ़ न हो तो फार्मासिस्ट से लेबल समझें। बाकी दवाएँ, सप्लीमेंट और बिना पर्चे की दवाओं के बारे में भी बताएँ।'],
    ['Ask which unwanted effects matter for your particular medicine and when to contact the prescriber. Ask before substituting a medicine that is out of stock.', 'अपनी दवा के किन दुष्प्रभावों पर ध्यान देना है और डॉक्टर से कब बात करनी है, पूछें। दवा उपलब्ध न हो तो दूसरी दवा लेने से पहले पूछ लें।']
  ]
};

for (const points of Object.values(clinicServiceExtraPoints)) {
  for (const [english, hindi] of points) hindiCopy[english] = hindi;
}
