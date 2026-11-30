const f="ngapak_itinerary_v1",p=document.getElementById("day-slots-container"),g=document.querySelectorAll(".duration-btn"),y=document.getElementById("quick-add-day");function v(){try{const t=localStorage.getItem(f);if(t){const e=JSON.parse(t);if(e&&typeof e.duration=="number"&&Array.isArray(e.items))return e}}catch{}return{duration:2,items:[]}}let a=v();function u(){localStorage.setItem(f,JSON.stringify(a))}function d(t,e="success"){window.dispatchEvent(new CustomEvent("ngapak:toast",{detail:{message:t,type:e}}))}function c(){if(g.forEach(t=>{parseInt(t.getAttribute("data-duration")||"2",10)===a.duration?(t.classList.add("bg-primary","text-surface"),t.classList.remove("text-river-stone","hover:text-primary")):(t.classList.remove("bg-primary","text-surface"),t.classList.add("text-river-stone","hover:text-primary"))}),y&&(Array.from(y.options).forEach(t=>{const e=parseInt(t.value,10);t.disabled=e>a.duration}),parseInt(y.value,10)>a.duration&&(y.value=String(a.duration))),!!p){p.innerHTML="";for(let t=1;t<=a.duration;t++){const e=a.items.filter(r=>r.day===t),i=e.reduce((r,s)=>r+(s.durasiJam||1),0),n=document.createElement("section");n.className="print-container rounded-2xl border border-sandstone bg-surface p-6";const o=`
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-sandstone pb-4">
          <div>
            <h2 class="font-display text-2xl font-bold text-primary">Hari ${t}</h2>
            <p class="text-xs text-river-stone">
              ${e.length} agenda • Estimasi durasi ${i} jam
            </p>
          </div>
        </div>
      `;let l="";e.length===0?l=`
          <div class="mt-4 rounded-xl border border-dashed border-sandstone bg-rice-paper p-6 text-center text-sm text-river-stone">
            Belum ada agenda di Hari ${t}. Tambahkan destinasi dari daftar di samping atau dari halaman Wisata & Kuliner.
          </div>
        `:l='<ul class="mt-4 space-y-3">'+e.map((r,s)=>{const x=r.tipe==="wisata"?"bg-primary/10 text-primary":"bg-secondary/10 text-secondary",b=[1,2,3].filter(m=>m<=a.duration).map(m=>`<option value="${m}" ${m===r.day?"selected":""}>Hari ${m}</option>`).join("");return`
                <li class="flex flex-col gap-3 rounded-xl border border-sandstone bg-rice-paper p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-charcoal text-xs font-bold text-surface">${s+1}</span>
                      <span class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${x}">${r.tipe}</span>
                      <span class="text-xs text-river-stone">~${r.durasiJam} jam</span>
                    </div>
                    <h3 class="mt-2 font-display text-lg font-bold text-charcoal">${r.nama}</h3>
                    <p class="text-xs text-river-stone">${r.lokasi}</p>
                  </div>

                  <div class="no-print flex flex-wrap items-center gap-2">
                    <select
                      class="move-day-select min-h-[38px] rounded-full border border-sandstone bg-surface px-3 py-1 text-xs font-semibold text-charcoal"
                      data-id="${r.id}"
                      data-tipe="${r.tipe}"
                      aria-label="Pindahkan ${r.nama} ke hari lain"
                    >
                      ${b}
                    </select>

                    <button
                      type="button"
                      class="remove-item-btn inline-flex min-h-[38px] items-center justify-center rounded-full border border-sandstone bg-surface px-3 py-1 text-xs font-semibold text-secondary hover:border-secondary hover:bg-secondary hover:text-surface cursor-pointer"
                      data-id="${r.id}"
                      data-tipe="${r.tipe}"
                    >
                      Hapus
                    </button>
                  </div>
                </li>
              `}).join("")+"</ul>",n.innerHTML=o+l,p.appendChild(n)}p.querySelectorAll(".move-day-select").forEach(t=>{t.addEventListener("change",e=>{const i=e.target,n=i.getAttribute("data-id"),o=i.getAttribute("data-tipe"),l=parseInt(i.value,10),r=a.items.find(s=>s.id===n&&s.tipe===o);r&&(r.day=l,u(),c())})}),p.querySelectorAll(".remove-item-btn").forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("data-id"),i=t.getAttribute("data-tipe");a.items=a.items.filter(n=>!(n.id===e&&n.tipe===i)),u(),c(),d("Agenda dihapus dari itinerary.","info")})})}}g.forEach(t=>{t.addEventListener("click",()=>{const e=parseInt(t.getAttribute("data-duration")||"2",10);a.duration=e,a.items.forEach(i=>{i.day>e&&(i.day=e)}),u(),c()})});document.querySelectorAll(".quick-add-item-btn").forEach(t=>{t.addEventListener("click",()=>{const e=t.getAttribute("data-id")||"",i=t.getAttribute("data-nama")||"",n=t.getAttribute("data-tipe")||"wisata",o=t.getAttribute("data-lokasi")||"Banyumas",l=parseFloat(t.getAttribute("data-durasi")||"1"),r=parseInt(y?.value||"1",10);if(a.items.some(s=>s.id===e&&s.tipe===n)){d(`${i} sudah ada di itinerary.`,"info");return}a.items.push({id:e,nama:i,tipe:n,lokasi:o,day:r,durasiJam:l}),u(),c(),d(`${i} ditambahkan ke Hari ${r}!`,"success")})});document.getElementById("load-preset-btn")?.addEventListener("click",()=>{a={duration:2,items:[{id:"lokawisata-baturraden",nama:"Lokawisata Baturraden & Pancuran Pitu",tipe:"wisata",lokasi:"Lereng Gunung Slamet",day:1,durasiJam:3},{id:"telaga-sunyi",nama:"Telaga Sunyi",tipe:"wisata",lokasi:"Baturraden",day:1,durasiJam:1.5},{id:"mendoan",nama:"Tempe Mendoan",tipe:"kuliner",lokasi:"Seluruh Banyumas & Purwokerto",day:1,durasiJam:1},{id:"museum-bri",nama:"Museum BRI Purwokerto",tipe:"wisata",lokasi:"Purwokerto",day:2,durasiJam:1.5},{id:"soto-sokaraja",nama:"Soto Sokaraja (Sroto)",tipe:"kuliner",lokasi:"Kecamatan Sokaraja, Banyumas",day:2,durasiJam:1},{id:"kota-lama-banyumas",nama:"Kawasan Kota Lama Banyumas",tipe:"wisata",lokasi:"Sungai Serayu & Kota Lama",day:2,durasiJam:2.5}]},u(),c(),d("Rute rekomendasi 2 Hari Slamet → Serayu dimuat!","success")});document.getElementById("copy-itinerary-btn")?.addEventListener("click",async()=>{if(a.items.length===0){d("Itinerary masih kosong.","info");return}let t=`RENCANA PERJALANAN BANYUMAS (${a.duration} HARI) – NGAPAK PISAN

`;for(let e=1;e<=a.duration;e++){const i=a.items.filter(n=>n.day===e);t+=`=== HARI ${e} ===
`,i.length===0?t+=`(Belum ada agenda)
`:i.forEach((n,o)=>{t+=`${o+1}. [${n.tipe.toUpperCase()}] ${n.nama} (${n.lokasi})
`}),t+=`
`}try{await navigator.clipboard.writeText(t),d("Ringkasan itinerary disalin ke clipboard!","success")}catch{d("Gagal menyalin teks otomatis.","info")}});document.getElementById("print-itinerary-btn")?.addEventListener("click",()=>{window.print()});document.getElementById("reset-itinerary-btn")?.addEventListener("click",()=>{a={duration:a.duration,items:[]},u(),c(),d("Itinerary dikosongkan.","info")});c();
