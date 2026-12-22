/* المتجر: حد أدنى للطلب */
(function(){
const MIN=300,S0=send;
send=function(){
 if(cnt()&&tot()<MIN){msg='أقل قيمة للطلب '+MIN+' ج، زوّد في السلة';cartView();return}
 return S0.apply(this,arguments);
};
})();
