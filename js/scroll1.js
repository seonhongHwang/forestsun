// $(document).ready(function(){

// let ani = $(".ani");

// $.fn.scrollMoving = function(){
//       let elementTop = $(this).offset().top;  //선택한 요소의 Y축 좌표값
//       let elementBottom = elementTop + $(this).outerHeight();//Y축 좌표값+현재요소의 높이값

//       let viewportTop = $(window).scrollTop();//화면의 스크롤값
//       let viewportBottom = viewportTop + $(window).height();//스크롤값+화면의 높이

//       //들어오는 시점과 나가는 시점을 알아내서 내보냄
//       return (viewportTop < elementBottom) && (elementTop < viewportBottom);
//     };

//     $(window).on('load scroll',function(){
//       //.ani가 할일
//       //선택한 요소에 위에서 만든 scrollMoving()이라는 사용자 정의 메서드를 사용할수 있음
//       ani.each(function(){
//         if($(this).scrollMoving()){
//           $(this).addClass("moving");
//         }else{
//           $(this).removeClass("moving");
//         };
//       });
//     });

// });
