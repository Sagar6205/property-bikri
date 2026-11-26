// Shared by index.html and property.html: translations, sample listings and helpers.
const T = {
  en: {
    tagline:'Online land auction, Bihar', nav_home:'Home', nav_auctions:'Auctions', nav_how:'How it works', nav_sell:'Sell property', nav_help:'Help',
    login:'Login / Register', account:'My account', menu:'Menu', lang_btn:'हिंदी',
    hero_title:'Buy and sell land in Bihar through open auction.',
    hero_sub:'Our own team checks every paper before the auction and prepares the agreement after it. You just place your bid.',
    cta_find:'Find an auction', skip:'Skip to auctions', skip_main:'Skip to content',
    rec_title:'Property record', f_district:'District', f_mauza:'Mauza', f_thana:'Thana no.', f_khata:'Khata no.', f_khesra:'Khesra no.', f_area:'Area',
    rec_district:'Patna', rec_mauza:'Kankarbagh', rec_area:'2.5 katha',
    chk_owner:'Ownership (khatiyan) checked', chk_mutation:'Mutation (dakhil-kharij) done', chk_rent:'Rent receipt (lagan) up to date', chk_site:'Site visited by our team', chk_lpc:'LPC available',
    stamp_ring:'PAPERS CHECKED ✦ PROPERTY BIKRI TEAM ✦', stamp_mid:'VERIFIED',
    s_district:'District', s_all_bihar:'All Bihar', s_type:'Property type', s_any_type:'Any type', s_budget:'Budget', s_btn:'Search', s_choose:'Choose',
    b_any:'Any budget', b_u10:'Under ₹10 lakh', b_10_25:'₹10 to 25 lakh', b_25_50:'₹25 to 50 lakh', b_o50:'Above ₹50 lakh',
    t_all:'All', t_residential:'Residential', t_commercial:'Commercial', t_agricultural:'Agricultural', t_industrial:'Industrial', t_other:'Other',
    sec_auctions:'Upcoming auctions', sec_auctions_sub:'Our team has checked the papers of every property below. Tap View to see the papers, price and dates.',
    th_id:'Auction ID', th_property:'Property', th_location:'Location', th_price:'Price', th_when:'Starts in', th_action:'Action',
    p_start:'Starting price', p_current:'Current bid', live:'Live now', ends_in:'Ends in', starting_now:'Starting now', ended:'Ended',
    btn_view:'View', btn_bid:'Bid now', checked:'Papers checked',
    count_one:'1 auction', count_many:'{n} auctions', empty:'No auction matches these filters.', clear:'Show all auctions',
    day:'day', days:'days', hr:'hr', hrs:'hrs', lakh:'lakh', crore:'crore',
    how_title:'How an auction works here', how_sub:'The paperwork is handled by our own team in Bihar. Buyers and sellers only do the parts marked for them.',
    who_seller:'Seller', who_buyer:'Buyer', who_team:'Our team',
    st1_h:'Tell us about your property', st1_p:"Fill a short form or call us. You don't need to upload anything to start.",
    st2_h:'We check papers and visit the site', st2_p:'Khatiyan, khata-khesra, mutation, LPC and rent receipt are checked before the auction goes live.',
    st3_h:'Register and bid online', st3_p:"Register with your mobile number, pay the EMD and bid from your phone. If you don't win, your EMD is refunded.",
    st4_h:'We prepare the agreement and help with registry', st4_p:'The highest bidder and the seller sign the agreement we prepare. We help you through the registry office too.',
    help_title:'Need help? Call us', help_hours:'Monday to Saturday, 10 am to 6 pm. We serve Bihar only for now.',
    l_about:'About us', l_faq:'FAQ', l_terms:'Terms', l_privacy:'Privacy', l_grievance:'Complaints',
    d_emd:'EMD to join', d_emd_note:'Refunded if you don\'t win', d_date:'Auction date', d_visit:'Site visit', d_visit_val:'Call us to fix a date',
    d_record:'Land record', d_checks:'Checked by our team', d_register:'Register to bid', d_join:'Join this auction', d_joined:'You have joined. We will send the bidding link to your mobile before the auction starts.',
    close:'Close',
    a_title:'Login or register', a_sub:'Use your mobile number. No password needed.', f_mobile:'Mobile number', f_otp:'Enter the 4-digit OTP',
    otp_demo:'Demo: any 4 digits will work.', send_otp:'Send OTP', verify:'Verify and continue', auth_done:"You're logged in. You can now join auctions.",
    err_mobile:'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.', err_otp:'Enter the 4-digit OTP.', err_name:'Enter your name.', err_select:'Choose an option.',
    sell_title:'Sell your property', sell_sub:'Share a few details. Our verification team will call you to fix a site visit.', f_name:'Your name', sell_btn:'Request a call',
    sell_done:'Thanks, {name}. Our team will call you on {mobile}.',
    m1:'Papers checked by our own team', m2:'Site visit before every auction', m3:'Agreement prepared by us', m4:"EMD refunded if you don't win", m5:'Help on call in Hindi', m6:'Register with your mobile number',
    map_title:'Auctions on the map', map_sub:'Tap a pin to see the property. The map follows your search filters.', feed_title:'Recent activity',
    act_bid:'New bid of {amt} on {id}, {place}', act_verified:'Papers checked for {id}, {place}', act_sold:'{id} in {place} sold for {amt}', act_listed:'New listing: {title} in {place}',
    news_purnia:'Auctions are now open in Purnia district.', news_dec:'December auction dates for Gaya and Nalanda are out.',
    ago_now:'just now', ago_min:'{n} min ago', ago_hr:'{n} hr ago', ago_day:'yesterday', lakh_s:'L', crore_s:'Cr',
    photo_note:'Sample photos. After the site visit, our team adds real photos with GPS location, date and time.', photos:'Photos',
    types_title:'Browse by property type', services_title:'For sellers and buyers',
    sell_h:'Selling land?', sell_p:'You talk to one team from listing to registry.',
    sell_l1:'Tell us about your land on a call or with a short form', sell_l2:'Our team visits the site and checks every paper', sell_l3:'You decide the starting price',
    sell_l4:'Buyers bid openly, and you confirm the highest bid', sell_l5:'We prepare the agreement and help at registry',
    buy_h:'Buying land?', buy_p:'Every property here has its papers checked before the auction.',
    buy_l1:'Register with your mobile number', buy_l2:'See the checked papers and visit the site before you bid', buy_l3:"Pay the EMD to join. It is refunded if you don't win",
    buy_l4:'Bid from your phone, wherever you are', buy_l5:'After you win: 25% deposit, agreement, then registry',
    docs_title:'What our team checks before every auction', docs_sub:'An auction goes live only after all of these are in order.',
    d1_h:'Khatiyan', d1_p:'Ownership record from the land survey', d2_h:'Jamabandi', d2_p:"Seller's name in the current land register",
    d3_h:'Mutation', d3_p:"Dakhil-kharij done in the seller's name", d4_h:'LPC', d4_p:'Land possession certificate from the circle office',
    d5_h:'Rent receipt', d5_p:'Lagan paid up to date', d6_h:'No loan or case', d6_p:'No bank loan, court case or dispute on the land',
    d7_h:'Boundary and area', d7_p:'Measured on site with an amin', d8_h:'Site visit', d8_p:'Our team visits and takes photos',
    mission_title:'Why Property Bikri',
    mission_p1:'Selling land in Bihar often gets stuck on papers, middlemen and unclear prices. Buyers worry about disputes, and sellers rarely know the right price.',
    mission_p2:'We check the papers first. Then open bidding sets the price, so both sides can trust the deal.',
    video_cap:'Explainer video in Hindi, coming soon',
    faq_title:'Common questions', faq_sub:"Can't find your answer? Call us.",
    q1:'What is EMD?', a1:"EMD (earnest money deposit) is a small amount you pay to join an auction. Each property shows its EMD. If you don't win, it is refunded.",
    q2:'Who checks the papers?', a2:'Our own verification team in Bihar. They check khatiyan, jamabandi, mutation, LPC and rent receipt, and visit the site.',
    q3:'Can I see the land before bidding?', a3:'Yes. Call us and we will fix a date for a site visit before the auction.',
    q4:'What happens after I win?', a4:'The seller confirms the highest bid. You pay 25% as deposit, sign the agreement we prepare, pay the balance and complete the registry. Our team helps at each step.',
    q5:'Is there a fee to register?', a5:'Browsing auctions is free. Bidding needs a registration fee, which is shown before you pay.',
    q6:'Which areas do you cover?', a6:'Bihar only for now, because our team visits every site in person.',
    alert_title:'Get new auctions on WhatsApp', alert_sub:'Choose your district. We will message you when a new auction is listed there.',
    alert_btn:'Send me alerts', alert_done:'Done. New auctions in {district} will come to {mobile} on WhatsApp.',
    trust_h:'Every listing here is verified by our own team', trust_p:'Khatiyan, jamabandi, mutation, LPC, rent receipt and a site visit are checked before an auction goes live.',
    trust_link:'See what we check', visited:'Site visited {date}', emd_short:'EMD {amt}', verified_label:'Verified by Property Bikri team',
    rev_title:'What sellers and buyers say', rev_sample:'Sample reviews for this preview. Real reviews from our first buyers and sellers will replace them.',
    r1_q:'Our farm land got four bids. The team checked every paper first, so buyers trusted it and the price went above what the local dealer offered.',
    r1_n:'Ramesh Yadav', r1_r:'Seller, agricultural land, Bodh Gaya',
    r2_q:'I was worried about disputes. Seeing the khatiyan, mutation and LPC checked before bidding gave me confidence.',
    r2_n:'Anjali Kumari', r2_r:'Buyer, residential plot, Danapur',
    r3_q:'Bidding from my phone was simple, and their team came with me to the registry office.',
    r3_n:'Imran Ansari', r3_r:'Buyer, shop plot, Muzaffarpur',
    back_all:'All auctions', tab_overview:'Overview', tab_papers:'Papers', tab_location:'Location', tab_dates:'Auction dates', tab_bids:'Bids', tab_questions:'Questions',
    status_upcoming:'Upcoming auction', starts_in:'Starts in', photo_alt:'Photo {n} of {title}', prev:'Previous photo', next:'Next photo',
    details_title:'Land details', f_possession:'Possession', possession_val:'Physical, with the seller',
    about_tpl:'{title} of {area} in {place}. Our team checked the papers and visited the site on {date}. You can also visit the site before the auction.',
    papers_title:'Papers checked by our team', papers_when:'Papers checked and site visited on {date}', show_all_checks:'Show all {n} checks', papers_verified:'Verified on {date} by the Property Bikri team', checked_on:'Checked {date}',
    papers_note:'Anyone can preview these papers. Register with your mobile number to download them.',
    loc_title:'Location', loc_note:'The pin shows the approximate area. Our team shows the exact plot during the site visit.', directions:'Get directions',
    dates_title:'Auction dates', tl_visit:'Site visit', tl_visit_d:'Until {date}', tl_emd:'Pay EMD', tl_emd_d:'By {date}',
    tl_start:'Auction starts', tl_end:'Auction ends', tl_confirm:'Seller confirms the highest bid', tl_confirm_d:'After the auction',
    tl_registry:'25% deposit, agreement and registry', tl_registry_d:'Our team helps at each step',
    bids_title:'Latest bids', bidder:'Bidder {n}', q_title:'Questions about this auction', similar_title:'Similar auctions',
    bid_step:'Bid increase', book_visit:'Book a site visit', call_us:'Call us', whatsapp:'WhatsApp',
    wa_text:'Hi, I want to know about auction {id}.', visit_sub:'Choose a day. Our team will call you to confirm the time.', f_day:'Preferred day',
    visit_done:'Thanks, {name}. Our team will call you on {mobile} to confirm your visit on {day}.',
    geo_state:'Bihar', geo_ll:'Lat {lat}° N, Long {lng}° E', geo_by:'Photo by Property Bikri team',
    docs_h:'Documents', docs_sub:'Open a copy of each paper. Every copy carries the Property Bikri watermark.',
    doc_view:'Preview', doc_dl:'Download', doc_dl_login:'Register to download', doc_alt:'Copy of {name} with Property Bikri watermark',
    doc_report:'Verification report', doc_report_p:'Summary of every check by our team', doc_map:'Land map (naksha)', doc_map_p:'Plot boundary measured by our amin',
    doc_copy:'Document copy', doc_seller:'Seller', doc_seller_val:'Shown to registered bidders', doc_status:'Status', doc_ok:'In order',
    doc_checked:'Checked by the Property Bikri team on {date}', doc_scan:'Scan of the original paper goes here', doc_plot:'This plot', doc_road:'Road', doc_north:'N',
    doc_sample:'Sample document for this preview. Not a legal record.', doc_wm_view:'Preview copy for auction {id}, made on {date}',
    doc_wm_dl:'Copy for auction {id}, downloaded on {date} by {who}', doc_mob:'mobile ending {mob}', doc_bidder:'a registered bidder',
    doc_note:"The watermark shows who downloaded the copy and when. Please don't share it outside the auction.",
    nf_title:'We could not find this auction', nf_p:'It may have ended, or the link may be wrong.', joined_short:'Joined'
  },
  hi: {
    tagline:'बिहार की ऑनलाइन ज़मीन नीलामी', nav_home:'होम', nav_auctions:'नीलामी', nav_how:'कैसे काम करता है', nav_sell:'प्रॉपर्टी बेचें', nav_help:'मदद',
    login:'लॉगिन / रजिस्टर', account:'मेरा खाता', menu:'मेन्यू', lang_btn:'English',
    hero_title:'बिहार में ज़मीन खुली नीलामी से खरीदें और बेचें।',
    hero_sub:'नीलामी से पहले हर कागज़ की जाँच हमारी टीम करती है, और बाद में एग्रीमेंट भी वही बनाती है। आप बस बोली लगाइए।',
    cta_find:'नीलामी देखें', skip:'सीधे नीलामी पर जाएँ', skip_main:'सीधे मुख्य जानकारी पर जाएँ',
    rec_title:'प्रॉपर्टी रिकॉर्ड', f_district:'ज़िला', f_mauza:'मौज़ा', f_thana:'थाना नं.', f_khata:'खाता नं.', f_khesra:'खेसरा नं.', f_area:'रकबा',
    rec_district:'पटना', rec_mauza:'कंकड़बाग', rec_area:'2.5 कट्ठा',
    chk_owner:'मालिकाना हक़ (खतियान) जाँचा गया', chk_mutation:'दाखिल-ख़ारिज हो चुका है', chk_rent:'लगान रसीद अपडेट है', chk_site:'हमारी टीम ने साइट देखी', chk_lpc:'एलपीसी उपलब्ध',
    stamp_ring:'प्रॉपर्टी बिक्री टीम द्वारा कागज़ जाँचे गए ✦ बिहार ✦', stamp_mid:'सत्यापित',
    s_district:'ज़िला', s_all_bihar:'पूरा बिहार', s_type:'प्रॉपर्टी का प्रकार', s_any_type:'सभी प्रकार', s_budget:'बजट', s_btn:'खोजें', s_choose:'चुनें',
    b_any:'कोई भी बजट', b_u10:'₹10 लाख से कम', b_10_25:'₹10 से 25 लाख', b_25_50:'₹25 से 50 लाख', b_o50:'₹50 लाख से ज़्यादा',
    t_all:'सभी', t_residential:'आवासीय', t_commercial:'व्यावसायिक', t_agricultural:'कृषि', t_industrial:'औद्योगिक', t_other:'अन्य',
    sec_auctions:'आने वाली नीलामी', sec_auctions_sub:'नीचे दी गई हर प्रॉपर्टी के कागज़ हमारी टीम जाँच चुकी है। कागज़, कीमत और तारीख देखने के लिए "देखें" दबाएँ।',
    th_id:'नीलामी आईडी', th_property:'प्रॉपर्टी', th_location:'जगह', th_price:'कीमत', th_when:'कब शुरू', th_action:'कार्य',
    p_start:'शुरुआती कीमत', p_current:'मौजूदा बोली', live:'अभी लाइव', ends_in:'खत्म होने में', starting_now:'शुरू हो रही है', ended:'खत्म',
    btn_view:'देखें', btn_bid:'बोली लगाएँ', checked:'कागज़ जाँचे गए',
    count_one:'1 नीलामी', count_many:'{n} नीलामी', empty:'इन फ़िल्टर से कोई नीलामी नहीं मिली।', clear:'सभी नीलामी दिखाएँ',
    day:'दिन', days:'दिन', hr:'घंटा', hrs:'घंटे', lakh:'लाख', crore:'करोड़',
    how_title:'यहाँ नीलामी कैसे होती है', how_sub:'कागज़ी काम बिहार में हमारी अपनी टीम संभालती है। खरीदार और विक्रेता को सिर्फ़ अपने हिस्से का काम करना है।',
    who_seller:'विक्रेता', who_buyer:'खरीदार', who_team:'हमारी टीम',
    st1_h:'अपनी प्रॉपर्टी के बारे में बताइए', st1_p:'छोटा फ़ॉर्म भरें या हमें कॉल करें। शुरू करने के लिए कुछ भी अपलोड नहीं करना है।',
    st2_h:'हम कागज़ जाँचते हैं और साइट देखते हैं', st2_p:'नीलामी शुरू होने से पहले खतियान, खाता-खेसरा, दाखिल-ख़ारिज, एलपीसी और लगान रसीद की जाँच होती है।',
    st3_h:'रजिस्टर करें और ऑनलाइन बोली लगाएँ', st3_p:'मोबाइल नंबर से रजिस्टर करें, EMD जमा करें और फ़ोन से बोली लगाएँ। नीलामी न जीतने पर EMD वापस मिल जाता है।',
    st4_h:'हम एग्रीमेंट बनाते हैं और रजिस्ट्री में मदद करते हैं', st4_p:'सबसे ऊँची बोली वाला खरीदार और विक्रेता हमारा बनाया एग्रीमेंट साइन करते हैं। रजिस्ट्री ऑफ़िस में भी हम साथ देते हैं।',
    help_title:'मदद चाहिए? हमें कॉल करें', help_hours:'सोमवार से शनिवार, सुबह 10 से शाम 6 बजे। अभी हम केवल बिहार में सेवा देते हैं।',
    l_about:'हमारे बारे में', l_faq:'सवाल-जवाब', l_terms:'नियम व शर्तें', l_privacy:'प्राइवेसी', l_grievance:'शिकायत',
    d_emd:'भाग लेने के लिए EMD', d_emd_note:'न जीतने पर वापस', d_date:'नीलामी की तारीख', d_visit:'साइट विज़िट', d_visit_val:'तारीख तय करने के लिए कॉल करें',
    d_record:'ज़मीन का रिकॉर्ड', d_checks:'हमारी टीम ने जाँचा', d_register:'बोली के लिए रजिस्टर करें', d_join:'इस नीलामी में शामिल हों', d_joined:'आप शामिल हो गए। नीलामी शुरू होने से पहले बोली का लिंक आपके मोबाइल पर भेजा जाएगा।',
    close:'बंद करें',
    a_title:'लॉगिन या रजिस्टर', a_sub:'अपना मोबाइल नंबर डालें। पासवर्ड की ज़रूरत नहीं।', f_mobile:'मोबाइल नंबर', f_otp:'4 अंकों का OTP डालें',
    otp_demo:'डेमो: कोई भी 4 अंक चलेंगे।', send_otp:'OTP भेजें', verify:'जाँचें और आगे बढ़ें', auth_done:'आप लॉग इन हो गए। अब आप नीलामी में शामिल हो सकते हैं।',
    err_mobile:'6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का मोबाइल नंबर डालें।', err_otp:'4 अंकों का OTP डालें।', err_name:'अपना नाम डालें।', err_select:'कोई विकल्प चुनें।',
    sell_title:'अपनी प्रॉपर्टी बेचें', sell_sub:'थोड़ी जानकारी दें। हमारी जाँच टीम साइट विज़िट तय करने के लिए आपको कॉल करेगी।', f_name:'आपका नाम', sell_btn:'कॉल का अनुरोध करें',
    sell_done:'धन्यवाद, {name}। हमारी टीम आपको {mobile} पर कॉल करेगी।',
    m1:'हमारी अपनी टीम कागज़ जाँचती है', m2:'हर नीलामी से पहले साइट विज़िट', m3:'एग्रीमेंट हम बनाते हैं', m4:'न जीतने पर EMD वापस', m5:'हिंदी में फ़ोन पर मदद', m6:'मोबाइल नंबर से रजिस्ट्रेशन',
    map_title:'नक्शे पर नीलामी', map_sub:'प्रॉपर्टी देखने के लिए पिन दबाएँ। नक्शा आपके खोज फ़िल्टर के हिसाब से बदलता है।', feed_title:'हाल की गतिविधि',
    act_bid:'{id}, {place} पर {amt} की नई बोली', act_verified:'{id}, {place} के कागज़ जाँचे गए', act_sold:'{place} की {id} {amt} में बिकी', act_listed:'नई लिस्टिंग: {place} में {title}',
    news_purnia:'पूर्णिया ज़िले में अब नीलामी शुरू।', news_dec:'गया और नालंदा की दिसंबर नीलामी की तारीखें जारी।',
    ago_now:'अभी', ago_min:'{n} मिनट पहले', ago_hr:'{n} घंटे पहले', ago_day:'कल', lakh_s:'लाख', crore_s:'करोड़',
    photo_note:'सैंपल फ़ोटो। साइट विज़िट के बाद हमारी टीम GPS लोकेशन, तारीख और समय वाली असली फ़ोटो जोड़ती है।', photos:'फ़ोटो',
    types_title:'प्रॉपर्टी के प्रकार से देखें', services_title:'विक्रेता और खरीदार के लिए',
    sell_h:'ज़मीन बेचनी है?', sell_p:'लिस्टिंग से रजिस्ट्री तक एक ही टीम से बात करें।',
    sell_l1:'कॉल या छोटे फ़ॉर्म से अपनी ज़मीन के बारे में बताइए', sell_l2:'हमारी टीम साइट देखती है और हर कागज़ जाँचती है', sell_l3:'शुरुआती कीमत आप तय करते हैं',
    sell_l4:'खरीदार खुली बोली लगाते हैं, और सबसे ऊँची बोली आप मंज़ूर करते हैं', sell_l5:'एग्रीमेंट हम बनाते हैं और रजिस्ट्री में मदद करते हैं',
    buy_h:'ज़मीन खरीदनी है?', buy_p:'यहाँ हर प्रॉपर्टी के कागज़ नीलामी से पहले जाँचे जाते हैं।',
    buy_l1:'मोबाइल नंबर से रजिस्टर करें', buy_l2:'बोली से पहले जाँचे गए कागज़ देखें और साइट विज़िट करें', buy_l3:'भाग लेने के लिए EMD जमा करें। न जीतने पर वापस मिलता है',
    buy_l4:'कहीं से भी फ़ोन पर बोली लगाएँ', buy_l5:'जीतने के बाद: 25% जमा, एग्रीमेंट, फिर रजिस्ट्री',
    docs_title:'हर नीलामी से पहले हमारी टीम क्या जाँचती है', docs_sub:'ये सब ठीक होने के बाद ही नीलामी शुरू होती है।',
    d1_h:'खतियान', d1_p:'सर्वे का मालिकाना रिकॉर्ड', d2_h:'जमाबंदी', d2_p:'मौजूदा भूमि रजिस्टर में विक्रेता का नाम',
    d3_h:'दाखिल-ख़ारिज', d3_p:'विक्रेता के नाम पर म्यूटेशन हो चुका', d4_h:'एलपीसी', d4_p:'अंचल कार्यालय से भूमि कब्ज़ा प्रमाण पत्र',
    d5_h:'लगान रसीद', d5_p:'लगान अब तक जमा', d6_h:'कोई लोन या केस नहीं', d6_p:'ज़मीन पर कोई बैंक लोन, कोर्ट केस या विवाद नहीं',
    d7_h:'सीमा और रकबा', d7_p:'अमीन से साइट पर नापी', d8_h:'साइट विज़िट', d8_p:'हमारी टीम जाकर फ़ोटो लेती है',
    mission_title:'प्रॉपर्टी बिक्री क्यों',
    mission_p1:'बिहार में ज़मीन बेचना अक्सर कागज़, बिचौलियों और साफ़ कीमत न होने से अटक जाता है। खरीदार को विवाद का डर रहता है, और विक्रेता को सही कीमत का पता नहीं होता।',
    mission_p2:'हम पहले कागज़ जाँचते हैं। फिर खुली बोली से कीमत तय होती है, ताकि दोनों तरफ़ भरोसा रहे।',
    video_cap:'हिंदी में जानकारी वाला वीडियो, जल्द आ रहा है',
    faq_title:'आम सवाल', faq_sub:'जवाब नहीं मिला? हमें कॉल करें।',
    q1:'EMD क्या है?', a1:'EMD (बयाना राशि) नीलामी में शामिल होने के लिए जमा की जाने वाली छोटी रकम है। हर प्रॉपर्टी पर उसका EMD लिखा होता है। न जीतने पर यह वापस मिल जाता है।',
    q2:'कागज़ कौन जाँचता है?', a2:'बिहार में हमारी अपनी जाँच टीम। वे खतियान, जमाबंदी, दाखिल-ख़ारिज, एलपीसी और लगान रसीद जाँचते हैं, और साइट देखते हैं।',
    q3:'क्या बोली से पहले ज़मीन देख सकते हैं?', a3:'हाँ। हमें कॉल करें, हम नीलामी से पहले साइट विज़िट की तारीख तय कर देंगे।',
    q4:'जीतने के बाद क्या होता है?', a4:'विक्रेता सबसे ऊँची बोली मंज़ूर करते हैं। आप 25% जमा करते हैं, हमारा बनाया एग्रीमेंट साइन करते हैं, बाकी रकम देते हैं और रजिस्ट्री होती है। हर कदम पर हमारी टीम मदद करती है।',
    q5:'क्या रजिस्ट्रेशन की फ़ीस है?', a5:'नीलामी देखना मुफ़्त है। बोली लगाने के लिए रजिस्ट्रेशन फ़ीस लगती है, जो भुगतान से पहले दिखाई जाती है।',
    q6:'आप किन इलाकों में काम करते हैं?', a6:'अभी केवल बिहार में, क्योंकि हमारी टीम हर साइट खुद जाकर देखती है।',
    alert_title:'नई नीलामी की जानकारी WhatsApp पर पाएँ', alert_sub:'अपना ज़िला चुनें। वहाँ नई नीलामी आने पर हम आपको मैसेज करेंगे।',
    alert_btn:'मुझे अलर्ट भेजें', alert_done:'हो गया। {district} की नई नीलामी {mobile} पर WhatsApp से आएगी।',
    trust_h:'यहाँ की हर लिस्टिंग हमारी अपनी टीम ने जाँची है', trust_p:'नीलामी शुरू होने से पहले खतियान, जमाबंदी, दाखिल-ख़ारिज, एलपीसी, लगान रसीद और साइट विज़िट की जाँच होती है।',
    trust_link:'हम क्या जाँचते हैं', visited:'साइट विज़िट {date}', emd_short:'EMD {amt}', verified_label:'प्रॉपर्टी बिक्री टीम द्वारा सत्यापित',
    rev_title:'विक्रेता और खरीदार क्या कहते हैं', rev_sample:'ये इस प्रीव्यू के सैंपल रिव्यू हैं। हमारे पहले खरीदारों और विक्रेताओं के असली रिव्यू इनकी जगह लेंगे।',
    r1_q:'हमारी खेती की ज़मीन पर चार बोलियाँ आईं। टीम ने पहले हर कागज़ जाँचा, इसलिए खरीदारों ने भरोसा किया और कीमत लोकल डीलर के ऑफ़र से ज़्यादा मिली।',
    r1_n:'रमेश यादव', r1_r:'विक्रेता, खेती की ज़मीन, बोधगया',
    r2_q:'मुझे विवाद का डर था। बोली से पहले खतियान, दाखिल-ख़ारिज और एलपीसी जाँचे हुए देखकर भरोसा हुआ।',
    r2_n:'अंजलि कुमारी', r2_r:'खरीदार, आवासीय प्लॉट, दानापुर',
    r3_q:'फ़ोन से बोली लगाना आसान था, और उनकी टीम रजिस्ट्री ऑफ़िस तक साथ आई।',
    r3_n:'इमरान अंसारी', r3_r:'खरीदार, दुकान का प्लॉट, मुज़फ़्फ़रपुर',
    back_all:'सभी नीलामी', tab_overview:'जानकारी', tab_papers:'कागज़', tab_location:'लोकेशन', tab_dates:'नीलामी की तारीखें', tab_bids:'बोलियाँ', tab_questions:'सवाल',
    status_upcoming:'आने वाली नीलामी', starts_in:'शुरू होने में', photo_alt:'{title} की फ़ोटो {n}', prev:'पिछली फ़ोटो', next:'अगली फ़ोटो',
    details_title:'ज़मीन की जानकारी', f_possession:'कब्ज़ा', possession_val:'भौतिक, विक्रेता के पास',
    about_tpl:'{place} में {area} का {title}। हमारी टीम ने {date} को कागज़ जाँचे और साइट देखी। नीलामी से पहले आप भी साइट देख सकते हैं।',
    papers_title:'हमारी टीम ने ये कागज़ जाँचे', papers_when:'{date} को कागज़ जाँचे गए और साइट देखी गई', show_all_checks:'सभी {n} जाँच देखें', papers_verified:'{date} को प्रॉपर्टी बिक्री टीम ने सत्यापित किया', checked_on:'{date} को जाँचा',
    papers_note:'कोई भी ये कागज़ देख सकता है। डाउनलोड करने के लिए मोबाइल नंबर से रजिस्टर करें।',
    loc_title:'लोकेशन', loc_note:'पिन लगभग इलाका दिखाता है। साइट विज़िट में हमारी टीम सही प्लॉट दिखाती है।', directions:'रास्ता देखें',
    dates_title:'नीलामी की तारीखें', tl_visit:'साइट विज़िट', tl_visit_d:'{date} तक', tl_emd:'EMD जमा करें', tl_emd_d:'{date} तक',
    tl_start:'नीलामी शुरू', tl_end:'नीलामी खत्म', tl_confirm:'विक्रेता सबसे ऊँची बोली मंज़ूर करते हैं', tl_confirm_d:'नीलामी के बाद',
    tl_registry:'25% जमा, एग्रीमेंट और रजिस्ट्री', tl_registry_d:'हर कदम पर हमारी टीम मदद करती है',
    bids_title:'ताज़ा बोलियाँ', bidder:'बोलीदाता {n}', q_title:'इस नीलामी के बारे में सवाल', similar_title:'मिलती-जुलती नीलामी',
    bid_step:'बोली बढ़ाने की रकम', book_visit:'साइट विज़िट बुक करें', call_us:'कॉल करें', whatsapp:'WhatsApp',
    wa_text:'नमस्ते, मुझे नीलामी {id} के बारे में जानना है।', visit_sub:'दिन चुनें। समय तय करने के लिए हमारी टीम आपको कॉल करेगी।', f_day:'पसंद का दिन',
    visit_done:'धन्यवाद, {name}। {day} की विज़िट तय करने के लिए हमारी टीम आपको {mobile} पर कॉल करेगी।',
    geo_state:'बिहार', geo_ll:'अक्षांश {lat}° उ., देशांतर {lng}° पू.', geo_by:'प्रॉपर्टी बिक्री टीम द्वारा ली गई फ़ोटो',
    docs_h:'दस्तावेज़', docs_sub:'हर कागज़ की कॉपी खोलकर देखें। हर कॉपी पर प्रॉपर्टी बिक्री का वॉटरमार्क होता है।',
    doc_view:'देखें', doc_dl:'डाउनलोड', doc_dl_login:'डाउनलोड के लिए रजिस्टर करें', doc_alt:'प्रॉपर्टी बिक्री वॉटरमार्क वाली {name} की कॉपी',
    doc_report:'सत्यापन रिपोर्ट', doc_report_p:'हमारी टीम की हर जाँच का सार', doc_map:'ज़मीन का नक्शा', doc_map_p:'हमारे अमीन द्वारा नापी गई प्लॉट की सीमा',
    doc_copy:'दस्तावेज़ की कॉपी', doc_seller:'विक्रेता', doc_seller_val:'रजिस्टर्ड बोलीदाताओं को दिखाया जाता है', doc_status:'स्थिति', doc_ok:'सही पाया गया',
    doc_checked:'{date} को प्रॉपर्टी बिक्री टीम ने जाँचा', doc_scan:'असली कागज़ की स्कैन कॉपी यहाँ लगेगी', doc_plot:'यह प्लॉट', doc_road:'सड़क', doc_north:'उ',
    doc_sample:'यह प्रीव्यू के लिए सैंपल दस्तावेज़ है। कानूनी रिकॉर्ड नहीं।', doc_wm_view:'नीलामी {id} की प्रीव्यू कॉपी, {date}',
    doc_wm_dl:'नीलामी {id} की कॉपी, {date} को {who} द्वारा डाउनलोड की गई', doc_mob:'मोबाइल नंबर ...{mob}', doc_bidder:'रजिस्टर्ड बोलीदाता',
    doc_note:'वॉटरमार्क में लिखा होता है कि कॉपी किसने और कब डाउनलोड की। कृपया इसे नीलामी के बाहर साझा न करें।',
    nf_title:'यह नीलामी नहीं मिली', nf_p:'हो सकता है यह खत्म हो गई हो, या लिंक गलत हो।', joined_short:'शामिल'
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
  pond:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/A_pond_in_a_village_%28India%2C_2013%29.jpg/1280px-A_pond_in_a_village_%28India%2C_2013%29.jpg'
};
const BUDGETS = { any:[0,Infinity], u10:[0,1e6], '10_25':[1e6,2.5e6], '25_50':[2.5e6,5e6], o50:[5e6,Infinity] };

// Sample listings. secs = seconds until the auction starts (or ends, when live).
// TODO: add photos: [...] per listing from the verification team's site visit, and show them in the table and detail view.
const D = 86400, H = 3600;
const DATA = [
  {id:'PB-1001', visited:6, img:'plot', lat:25.6337, lng:85.0469, type:'residential', district:'patna', title:['Residential plot','आवासीय प्लॉट'], area:['3 katha','3 कट्ठा'], place:['Danapur, Patna','दानापुर, पटना'], price:1450000, live:true, secs:18*60+25, thana:21, khata:145, khesra:812},
  {id:'PB-1024', visited:4, img:'house', lat:25.5946, lng:85.164, type:'residential', district:'patna', title:['House with 2 rooms','2 कमरों वाला मकान'], area:['2.5 katha','2.5 कट्ठा'], place:['Kankarbagh, Patna','कंकड़बाग, पटना'], price:2800000, secs:2*D+4*H+12*60, thana:7, khata:62, khesra:1290},
  {id:'PB-1027', visited:9, img:'plot', lat:26.121, lng:85.8962, type:'residential', district:'darbhanga', title:['Residential plot','आवासीय प्लॉट'], area:['4 katha','4 कट्ठा'], place:['Laheriasarai, Darbhanga','लहेरियासराय, दरभंगा'], price:2200000, secs:3*D+2*H, thana:40, khata:201, khesra:967},
  {id:'PB-1025', visited:5, img:'shop', lat:26.1209, lng:85.3647, type:'commercial', district:'muzaffarpur', title:['Shop plot on main road','मुख्य सड़क पर दुकान का प्लॉट'], area:['1,800 sq ft','1,800 वर्ग फ़ीट'], place:['Station Road, Muzaffarpur','स्टेशन रोड, मुज़फ़्फ़रपुर'], price:4200000, secs:4*D+12*H, thana:33, khata:310, khesra:2045},
  {id:'PB-1026', visited:11, img:'farm', lat:24.6961, lng:84.9869, type:'agricultural', district:'gaya', title:['Farm land with boring','बोरिंग वाली खेती की ज़मीन'], area:['1 bigha','1 बीघा'], place:['Bodh Gaya, Gaya','बोधगया, गया'], price:1850000, secs:6*D+8*H, thana:12, khata:88, khesra:455},
  {id:'PB-1028', visited:8, img:'rice', lat:25.388, lng:86.932, type:'agricultural', district:'bhagalpur', title:['Farm land','खेती की ज़मीन'], area:['45 decimal','45 डिसमिल'], place:['Bihpur, Bhagalpur','बिहपुर, भागलपुर'], price:960000, secs:9*D+5*H, thana:18, khata:57, khesra:333},
  {id:'PB-1029', visited:3, img:'godown', lat:25.6858, lng:85.2146, type:'industrial', district:'vaishali', title:['Land for godown','गोदाम के लिए ज़मीन'], area:['10 katha','10 कट्ठा'], place:['Hajipur, Vaishali','हाजीपुर, वैशाली'], price:7500000, secs:12*D+1*H, thana:26, khata:402, khesra:1876},
  {id:'PB-1030', visited:12, img:'pond', lat:25.8556, lng:87.539, type:'other', district:'purnia', title:['Pond with land','ज़मीन के साथ तालाब'], area:['2 bigha','2 बीघा'], place:['Kasba, Purnia','कसबा, पूर्णिया'], price:1500000, secs:14*D+3*H, thana:9, khata:115, khesra:621}
];
const start = Date.now();
DATA.forEach((p, i) => {
  const d = new Date(start + p.secs * 1000);
  if (!p.live) d.setHours(i % 2 ? 11 : 15, 0, 0, 0); // auctions start at 11 am or 3 pm
  p.at = +d;
});

let lang = 'en';
try { lang = localStorage.getItem('pb-lang') === 'hi' ? 'hi' : 'en'; } catch {}
let loggedIn = false;
try { loggedIn = sessionStorage.getItem('pb-auth') === '1'; } catch {}

const $ = s => document.querySelector(s);
const li = () => lang === 'hi' ? 1 : 0;
const t = (k, vars) => (T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars?.[v] ?? '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// shortcut: EMD fixed at 10% of price; replace with per-listing EMD from the backend.
const emdOf = p => Math.round(p.price * 0.1);
const shortDate = ts => new Date(ts).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {day:'numeric', month:'short', hour:'numeric', minute:'2-digit'});
const visitDate = p => new Date(start - p.visited * D * 1000).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {day:'numeric', month:'short'});
function money(n){
  if (n < 1e5) return '₹' + n.toLocaleString('en-IN');
  const cr = n >= 1e7, v = +(n / (cr ? 1e7 : 1e5)).toFixed(2);
  return '₹' + v.toLocaleString('en-IN') + ' ' + t(cr ? 'crore' : 'lakh');
}
function timeLeft(ms, live){
  const s = Math.max(0, Math.floor(ms / 1000));
  if (s === 0) return t(live ? 'ended' : 'starting_now');
  const d = Math.floor(s / D), h = Math.floor(s % D / H), m = Math.floor(s % H / 60), sec = s % 60;
  if (d > 0) return `${d} ${t(d === 1 ? 'day' : 'days')} ${h} ${t(h === 1 ? 'hr' : 'hrs')}`;
  const p = x => String(x).padStart(2, '0');
  return `${p(h)}:${p(m)}:${p(sec)}`;
}
function auctionDate(p){
  return new Date(p.at).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {day:'numeric', month:'short', year:'numeric', hour:'numeric', minute:'2-digit'});
}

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


function openAuth(){
  const f = $('#authForm');
  f.reset(); clearErrors(f); f.hidden = loggedIn; $('#authDone').hidden = !loggedIn;
  $('#otpWrap').hidden = $('#otpNote').hidden = true;
  $('#authBtn').textContent = t('send_otp');
  $('#auth').showModal();
}
if ($('#authForm')) $('#authForm').addEventListener('submit', e => {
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
  loggedIn = true;
  try { sessionStorage.setItem('pb-auth', '1'); sessionStorage.setItem('pb-mob', m.value.slice(-4)); } catch {}
  $('#authForm').hidden = true; $('#authDone').hidden = false;
  document.querySelector('.login').textContent = t('account');
  window.onLogin?.();
});

document.querySelectorAll('form input, form select').forEach(el => el.addEventListener('input', () => {
  el.removeAttribute('aria-invalid');
  const err = el.closest('label').querySelector('.err');
  if (err) err.textContent = '';
}));

$('#menuBtn')?.addEventListener('click', () => {
  const open = $('.nav').classList.toggle('open');
  $('#menuBtn').setAttribute('aria-expanded', String(open));
});

$('#langBtn')?.addEventListener('click', () => {
  lang = lang === 'en' ? 'hi' : 'en';
  try { localStorage.setItem('pb-lang', lang); } catch {}
  applyLang();
});

// Clicks shared by every page
document.addEventListener('click', e => {
  const el = e.target.closest('button, a');
  if (!el) {
    if (e.target.tagName === 'DIALOG') e.target.close(); // click on backdrop
    return;
  }
  if (el.dataset.open === 'auth') openAuth();
  if (el.hasAttribute('data-close')) el.closest('dialog').close();
  if (el.dataset.id) location.href = 'property.html?id=' + encodeURIComponent(el.dataset.id);
  if (el.closest('#links')) {
    $('.nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  }
});
