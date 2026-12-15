"use client";
import {useState} from "react";
import { Cards } from "./UI";
export function ProjectList({items}) {
  const [filter,setFilter]=useState("");
  const choices=[...new Set(items.map(p=>p.category).filter(Boolean))];
  const visible=filter?items.filter(p=>p.category===filter):items;
  return <><div className="filters">{["",...choices].map(name=><button key={name} aria-pressed={filter===name} className={filter===name?"on":""} onClick={()=>setFilter(name)}>{name || "الكل"}</button>)}</div>
    {visible.length?<Cards items={visible} kind="project"/>:<p>ستظهر هنا المشاريع عند نشرها.</p>}</>;
}
export function PreviewForm({join}) {
  const [done,setDone]=useState(false);
  return <form onSubmit={e=>{e.preventDefault();setDone(true);}} onChange={()=>setDone(false)}>
    <h3>{join?"سجّل اهتمامك بالمشاركة":"اكتب لنا"}</h3>
    <label>الاسم الكامل<input required autoComplete="name"/></label>
    <label>البريد الإلكتروني<input type="email" required autoComplete="email"/></label>
    <label>{join?"مجال الاهتمام والخبرات":"الرسالة"}<textarea required/></label>
    <label><input type="checkbox" required className="consent"/>أوافق على <a href="/privacy/">سياسة الخصوصية المقترحة</a>.</label>
    <button type="submit" className="btn gold">معاينة الإرسال</button>
    <p className="form-status" role="status">{done?"تم التحقق من الحقول. هذا نموذج تجريبي؛ لم تُرسل البيانات ولم تُحفظ.":"نموذج تجريبي. لا يتم إرسال البيانات أو حفظها."}</p>
  </form>;
}
