// Translations, sample listings and helpers.
const T = {
  en: {
    tagline:'Online property sale, Bihar', nav_home:'Home', nav_types:'Property types', nav_how:'How it works', wa_contact:'WhatsApp contact',
    admin_login:'Admin login', buyer_login:'Buyer login', account:'My account', menu:'Menu', lang_btn:'हिंदी', skip:'Skip to properties',
    s1_l1:'Buy and sell land', s1_l2:'online in Bihar,', s1_l3:'the easy way', s1_p1:'Reach more buyers', s1_p2:'Papers checked by our team', s1_p3:'A fair and better price', s1_cta:'Register now',
    s2_l1:'Checked papers,', s2_l2:'verified land,', s2_l3:'fair price', s2_p1:'Khatiyan, LPC and mutation checked', s2_p2:'Site photos with GPS location', s2_p3:'Agreement prepared by us', s2_cta:'Sell your property',
    s3_l1:'Land below', s3_l2:'market price', s3_l3:'in your district', s3_p1:'Discounts up to 50%', s3_p2:'Direct from owners and brokers', s3_p3:'Help on call in Hindi', s3_cta:'See properties',
    prev_slide:'Previous slide', next_slide:'Next slide', slide_n:'Slide {n}',
    s_location:'Location', s_all_bihar:'All Bihar', s_type:'Property type', s_any_type:'Any type', s_btn:'Search', s_choose:'Choose',
    t_all:'All types', t_residential:'Residential', t_commercial:'Commercial', t_agricultural:'Agricultural', t_industrial:'Industrial', t_other:'Other',
    m1:'Papers checked by our own team', m2:'Site visit with GPS photos', m3:'Agreement prepared by us', m4:'Discounts up to 50%', m5:'Help on call in Hindi', m6:'Register with your mobile number',
    sec_list:'Properties for sale', sec_list_sub:'Our team has checked the papers of every property below. Tap View PDF to see them, Open for photos, or Contact for enquiry to ask us on WhatsApp.',
    th_id:'Property ID', th_property:'Property / Plot', th_location:'Location', th_owner:'Owner / Broker', th_gps:'Location GPS', th_docs:'Documents', th_price:'Starting price', th_discount:'Discount', th_open:'Open / Enquiry',
    view_gps:'View GPS', docs_btn:'View PDF', open:'Open', role_owner:'Owner', role_broker:'Broker',
    u_sqft:'per sq ft', u_katha:'per katha', u_decimal:'per decimal', total:'Total {amt}', below_market:'{n}% below market price',
    count_one:'1 property', count_many:'{n} properties', empty:'No property matches this search.', clear:'Show all properties',
    trust_h:'Every listing here is verified by our own team', trust_p:'Khatiyan, jamabandi, mutation, LPC, rent receipt and a site visit are checked before a property is listed.',
    trust_link:'See what we check', verified_label:'Verified by Property Bikri team', lakh:'lakh', crore:'crore', lakh_s:'L', crore_s:'Cr',
    map_title:'Properties on the map', map_sub:'Tap a pin to see the property. The map follows your search.', feed_title:'Recent activity',
    act_listed:'New listing: {title} in {place}', act_verified:'Papers checked for {id}, {place}', act_price:'Price cut on {id}, {place}. Now {n}% below market', act_sold:'{id} in {place} sold',
    news_purnia:'Listings are now open in Purnia district.', news_dec:'Our team now visits sites in Gaya and Nalanda every week.',
    ago_now:'just now', ago_min:'{n} min ago', ago_hr:'{n} hr ago', ago_day:'yesterday',
    services_title:'For sellers and buyers', nav_sell:'Sell property', cta_find:'See properties',
    sell_h:'Selling land?', sell_p:'You talk to one team from listing to registry.',
    sell_l1:'Tell us about your land on a call or with a short form', sell_l2:'Our team visits the site and checks every paper', sell_l3:'You set the price, and we list it here',
    sell_l4:'We prepare the agreement and help at registry',
    buy_h:'Buying land?', buy_p:'Every property here has its papers checked before it is listed.',
    buy_l1:'Search by district and property type', buy_l2:'See the checked papers and GPS photos', buy_l3:'Call or WhatsApp the owner or broker', buy_l4:'We prepare the agreement and help at registry',
    docs_title:'What our team checks before listing', docs_sub:'A property is listed only after all of these are in order.',
    d1_h:'Khatiyan', d1_p:'Ownership record from the land survey', d2_h:'Jamabandi', d2_p:"Seller's name in the current land register",
    d3_h:'Mutation', d3_p:"Dakhil-kharij done in the seller's name", d4_h:'LPC', d4_p:'Land possession certificate from the circle office',
    d5_h:'Rent receipt', d5_p:'Lagan paid up to date', d6_h:'No loan or case', d6_p:'No bank loan, court case or dispute on the land',
    d7_h:'Boundary and area', d7_p:'Measured on site with an amin', d8_h:'Site visit', d8_p:'Our team visits and takes GPS photos',
    how_title:'How it works', how_sub:'The paperwork is handled by our own team in Bihar. Buyers and sellers only do the parts marked for them.',
    who_seller:'Seller', who_buyer:'Buyer', who_team:'Our team',
    st1_h:'Tell us about your property', st1_p:"Fill a short form or call us. You don't need to upload anything to start.",
    st2_h:'We check papers and visit the site', st2_p:'Khatiyan, khata-khesra, mutation, LPC and rent receipt are checked before the property is listed.',
    st3_h:'Find a property and contact the seller', st3_p:'Search by district, see the papers and photos, then call or WhatsApp the owner or broker.',
    st4_h:'We prepare the agreement and help with registry', st4_p:'Buyer and seller sign the agreement we prepare. We help you through the registry office too.',
    rev_title:'What sellers and buyers say', rev_sample:'Sample reviews for this preview. Real reviews from our first buyers and sellers will replace them.',
    r1_q:'The team checked every paper first, so buyers trusted my farm land. I got a better price than the local dealer offered.',
    r1_n:'Ramesh Yadav', r1_r:'Seller, agricultural land, Bodh Gaya',
    r2_q:'I was worried about disputes. Seeing the khatiyan, mutation and LPC checked before I called the owner gave me confidence.',
    r2_n:'Anjali Kumari', r2_r:'Buyer, residential plot, Danapur',
    r3_q:'The GPS photos showed me the exact plot before I travelled, and their team came with me to the registry office.',
    r3_n:'Imran Ansari', r3_r:'Buyer, shop plot, Muzaffarpur',
    mission_title:'Why Property Bikri',
    mission_p1:'Selling land in Bihar often gets stuck on papers, middlemen and unclear prices. Buyers worry about disputes, and sellers rarely know the right price.',
    mission_p2:'We check the papers first and show them openly, so both sides can trust the deal.',
    video_cap:'Explainer video in Hindi, coming soon',
    faq_title:'Common questions', faq_sub:"Can't find your answer? Call us.",
    q1:'What does the discount mean?', a1:'It shows how far the starting price is below the usual market rate in that area, as estimated by our team.',
    q2:'Who checks the papers?', a2:'Our own verification team in Bihar. They check khatiyan, jamabandi, mutation, LPC and rent receipt, and visit the site.',
    q3:'Can I see the land before buying?', a3:'Yes. Call us or the seller and we will fix a date for a site visit.',
    q4:'What happens after I agree on a price?', a4:'You pay a deposit, sign the agreement we prepare, pay the balance and complete the registry. Our team helps at each step.',
    q5:'Is there a fee?', a5:'Browsing and seeing documents is free. Any service fee is shown before you pay.',
    q6:'Which areas do you cover?', a6:'Bihar only for now, because our team visits every site in person.',
    alert_title:'Get new properties on WhatsApp', alert_sub:'Choose your district. We will message you when a new property is listed there.',
    alert_btn:'Send me alerts', alert_done:'Done. New properties in {district} will come to {mobile} on WhatsApp.',
    help_title:'Need help? Call us', help_hours:'Monday to Saturday, 10 am to 6 pm. We serve Bihar only for now.',
    l_about:'About us', l_faq:'FAQ', l_terms:'Terms', l_privacy:'Privacy', l_grievance:'Complaints', photos:'Photos',
    a_title:'Buyer login', a_sub:'Use your mobile number. No password needed.', a_admin_title:'Admin login', a_admin_sub:'For the Property Bikri team only.',
    f_mobile:'Mobile number', f_otp:'Enter the 4-digit OTP', otp_demo:'Demo: any 4 digits will work.', send_otp:'Send OTP', verify:'Verify and continue',
    auth_done:"You're logged in as a buyer.", admin_done:'The admin panel is not part of this preview.',
    err_mobile:'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.', err_otp:'Enter the 4-digit OTP.', err_name:'Enter your name.', err_select:'Choose an option.',
    sell_title:'Sell your property', sell_sub:'Share a few details. Our verification team will call you to fix a site visit.', f_name:'Your name', sell_btn:'Request a call',
    sell_done:'Thanks, {name}. Our team will call you on {mobile}.',
    f_area:'Area', f_district:'District', f_mauza:'Mauza', f_thana:'Thana no.', f_khata:'Khata no.', f_khesra:'Khesra no.',
    call_us:'Call', whatsapp:'WhatsApp', enquire:'Contact for enquiry', enq_msg:'Hi Property Bikri, I want to enquire about this property.\n\nProperty ID: {id}\nProperty: {title}, {area}\nLocation: {place}\nStarting price: {rate} {unit} (total {total})\nDiscount: {disc}%\n{who}: {owner}\n\n{url}',
    photo_note:'Sample photo. Our team adds real site photos with GPS location, date and time.',
    pdf_pages:'{n} pages, verified copy', dl_pdf:'Download PDF', share:'Share', pdf_loading:'Preparing documents',
    pdf_fail:'The PDF could not be made. Check your internet connection and try again.', share_text:'Documents for property {id} on Property Bikri: {url}',
    doc_note:'Every page carries the Property Bikri watermark and the date it was made.',
    doc_copy:'Document copy', doc_report:'Verification report', doc_report_p:'Summary of every check by our team', doc_map:'Land map (naksha)', doc_map_p:'Plot boundary measured by our amin',
    doc_seller:'Seller', doc_status:'Status', doc_ok:'In order', doc_checked:'Checked by the Property Bikri team on {date}',
    doc_scan:'Scan of the original paper goes here', doc_plot:'This plot', doc_road:'Road', doc_north:'N', papers_title:'Papers checked by our team', stamp_mid:'VERIFIED',
    doc_sample:'Sample document for this preview. Not a legal record.', doc_wm:'Copy for property {id}, made on {date}{who}', doc_mob:', mobile ending {mob}', page_of:'Page {n} of {total}'
  },
  hi: {
    tagline:'बिहार की ऑनलाइन प्रॉपर्टी बिक्री', nav_home:'होम', nav_types:'प्रॉपर्टी के प्रकार', nav_how:'कैसे काम करता है', wa_contact:'WhatsApp संपर्क',
    admin_login:'एडमिन लॉगिन', buyer_login:'खरीदार लॉगिन', account:'मेरा खाता', menu:'मेन्यू', lang_btn:'English', skip:'सीधे प्रॉपर्टी पर जाएँ',
    s1_l1:'ज़मीन की', s1_l2:'ऑनलाइन बिक्री', s1_l3:'अब आसान', s1_p1:'अधिक खरीदारों तक पहुँच', s1_p2:'हमारी टीम करती है कागज़ों की जाँच', s1_p3:'बेहतर और उचित मूल्य', s1_cta:'अभी रजिस्टर करें',
    s2_l1:'सही कागज़,', s2_l2:'सही ज़मीन,', s2_l3:'सही दाम', s2_p1:'खतियान, एलपीसी और दाखिल-ख़ारिज की जाँच', s2_p2:'GPS लोकेशन वाली साइट फ़ोटो', s2_p3:'एग्रीमेंट हम बनाते हैं', s2_cta:'अपनी प्रॉपर्टी बेचें',
    s3_l1:'बाज़ार से कम', s3_l2:'दाम पर ज़मीन', s3_l3:'आपके ज़िले में', s3_p1:'50% तक की छूट', s3_p2:'सीधे मालिक और ब्रोकर से', s3_p3:'हिंदी में फ़ोन पर मदद', s3_cta:'प्रॉपर्टी देखें',
    prev_slide:'पिछली स्लाइड', next_slide:'अगली स्लाइड', slide_n:'स्लाइड {n}',
    s_location:'लोकेशन', s_all_bihar:'पूरा बिहार', s_type:'प्रॉपर्टी का प्रकार', s_any_type:'सभी प्रकार', s_btn:'खोजें', s_choose:'चुनें',
    t_all:'सभी प्रकार', t_residential:'आवासीय', t_commercial:'व्यावसायिक', t_agricultural:'कृषि', t_industrial:'औद्योगिक', t_other:'अन्य',
    m1:'हमारी अपनी टीम कागज़ जाँचती है', m2:'GPS फ़ोटो के साथ साइट विज़िट', m3:'एग्रीमेंट हम बनाते हैं', m4:'50% तक की छूट', m5:'हिंदी में फ़ोन पर मदद', m6:'मोबाइल नंबर से रजिस्ट्रेशन',
    sec_list:'बिक्री के लिए प्रॉपर्टी', sec_list_sub:'नीचे दी गई हर प्रॉपर्टी के कागज़ हमारी टीम जाँच चुकी है। कागज़ देखने के लिए "PDF देखें", फ़ोटो के लिए "खोलें", और WhatsApp पर पूछने के लिए "पूछताछ के लिए संपर्क करें" दबाएँ।',
    th_id:'प्रॉपर्टी आईडी', th_property:'प्रॉपर्टी / प्लॉट', th_location:'जगह', th_owner:'मालिक / ब्रोकर', th_gps:'GPS लोकेशन', th_docs:'दस्तावेज़', th_price:'शुरुआती कीमत', th_discount:'छूट', th_open:'खोलें / पूछताछ',
    view_gps:'GPS देखें', docs_btn:'PDF देखें', open:'खोलें', role_owner:'मालिक', role_broker:'ब्रोकर',
    u_sqft:'प्रति वर्ग फ़ीट', u_katha:'प्रति कट्ठा', u_decimal:'प्रति डिसमिल', total:'कुल {amt}', below_market:'बाज़ार भाव से {n}% कम',
    count_one:'1 प्रॉपर्टी', count_many:'{n} प्रॉपर्टी', empty:'इस खोज से कोई प्रॉपर्टी नहीं मिली।', clear:'सभी प्रॉपर्टी दिखाएँ',
    trust_h:'यहाँ की हर लिस्टिंग हमारी अपनी टीम ने जाँची है', trust_p:'लिस्ट करने से पहले खतियान, जमाबंदी, दाखिल-ख़ारिज, एलपीसी, लगान रसीद और साइट विज़िट की जाँच होती है।',
    trust_link:'हम क्या जाँचते हैं', verified_label:'प्रॉपर्टी बिक्री टीम द्वारा सत्यापित', lakh:'लाख', crore:'करोड़', lakh_s:'लाख', crore_s:'करोड़',
    map_title:'नक्शे पर प्रॉपर्टी', map_sub:'प्रॉपर्टी देखने के लिए पिन दबाएँ। नक्शा आपकी खोज के हिसाब से बदलता है।', feed_title:'हाल की गतिविधि',
    act_listed:'नई लिस्टिंग: {place} में {title}', act_verified:'{id}, {place} के कागज़ जाँचे गए', act_price:'{id}, {place} की कीमत घटी। अब बाज़ार भाव से {n}% कम', act_sold:'{place} की {id} बिक गई',
    news_purnia:'पूर्णिया ज़िले में अब लिस्टिंग शुरू।', news_dec:'हमारी टीम अब हर हफ़्ते गया और नालंदा में साइट विज़िट करती है।',
    ago_now:'अभी', ago_min:'{n} मिनट पहले', ago_hr:'{n} घंटे पहले', ago_day:'कल',
    services_title:'विक्रेता और खरीदार के लिए', nav_sell:'प्रॉपर्टी बेचें', cta_find:'प्रॉपर्टी देखें',
    sell_h:'ज़मीन बेचनी है?', sell_p:'लिस्टिंग से रजिस्ट्री तक एक ही टीम से बात करें।',
    sell_l1:'कॉल या छोटे फ़ॉर्म से अपनी ज़मीन के बारे में बताइए', sell_l2:'हमारी टीम साइट देखती है और हर कागज़ जाँचती है', sell_l3:'कीमत आप तय करते हैं, और हम यहाँ लिस्ट करते हैं',
    sell_l4:'एग्रीमेंट हम बनाते हैं और रजिस्ट्री में मदद करते हैं',
    buy_h:'ज़मीन खरीदनी है?', buy_p:'यहाँ हर प्रॉपर्टी के कागज़ लिस्ट करने से पहले जाँचे जाते हैं।',
    buy_l1:'ज़िला और प्रॉपर्टी के प्रकार से खोजें', buy_l2:'जाँचे गए कागज़ और GPS फ़ोटो देखें', buy_l3:'मालिक या ब्रोकर को कॉल या WhatsApp करें', buy_l4:'एग्रीमेंट हम बनाते हैं और रजिस्ट्री में मदद करते हैं',
    docs_title:'लिस्ट करने से पहले हमारी टीम क्या जाँचती है', docs_sub:'ये सब ठीक होने के बाद ही प्रॉपर्टी लिस्ट होती है।',
    d1_h:'खतियान', d1_p:'सर्वे का मालिकाना रिकॉर्ड', d2_h:'जमाबंदी', d2_p:'मौजूदा भूमि रजिस्टर में विक्रेता का नाम',
    d3_h:'दाखिल-ख़ारिज', d3_p:'विक्रेता के नाम पर म्यूटेशन हो चुका', d4_h:'एलपीसी', d4_p:'अंचल कार्यालय से भूमि कब्ज़ा प्रमाण पत्र',
    d5_h:'लगान रसीद', d5_p:'लगान अब तक जमा', d6_h:'कोई लोन या केस नहीं', d6_p:'ज़मीन पर कोई बैंक लोन, कोर्ट केस या विवाद नहीं',
    d7_h:'सीमा और रकबा', d7_p:'अमीन से साइट पर नापी', d8_h:'साइट विज़िट', d8_p:'हमारी टीम जाकर GPS फ़ोटो लेती है',
    how_title:'कैसे काम करता है', how_sub:'कागज़ी काम बिहार में हमारी अपनी टीम संभालती है। खरीदार और विक्रेता को सिर्फ़ अपने हिस्से का काम करना है।',
    who_seller:'विक्रेता', who_buyer:'खरीदार', who_team:'हमारी टीम',
    st1_h:'अपनी प्रॉपर्टी के बारे में बताइए', st1_p:'छोटा फ़ॉर्म भरें या हमें कॉल करें। शुरू करने के लिए कुछ भी अपलोड नहीं करना है।',
    st2_h:'हम कागज़ जाँचते हैं और साइट देखते हैं', st2_p:'लिस्ट करने से पहले खतियान, खाता-खेसरा, दाखिल-ख़ारिज, एलपीसी और लगान रसीद की जाँच होती है।',
    st3_h:'प्रॉपर्टी चुनें और विक्रेता से बात करें', st3_p:'ज़िले से खोजें, कागज़ और फ़ोटो देखें, फिर मालिक या ब्रोकर को कॉल या WhatsApp करें।',
    st4_h:'हम एग्रीमेंट बनाते हैं और रजिस्ट्री में मदद करते हैं', st4_p:'खरीदार और विक्रेता हमारा बनाया एग्रीमेंट साइन करते हैं। रजिस्ट्री ऑफ़िस में भी हम साथ देते हैं।',
    rev_title:'विक्रेता और खरीदार क्या कहते हैं', rev_sample:'ये इस प्रीव्यू के सैंपल रिव्यू हैं। हमारे पहले खरीदारों और विक्रेताओं के असली रिव्यू इनकी जगह लेंगे।',
    r1_q:'टीम ने पहले हर कागज़ जाँचा, इसलिए खरीदारों ने मेरी खेती की ज़मीन पर भरोसा किया। लोकल डीलर के ऑफ़र से बेहतर कीमत मिली।',
    r1_n:'रमेश यादव', r1_r:'विक्रेता, खेती की ज़मीन, बोधगया',
    r2_q:'मुझे विवाद का डर था। मालिक को कॉल करने से पहले खतियान, दाखिल-ख़ारिज और एलपीसी जाँचे हुए देखकर भरोसा हुआ।',
    r2_n:'अंजलि कुमारी', r2_r:'खरीदार, आवासीय प्लॉट, दानापुर',
    r3_q:'GPS फ़ोटो से जाने से पहले ही सही प्लॉट दिख गया, और उनकी टीम रजिस्ट्री ऑफ़िस तक साथ आई।',
    r3_n:'इमरान अंसारी', r3_r:'खरीदार, दुकान का प्लॉट, मुज़फ़्फ़रपुर',
    mission_title:'प्रॉपर्टी बिक्री क्यों',
    mission_p1:'बिहार में ज़मीन बेचना अक्सर कागज़, बिचौलियों और साफ़ कीमत न होने से अटक जाता है। खरीदार को विवाद का डर रहता है, और विक्रेता को सही कीमत का पता नहीं होता।',
    mission_p2:'हम पहले कागज़ जाँचते हैं और सबको खुलकर दिखाते हैं, ताकि दोनों तरफ़ भरोसा रहे।',
    video_cap:'हिंदी में जानकारी वाला वीडियो, जल्द आ रहा है',
    faq_title:'आम सवाल', faq_sub:'जवाब नहीं मिला? हमें कॉल करें।',
    q1:'छूट का क्या मतलब है?', a1:'यह बताता है कि शुरुआती कीमत उस इलाके के आम बाज़ार भाव से कितनी कम है। यह अनुमान हमारी टीम लगाती है।',
    q2:'कागज़ कौन जाँचता है?', a2:'बिहार में हमारी अपनी जाँच टीम। वे खतियान, जमाबंदी, दाखिल-ख़ारिज, एलपीसी और लगान रसीद जाँचते हैं, और साइट देखते हैं।',
    q3:'क्या खरीदने से पहले ज़मीन देख सकते हैं?', a3:'हाँ। हमें या विक्रेता को कॉल करें, हम साइट विज़िट की तारीख तय कर देंगे।',
    q4:'कीमत तय होने के बाद क्या होता है?', a4:'आप बयाना देते हैं, हमारा बनाया एग्रीमेंट साइन करते हैं, बाकी रकम देते हैं और रजिस्ट्री होती है। हर कदम पर हमारी टीम मदद करती है।',
    q5:'क्या कोई फ़ीस है?', a5:'प्रॉपर्टी और दस्तावेज़ देखना मुफ़्त है। कोई भी सर्विस फ़ीस भुगतान से पहले दिखाई जाती है।',
    q6:'आप किन इलाकों में काम करते हैं?', a6:'अभी केवल बिहार में, क्योंकि हमारी टीम हर साइट खुद जाकर देखती है।',
    alert_title:'नई प्रॉपर्टी की जानकारी WhatsApp पर पाएँ', alert_sub:'अपना ज़िला चुनें। वहाँ नई प्रॉपर्टी लिस्ट होने पर हम आपको मैसेज करेंगे।',
    alert_btn:'मुझे अलर्ट भेजें', alert_done:'हो गया। {district} की नई प्रॉपर्टी {mobile} पर WhatsApp से आएगी।',
    help_title:'मदद चाहिए? हमें कॉल करें', help_hours:'सोमवार से शनिवार, सुबह 10 से शाम 6 बजे। अभी हम केवल बिहार में सेवा देते हैं।',
    l_about:'हमारे बारे में', l_faq:'सवाल-जवाब', l_terms:'नियम व शर्तें', l_privacy:'प्राइवेसी', l_grievance:'शिकायत', photos:'फ़ोटो',
    a_title:'खरीदार लॉगिन', a_sub:'अपना मोबाइल नंबर डालें। पासवर्ड की ज़रूरत नहीं।', a_admin_title:'एडमिन लॉगिन', a_admin_sub:'केवल प्रॉपर्टी बिक्री टीम के लिए।',
    f_mobile:'मोबाइल नंबर', f_otp:'4 अंकों का OTP डालें', otp_demo:'डेमो: कोई भी 4 अंक चलेंगे।', send_otp:'OTP भेजें', verify:'जाँचें और आगे बढ़ें',
    auth_done:'आप खरीदार के रूप में लॉग इन हैं।', admin_done:'एडमिन पैनल इस प्रीव्यू का हिस्सा नहीं है।',
    err_mobile:'6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का मोबाइल नंबर डालें।', err_otp:'4 अंकों का OTP डालें।', err_name:'अपना नाम डालें।', err_select:'कोई विकल्प चुनें।',
    sell_title:'अपनी प्रॉपर्टी बेचें', sell_sub:'थोड़ी जानकारी दें। हमारी जाँच टीम साइट विज़िट तय करने के लिए आपको कॉल करेगी।', f_name:'आपका नाम', sell_btn:'कॉल का अनुरोध करें',
    sell_done:'धन्यवाद, {name}। हमारी टीम आपको {mobile} पर कॉल करेगी।',
    f_area:'रकबा', f_district:'ज़िला', f_mauza:'मौज़ा', f_thana:'थाना नं.', f_khata:'खाता नं.', f_khesra:'खेसरा नं.',
    call_us:'कॉल करें', whatsapp:'WhatsApp', enquire:'पूछताछ के लिए संपर्क करें', enq_msg:'नमस्ते प्रॉपर्टी बिक्री, मुझे इस प्रॉपर्टी के बारे में जानकारी चाहिए।\n\nप्रॉपर्टी आईडी: {id}\nप्रॉपर्टी: {title}, {area}\nजगह: {place}\nशुरुआती कीमत: {rate} {unit} (कुल {total})\nछूट: {disc}%\n{who}: {owner}\n\n{url}',
    photo_note:'सैंपल फ़ोटो। हमारी टीम GPS लोकेशन, तारीख और समय वाली असली साइट फ़ोटो जोड़ती है।',
    pdf_pages:'{n} पेज, सत्यापित कॉपी', dl_pdf:'PDF डाउनलोड करें', share:'शेयर करें', pdf_loading:'दस्तावेज़ तैयार हो रहे हैं',
    pdf_fail:'PDF नहीं बन पाई। इंटरनेट कनेक्शन देखें और फिर कोशिश करें।', share_text:'प्रॉपर्टी बिक्री पर प्रॉपर्टी {id} के दस्तावेज़: {url}',
    doc_note:'हर पेज पर प्रॉपर्टी बिक्री का वॉटरमार्क और बनने की तारीख होती है।',
    doc_copy:'दस्तावेज़ की कॉपी', doc_report:'सत्यापन रिपोर्ट', doc_report_p:'हमारी टीम की हर जाँच का सार', doc_map:'ज़मीन का नक्शा', doc_map_p:'हमारे अमीन द्वारा नापी गई प्लॉट की सीमा',
    doc_seller:'विक्रेता', doc_status:'स्थिति', doc_ok:'सही पाया गया', doc_checked:'{date} को प्रॉपर्टी बिक्री टीम ने जाँचा',
    doc_scan:'असली कागज़ की स्कैन कॉपी यहाँ लगेगी', doc_plot:'यह प्लॉट', doc_road:'सड़क', doc_north:'उ', papers_title:'हमारी टीम ने ये कागज़ जाँचे', stamp_mid:'सत्यापित',
    doc_sample:'यह प्रीव्यू के लिए सैंपल दस्तावेज़ है। कानूनी रिकॉर्ड नहीं।', doc_wm:'प्रॉपर्टी {id} की कॉपी, {date}{who}', doc_mob:', मोबाइल नंबर ...{mob}', page_of:'पेज {n} / {total}'
  }
};

const DISTRICTS = {
  patna:['Patna','पटना'], gaya:['Gaya','गया'], muzaffarpur:['Muzaffarpur','मुज़फ़्फ़रपुर'], bhagalpur:['Bhagalpur','भागलपुर'],
  darbhanga:['Darbhanga','दरभंगा'], vaishali:['Vaishali','वैशाली'], purnia:['Purnia','पूर्णिया'], nalanda:['Nalanda','नालंदा'],
  bhojpur:['Bhojpur','भोजपुर'], saran:['Saran','सारण'], begusarai:['Begusarai','बेगूसराय'], samastipur:['Samastipur','समस्तीपुर']
};
const TYPES = ['residential','commercial','agricultural','industrial','other'];
// Stock photos (credited in the footer). Shown as samples until real site photos exist.
const IMG = {
  plot:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Typical_village_of_India.jpg/960px-Typical_village_of_India.jpg',
  house:'https://images.unsplash.com/photo-1643474003587-8bbf4bbc01d9?w=800&q=70&auto=format&fit=crop',
  shop:'https://images.unsplash.com/photo-1679286831195-1557302912c9?w=800&q=70&auto=format&fit=crop',
  farm:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Corn_field_Balutola.jpg/1280px-Corn_field_Balutola.jpg',
  rice:'https://images.unsplash.com/photo-1751779058043-9bdf3480182e?w=800&q=70&auto=format&fit=crop',
  godown:'https://images.unsplash.com/photo-1655575900119-2f19ba5718d0?w=800&q=70&auto=format&fit=crop',
  pond:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/A_pond_in_a_village_%28India%2C_2013%29.jpg/1280px-A_pond_in_a_village_%28India%2C_2013%29.jpg',
  fields:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Rice_fields_near_Darbhanga%2C_Bihar_2.jpg/1280px-Rice_fields_near_Darbhanga%2C_Bihar_2.jpg'
};

// Sample listings. rate = starting price per unit; price = total; discount = % below market rate (team estimate).
const D = 86400;
const DATA = [
  {id:'PB-1001', pin:'801503', visited:6, img:'plot', lat:25.6337, lng:85.0469, type:'residential', district:'patna', title:['Residential plot','आवासीय प्लॉट'], area:['2,400 sq ft','2,400 वर्ग फ़ीट'], place:['Danapur, Patna','दानापुर, पटना'], rate:1000, unit:'sqft', price:2400000, discount:50, owner:['Sunil Kumar','सुनील कुमार'], role:'owner', thana:21, khata:145, khesra:812},
  {id:'PB-1024', pin:'800020', visited:4, img:'house', lat:25.5946, lng:85.164, type:'residential', district:'patna', title:['House with 2 rooms','2 कमरों वाला मकान'], area:['2.5 katha','2.5 कट्ठा'], place:['Kankarbagh, Patna','कंकड़बाग, पटना'], rate:1120000, unit:'katha', price:2800000, discount:20, owner:['Rakesh Sinha','राकेश सिन्हा'], role:'broker', thana:7, khata:62, khesra:1290},
  {id:'PB-1027', pin:'846001', visited:9, img:'plot', lat:26.121, lng:85.8962, type:'residential', district:'darbhanga', title:['Residential plot','आवासीय प्लॉट'], area:['4 katha','4 कट्ठा'], place:['Laheriasarai, Darbhanga','लहेरियासराय, दरभंगा'], rate:550000, unit:'katha', price:2200000, discount:15, owner:['Meena Devi','मीना देवी'], role:'owner', thana:40, khata:201, khesra:967},
  {id:'PB-1025', pin:'842001', visited:5, img:'shop', lat:26.1209, lng:85.3647, type:'commercial', district:'muzaffarpur', title:['Shop plot on main road','मुख्य सड़क पर दुकान का प्लॉट'], area:['1,800 sq ft','1,800 वर्ग फ़ीट'], place:['Station Road, Muzaffarpur','स्टेशन रोड, मुज़फ़्फ़रपुर'], rate:2350, unit:'sqft', price:4230000, discount:30, owner:['Mohd. Arif','मो. आरिफ़'], role:'broker', thana:33, khata:310, khesra:2045},
  {id:'PB-1026', pin:'824231', visited:11, img:'farm', lat:24.6961, lng:84.9869, type:'agricultural', district:'gaya', title:['Farm land with boring','बोरिंग वाली खेती की ज़मीन'], area:['20 katha','20 कट्ठा'], place:['Bodh Gaya, Gaya','बोधगया, गया'], rate:92500, unit:'katha', price:1850000, discount:10, owner:['Ramesh Yadav','रमेश यादव'], role:'owner', thana:12, khata:88, khesra:455},
  {id:'PB-1028', pin:'853201', visited:8, img:'rice', lat:25.388, lng:86.932, type:'agricultural', district:'bhagalpur', title:['Farm land','खेती की ज़मीन'], area:['45 decimal','45 डिसमिल'], place:['Bihpur, Bhagalpur','बिहपुर, भागलपुर'], rate:21500, unit:'decimal', price:967500, discount:25, owner:['Pooja Kumari','पूजा कुमारी'], role:'owner', thana:18, khata:57, khesra:333},
  {id:'PB-1029', pin:'844101', visited:3, img:'godown', lat:25.6858, lng:85.2146, type:'industrial', district:'vaishali', title:['Land for godown','गोदाम के लिए ज़मीन'], area:['10 katha','10 कट्ठा'], place:['Hajipur, Vaishali','हाजीपुर, वैशाली'], rate:750000, unit:'katha', price:7500000, discount:12, owner:['Vikash Singh','विकास सिंह'], role:'broker', thana:26, khata:402, khesra:1876},
  {id:'PB-1030', pin:'854330', visited:12, img:'pond', lat:25.8556, lng:87.539, type:'other', district:'purnia', title:['Pond with land','ज़मीन के साथ तालाब'], area:['40 katha','40 कट्ठा'], place:['Kasba, Purnia','कसबा, पूर्णिया'], rate:37500, unit:'katha', price:1500000, discount:18, owner:['Nasir Ansari','नासिर अंसारी'], role:'owner', thana:9, khata:115, khesra:621}
];
const start = Date.now();

let lang = 'en';
try { lang = localStorage.getItem('pb-lang') === 'hi' ? 'hi' : 'en'; } catch {}
let loggedIn = false;
try { loggedIn = sessionStorage.getItem('pb-auth') === '1'; } catch {}

const $ = s => document.querySelector(s);
const li = () => lang === 'hi' ? 1 : 0;
const loc = () => lang === 'hi' ? 'hi-IN' : 'en-IN';
const t = (k, vars) => (T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars?.[v] ?? '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const visitDate = p => new Date(start - p.visited * D * 1000).toLocaleDateString(loc(), {day:'numeric', month:'short'});
function money(n){
  if (n < 1e5) return '₹' + n.toLocaleString('en-IN');
  const cr = n >= 1e7, v = +(n / (cr ? 1e7 : 1e5)).toFixed(2);
  return '₹' + v.toLocaleString('en-IN') + ' ' + t(cr ? 'crore' : 'lakh');
}
const rate = p => '₹' + p.rate.toLocaleString('en-IN');

const clearErrors = f => f.querySelectorAll('.err').forEach(e => { e.textContent = ''; e.closest('label').querySelector('[aria-invalid]')?.removeAttribute('aria-invalid'); });
// Field validation with messages in the current language, shown under the field.
function check(input, ok, msgKey){
  const box = input.closest('label');
  let err = box.querySelector('.err');
  if (!err) {
    err = document.createElement('small');
    err.className = 'err'; err.id = input.id + 'Err';
    box.append(err); input.setAttribute('aria-describedby', err.id);
  }
  err.textContent = ok ? '' : t(msgKey);
  input.setAttribute('aria-invalid', String(!ok));
  if (!ok) input.focus();
  return ok;
}
const validMobile = v => /^[6-9]\d{9}$/.test(v);

// Login dialog: role is 'buyer' or 'admin'.
let authRole = 'buyer';
function openAuth(role = 'buyer'){
  authRole = role;
  const f = $('#authForm'), admin = role === 'admin';
  $('#aTitle').textContent = t(admin ? 'a_admin_title' : 'a_title');
  $('#aSub').textContent = t(admin ? 'a_admin_sub' : 'a_sub');
  const done = !admin && loggedIn;
  f.reset(); clearErrors(f); f.hidden = done;
  $('#authDone').textContent = t(admin ? 'admin_done' : 'auth_done'); $('#authDone').hidden = !done;
  $('#otpWrap').hidden = $('#otpNote').hidden = true;
  $('#authBtn').textContent = t('send_otp');
  $('#auth').showModal();
}
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  const m = $('#aMobile'), o = $('#aOtp');
  if (!check(m, validMobile(m.value), 'err_mobile')) return;
  if ($('#otpWrap').hidden){
    // shortcut: no real OTP is sent; wire to an SMS OTP provider in the backend.
    $('#otpWrap').hidden = $('#otpNote').hidden = false;
    $('#authBtn').textContent = t('verify');
    o.focus();
    return;
  }
  if (!check(o, /^\d{4}$/.test(o.value), 'err_otp')) return;
  $('#authForm').hidden = true; $('#authDone').hidden = false;
  // shortcut: admin login is a placeholder; the admin panel is not built.
  if (authRole === 'admin') return;
  loggedIn = true;
  try { sessionStorage.setItem('pb-auth', '1'); sessionStorage.setItem('pb-mob', m.value.slice(-4)); } catch {}
  $('#buyerBtn span').textContent = t('account');
});

document.querySelectorAll('form input, form select').forEach(el => el.addEventListener('input', () => {
  el.removeAttribute('aria-invalid');
  const err = el.closest('label').querySelector('.err');
  if (err) err.textContent = '';
}));

$('#langBtn').addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  try { localStorage.setItem('pb-lang', lang); } catch {}
  applyLang();
});
