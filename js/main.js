// 穴埋め形式です。空いている箇所を埋めて実装してください

$(function () {
  
  /*=================================================
    スムーススクロール
    ===================================================*/
    $('a[href^="#"]').click(function(){
      let href = $(this).attr("href");
      let target =$(href == "#" || href == "" ? "html" : href);
      let position = target.offset().top;
      $("html, body").animate({scrollTop: position }, 600 , "swing");
      return false;
    })
    


  /*=================================================
    画像拡大
    ===================================================*/

// メイン画像に表示する画像のパス（2枚目を指定）
const defaultImageSrc = "/img/お部屋画像1.png"; 

// ページ読み込み時にデフォルト画像を表示
$('#main-display').attr('src', defaultImageSrc);

// サムネイルクリック時の切り替え処理（HTMLの onclick は不要になります）
$('.thumbnails img').on('click', function() {
  const imageSrc = $(this).attr('src');
  $('#main-display').attr('src', imageSrc);
});




    /*=================================================
    PICK UP スライダー
    ===================================================*/
    // カルーセル用 jQueryプラグイン「slick」の設定
    // マニュアル：https://kenwheeler.github.io/slick/
  
    $(".room-info").slick({
      arrows: true,
      centerMode: true,
      dots:true,
      centerPadding: "100px",
      slidesToShow: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      responsive: [
        {
          breakpoint: 760,
          settings: {
            centerPadding: "50px",
            slidesToShow: 1,
          },
        },
      ],
    });
  });
  