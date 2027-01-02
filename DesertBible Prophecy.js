(() => {
  "use strict";
  // Ranges use the reader's standard English numbering. Summaries are paraphrases.
  const pairs = [
    ["Immanuel", ["Isaiah",7,14,16], ["Matthew",1,20,23],
      "Isaiah gives the house of David a sign during a political crisis. A child will be called Immanuel.",
      "Matthew connects Jesus’ conception and birth with the promise of God’s presence.",
      "Matthew 1:22–23 quotes Isaiah. The Greek version uses a word commonly translated virgin. The Hebrew term means young woman. Isaiah also gives a time frame relevant to King Ahaz.",33],
    ["A ruler from Bethlehem", ["Micah",5,2,2], ["Matthew",2,1,6],
      "Micah looks to little Bethlehem for a ruler who will lead Israel.",
      "When Herod asks where the Messiah is to be born, the priests and scribes point to Bethlehem, where Matthew says Jesus was born.",
      "Matthew 2:6 adapts Micah’s wording and echoes the shepherd language of 2 Samuel 5:2. The quotation explains the choice of town.",34],
    ["Called out of Egypt", ["Hosea",11,1,1], ["Matthew",2,13,15],
      "Hosea looks back at the exodus. The son God called out of Egypt was Israel.",
      "Matthew sees Jesus retracing Israel’s journey when his family takes refuge in Egypt and later returns.",
      "Matthew 2:15 quotes Hosea. Read Matthew 2:19–21 for the return. This is typology, a way of seeing an earlier story repeated with new meaning.", "08","Earlier pattern"],
    ["Rachel’s tears", ["Jeremiah",31,15,15], ["Matthew",2,16,18],
      "Jeremiah pictures Rachel mourning her children in exile. The next verses offer hope of return.",
      "Matthew uses Rachel’s lament to express the grief of families in Bethlehem after Herod’s order.",
      "Matthew 2:17–18 quotes Jeremiah’s lament. It connects two experiences of loss without identifying Bethlehem as Jeremiah’s original setting.", "09","Earlier lament"],
    ["The king arrives in humility", ["Zechariah",9,9,9], ["Matthew",21,1,9],
      "Zion’s king comes humbly, riding on a donkey.",
      "Matthew describes Jesus riding into Jerusalem as crowds welcome him as the son of David.",
      "Matthew 21:4–5 introduces the quotation as fulfillment. The opening echoes Isaiah 62:11. John 12:14–16 also connects the ride with Zechariah.",35],
    ["The king enters Jerusalem", ["Zechariah",9,9,9], ["John",12,12,16],
      "Zechariah calls Jerusalem to welcome a humble king riding on a donkey.",
      "John describes Jesus finding a young donkey and riding it during his welcome into Jerusalem.",
      "John 12:15 quotes the image of the king. Verse 16 says the disciples understood the connection only after Jesus was glorified.",35],
    ["Dividing the garments", ["Psalms",22,18,18], ["John",19,23,24],
      "In a prayer of distress, the sufferer describes people dividing his clothes and casting lots.",
      "John describes the soldiers dividing Jesus’ clothing and casting lots for his seamless tunic.",
      "John 19:24 quotes the psalm and calls this fulfillment. The original poem is a lament, which Christians read in light of the crucifixion.",35,"Earlier lament"],
    ["The silent servant", ["Isaiah",53,7,8], ["Acts",8,30,35],
      "The servant suffers injustice and remains silent like a lamb being led to slaughter.",
      "An Ethiopian official asks whom Isaiah means. Philip begins with that passage to tell him about Jesus.",
      "Acts 8:32–33 quotes the Greek form of Isaiah. Verse 35 gives Philip’s Christian reading. Interpreters differ about the servant’s identity in Isaiah.",50],
    ["Bearing our suffering", ["Isaiah",53,4,4], ["Matthew",8,16,17],
      "Isaiah describes a servant carrying the suffering and sickness of others.",
      "Matthew connects Jesus’ healing of the sick with the servant’s work.",
      "Matthew 8:17 quotes Isaiah directly. Here Matthew focuses on healing during Jesus’ ministry. Justin discusses the wider servant passage in relation to Jesus’ suffering.",50],
    ["Healing through suffering", ["Isaiah",53,5,6], ["1 Peter",2,24,25],
      "The servant is wounded for others. The people are compared to sheep that have wandered away.",
      "Peter applies these images to Christ bearing sins on the cross and to people returning to their shepherd.",
      "Compare the wounds in 1 Peter 2:24 with Isaiah 53:5 and the wandering sheep in verse 25 with Isaiah 53:6. Peter uses both images to explain a changed life.",50],
    ["At God’s right hand", ["Psalms",110,1,1], ["Acts",2,32,36],
      "A royal psalm invites the figure addressed as lord to sit at God’s right hand.",
      "In Acts, Peter applies the psalm to Jesus’ exaltation after the resurrection.",
      "Acts 2:34–35 quotes the psalm. Peter argues that David did not ascend into heaven and understands the invitation as addressed to Jesus.",45,"Royal psalm"],
    ["Signs of restoration", ["Isaiah",35,5,6], ["Matthew",11,2,6],
      "Isaiah pictures a time of restoration when blind people see, deaf people hear and those unable to walk leap for joy.",
      "When John’s disciples ask if Jesus is the one to come, Jesus points to what people can see and hear.",
      "Matthew 11:5 echoes Isaiah’s images and the good news of Isaiah 61:1. This is an allusion. Matthew does not introduce it as a direct quotation.",48]
  ];

  const significance={
    "Immanuel":"Matthew uses the name Immanuel, meaning God with us, to explain what Jesus’ birth means for his readers.",
    "A ruler from Bethlehem":"The birthplace links Jesus to David’s hometown and to the promise of a ruler who will care for Israel like a shepherd.",
    "Called out of Egypt":"Matthew presents Jesus as sharing Israel’s story. The journey through Egypt becomes a way to understand what it means for Jesus to be God’s Son.",
    "Rachel’s tears":"Rachel’s voice gives the grieving families of Bethlehem a place in Israel’s longer story of loss and hope.",
    "The king arrives in humility":"The donkey tells the crowd what kind of king is arriving. The next verse in Zechariah describes peace replacing weapons of war.",
    "The king enters Jerusalem":"John shows the disciples looking back after Jesus’ glorification and recognizing the meaning of his humble entrance.",
    "Dividing the garments":"John uses the sufferer’s prayer to show the humiliation Jesus endured even in the handling of his clothes.",
    "The silent servant":"The official’s question about the servant becomes Philip’s starting point for explaining Jesus.",
    "Bearing our suffering":"Matthew sees Jesus’ care for sick people as a way the servant bears human suffering.",
    "Healing through suffering":"Peter uses the image of healing to describe leaving sin behind and returning to the shepherd.",
    "At God’s right hand":"Peter uses the royal image to explain what Jesus’ resurrection means for his authority as Lord.",
    "Signs of restoration":"Jesus invites John’s disciples to recognize God’s promised restoration in the lives of people who can now see, hear and walk."
  };

  function lookup({book,chapter,verse}, translation) {
    if (translation === "LXX") return [];
    const hits = [];
    for (const pair of pairs) {
      for (const side of [1,2]) {
        const [name,ch,start,end] = pair[side];
        if (name === book && ch === +chapter && start <= +verse && +verse <= end)
          hits.push({pair,side,role:side === 1 ? pair[7] || "Prophecy" : "Fulfillment"});
      }
    }
    return hits;
  }

  function mount(parent,ref,translation,follow) {
    const hits = lookup(ref,translation);
    if (!hits.length) return;
    function add(node,tag,text) {
      const el = document.createElement(tag);
      el.textContent = text;
      node.appendChild(el);
      return el;
    }
    const box = add(parent,"details","");
    box.className = "db-prophecy";
    const tab = add(box,"summary","Prophecy · " + (hits[0].side === 2 ? "Fulfillment" : "Original passage"));
    tab.addEventListener("click", () => requestAnimationFrame(() => {
      if (box.open) tab.scrollIntoView({block:"start"});
    }));
    for (const {pair,side} of hits) {
      const card = add(box,"article","");
      add(card,"h3",pair[0]);
      for (const i of [1,2]) {
        const [book,chapter,verse,end] = pair[i];
        const label = i === 1 ? pair[7] || "The prophecy" : "The fulfillment";
        add(card,"strong",label + (side === i ? " · You’re here" : ""));
        const link = add(card,"button",book+" "+chapter+":"+verse+(end>verse?"–"+end:"")+" ↗");
        link.type = "button";
        if (side === i && +ref.verse === verse) {
          link.disabled = true;
          link.textContent = link.textContent.replace(" ↗","");
        } else link.onclick = () => follow({book,chapter,verse});
        add(card,"p",pair[i+2]);
      }
      if(significance[pair[0]]) {
        add(card,"strong","Why it matters");
        add(card,"p",significance[pair[0]]);
      }
      add(card,"strong","The evidence");
      add(card,"p",pair[5]);
      add(card,"strong","Early church reading");
      const ch = pair[6], justin = typeof ch === "number";
      const source = add(card,"a",justin ? "Justin Martyr · First Apology "+ch+" (2nd century)" :
        "John Chrysostom · Homily "+Number(ch)+" on Matthew (4th century)");
      source.href = "https://www.newadvent.org/fathers/" + (justin ? "0126" : "2001"+ch) + ".htm";
      source.target = "_blank";
      source.rel = "noopener noreferrer";
    }
    add(box,"small","These summaries trace how early Christians read the passages. The church writings document later interpretation rather than eyewitness testimony.");
  }
  window.DesertBibleProphecy = {lookup,mount,significance};
})();
