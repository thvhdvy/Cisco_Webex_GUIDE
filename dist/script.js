document.querySelectorAll('#methods [data-group]').forEach(button => {
  button.addEventListener('click', () => select(Number(button.dataset.group), 0))
})

const groups=[
['Màn hình chính','Chọn chức năng trên Room Navigator',[
['Vào họp Webex','Chạm Webex, nhập Meeting number trong thư mời rồi chọn Join.',1,73.4375,46.75,9.1,14.56,'Chuẩn bị mật khẩu số dành cho thiết bị video nếu được yêu cầu.'],
['Vào họp Microsoft Teams','Chạm Microsoft Teams. Nhập Meeting ID và Passcode trong thư mời rồi chọn Join.',1,89.0625,46.75,9.1,14.56,'Nút Teams xuất hiện khi phòng đã được cấu hình tích hợp.'],
['Chia sẻ màn hình','Chọn Share để trình chiếu từ laptop bằng cáp hoặc qua trình duyệt.',1,89.0625,21.75,9.1,14.56,'Chọn Có dây hoặc Không dây để xem từng bước.']]],
['Không dây','Chia sẻ màn hình',[
['Chạm nút Share','Trên Room Navigator, chạm Share ở góc trên bên phải để mở danh sách nguồn trình chiếu.',1,89.0625,21.75,9.1,14.56,'Nếu có người đang trình chiếu, hãy đợi họ dừng chia sẻ.'],
['Chọn Webex Share','Chọn Webex Share ở cột bên trái. Ghi lại mã chia sẻ 9 ký tự hiển thị bên phải.',2,18.6,38.7,35.8,13.5,'Dùng mã đang hiện tại phòng. Các mã trong ảnh chỉ là ví dụ.'],
['Mở trang chia sẻ','truy cập <strong class="url">share.webex.com</strong> bằng trình duyệt',3,48.3,3.7,82,6.4,'Không cần cài ứng dụng hoặc đăng nhập Webex.'],
['Nhập mã 9 ký tự','Nhập mã Guest Share lấy ở bước 2 vào ô giữa trang, sau đó chọn Next.',4,50.1,64.4,22.8,14.8,'Mã chia sẻ khác với mã tham gia cuộc họp.'],
['Nhập PIN 4 chữ số','Nhìn màn hình lớn trong phòng. Nhập PIN 4 số vào laptop rồi chọn Connect.',5,27.8,56.6,29.5,20.8,'Chọn Share Screen, chọn cửa sổ cần chiếu và xác nhận Share. Khi xong, chọn Stop Sharing.']]]]
groups.push(['Có dây','Chia sẻ màn hình',[
['Cắm cáp vào laptop','Cắm đầu HDMI của dây trình chiếu trên bàn vào cổng HDMI trên laptop.',6,53,56,51,38,'Nếu máy chỉ có USB-C, dùng bộ chuyển USB-C sang HDMI có hỗ trợ xuất hình.'],
['Chọn chế độ nhân đôi','Trên Windows, nhấn Windows + P và chọn Duplicate để màn hình phòng hiển thị giống laptop.',7,48.8,33.3,96.4,13.2,'Ảnh đang chọn Extend. Chọn Duplicate ở dòng ngay phía trên.'],
['Mở Share trên Room Navigator','Nếu hình chưa tự hiện trên màn hình phòng hoặc bạn đang họp trực tuyến, chạm Share.',1,89.0625,21.75,9.1,14.56,'Đóng tài liệu riêng tư trước khi chia sẻ.'],
['Chọn nguồn HDMI','Chọn nguồn HDMI có trạng thái Connected (ví dụ PC 2). Trong cuộc họp, chọn Share in call hoặc Share để đầu cầu khác thấy nội dung.',2,18.6,16.9,35.8,13.8,'Preview chỉ hiển thị tại phòng. Hỏi đầu cầu bên kia để xác nhận hình đã lên.'],
]])
const colors=['#66ebd4','#ffc369','#82c5ff','#c5a3ff','#ff9f96','#52e1ff']
let g=0,s=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timeout,anim,restore
const group=()=>groups[g][2]
function now(){const d=new Date(),tz={timeZone:'Asia/Ho_Chi_Minh'};clock.textContent=d.toLocaleTimeString('vi-VN',{...tz,hour:'2-digit',minute:'2-digit'});date.textContent=d.toLocaleDateString('vi-VN',{...tz,weekday:'long',day:'numeric',month:'long'})}
function fit(){if(photo.naturalWidth)imageBox.style.width='min(100%, '+53*photo.naturalWidth/photo.naturalHeight+'vh)'}
function layout(){const nodes=[...wheel.children],h=nodes[s].offsetHeight
nodes.forEach((el,i)=>{const diff=i-s;el.style.setProperty('--y',Math.sign(diff)*(h/2+el.offsetHeight/2+12+(Math.abs(diff)-1)*(el.offsetHeight+7))+'px')})}
function timer(){clearTimeout(timeout);anim?.cancel();bar.hidden=paused;if(!paused){let ms=g?7500:5800;anim=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,fill:'forwards'});timeout=setTimeout(()=>go(1),ms)}}
let lastStep='',lastImage=0
function reveal(r){
const key=g+'-'+s
if(key===lastStep)return
const sameImage=lastImage===r[2]
lastStep=key;lastImage=r[2]
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
function enter(el,from,delay=0,duration=480){
el.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.25,1)'})
}
const current=wheel.children[s]
enter(current.querySelector('p'),'translateY(5px)',130,620)
enter(current.querySelector('i'),'scale(.92)',50,540)
current.animate([{boxShadow:'inset 4px 0 var(--c),0 0 0 transparent'},{boxShadow:'inset 4px 0 var(--c),0 0 16px color-mix(in srgb,var(--c) 20%,transparent)'},{boxShadow:'inset 4px 0 var(--c),0 0 0 transparent'}],{duration:1900,easing:'ease-in-out'})
if(!spot.hidden){
const light=r[2]===7?'#0084dd':'var(--a)'
const shadow=n=>'0 0 0 100vmax #03062455,0 0 '+n+'px '+light
spot.animate([{boxShadow:shadow(5)},{boxShadow:shadow(12)},{boxShadow:shadow(5)}],{duration:2600,iterations:2,delay:220,easing:'ease-in-out'})
}
enter(count,'translateY(-6px)')
enter(hint,'translateY(8px)',180)
if(!sameImage)enter(imageBox,'translateX(7px) scale(.995)',0,660)
spot.getAnimations().forEach(a=>a.cancel())
spot.replaceChildren()
if(!spot.hidden){const ring=document.createElement('span');ring.className='ripple';spot.append(ring)}
if(!spot.hidden)spot.animate([{opacity:0,transform:'translate(-50%,-50%) scale(1.04)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)'}],{duration:620,delay:sameImage?0:140,easing:'ease-out',fill:'backwards'})
}
function draw(rebuild){
const rows=group(),r=rows[s];document.body.style.setProperty('--a',colors[s])
chapter.textContent=g?'02 / 02　·　'+groups[g][0].toUpperCase():'01 / 02　·　MÀN HÌNH CHÍNH';count.textContent=(s+1)+' / '+rows.length;headline.textContent=groups[g][1]
if(rebuild){wheel.replaceChildren();rows.forEach((v,i)=>{let el=document.createElement('button');el.className='item';el.style.setProperty('--c',colors[i]);el.innerHTML='<i>'+(i+1)+'</i><div><b>'+v[0]+'</b><p>'+v[1]+'</p></div>';el.onclick=()=>select(g,i);wheel.append(el)})}
Array.from(wheel.children).forEach((el,i)=>{el.classList.toggle('active',i===s);el.setAttribute('aria-current',i===s?'step':'false');el.tabIndex=Math.abs(i-s)<=1?0:-1})
methods.hidden=!g&&s!==2;[...methods.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(g===2-i)));layout()
imageBox.classList.toggle('round',r[2]===1);photo.alt=r[0];spot.hidden=r[2]===6;imageBox.parentElement.parentElement.classList.toggle('portrait',r[2]===7);photo.src='images/'+(r[2]===7?'duplicate.png':r[2]===1?'navigator.png':'s'+r[2]+(r[2]>5?'.svg':'.png'));fit();['x','y','w','h'].forEach((k,i)=>spot.style.setProperty('--'+k,r[i+3]+'%'))
device.textContent=r[2]>5?['Minh họa · Cổng HDMI','Minh họa · Windows + P','Minh họa · Room Navigator','Minh họa · Room Navigator'][r[2]-6]:r[2]<3?'Room Navigator · Techmaster HCM':r[2]===5?'Laptop và màn hình phòng':'Trình duyệt trên laptop'
hint.textContent=r[7];if(g===1&&s===2)hint.innerHTML='<a href="https://share.webex.com/" target="_blank" rel="noopener" style="color:#81f8e4;text-decoration:underline">Mở share.webex.com ↗</a>'
reveal(r);timer()}
function select(a,b){let change=g!==a;g=a;s=b;draw(change)}
function go(d,manual=false){let old=g;s+=d;if(s>=group().length){g=(g+1)%groups.length;s=0}else if(s<0){g=(g+groups.length-1)%groups.length;s=group().length-1}draw(old!==g)}
function toggle(){paused=!paused;timer()}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();go(1,true)}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();go(-1,true)}if(e.code==='Space'&&e.target===document.body){e.preventDefault();toggle()}})
photo.onload=fit;window.onresize=()=>{layout();fit()};now();setInterval(now,1000);draw(true)
