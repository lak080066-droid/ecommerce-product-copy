function generateCopy() {

    const product =
        document.getElementById("product").value;

    const flavor =
        document.getElementById("flavor").value;

    const features =
        document.getElementById("features").value;

    const customer =
        document.getElementById("customer").value;


    if (!product) {
        alert("請輸入商品名稱");
        return;
    }


    // 商品標題

    const title =
        `${product}｜${flavor}`;


    // 商品賣點

    const sellingPoint =
        `嚴選${features}，打造美味又方便的日常料理選擇。`;


    // 商品介紹

    const description =
        `${product} 精選${features}，` +
        `兼顧食材品質與美味口感。` +
        `簡單料理即可享用，` +
        `特別適合${customer}。`;


    // 使用情境

    const scenario =
        `早餐快速料理\n` +
        `下班晚餐\n` +
        `家庭聚餐\n` +
        `宵夜加菜\n` +
        `冰箱常備料理`;


    // FAQ

    const faq =
        `Q：適合哪些族群？\n` +
        `A：適合${customer}。\n\n` +

        `Q：料理方便嗎？\n` +
        `A：簡單加熱即可享用，適合忙碌日常。\n\n` +

        `Q：可以當作日常備餐嗎？\n` +
        `A：可以，放在家中作為日常備餐非常方便。`;


    // 顯示結果

    document.getElementById("title").innerText =
        title;

    document.getElementById("sellingPoint").innerText =
        sellingPoint;

    document.getElementById("description").innerText =
        description;

    document.getElementById("scenario").innerText =
        scenario;

    document.getElementById("faq").innerText =
        faq;
}
