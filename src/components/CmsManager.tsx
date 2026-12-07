import { useState, type FormEvent } from 'react';
import { Download, FileText, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import type { CmsContentType, PublicationItem } from '../types/content';
import { capacityPrograms } from '../data/capacityPrograms';
import { getVideoEmbedUrl } from '../utils/videoUtils';

type Values = Record<string, string | boolean>;
type Field = { name: string; label: string; type?: string; required?: boolean; accept?: string; options?: string[]; multiple?: boolean };
type FileMap = Record<string, File[]>;
const slugify = (v: string) => v.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const today = () => new Date().toISOString().slice(0, 10);
const formatEventDate = (start: string, end?: string) => {
  const format = (value: string) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)));
  };
  return end && end !== start ? `${format(start)} – ${format(end)}` : format(start);
};
const IMAGE_MAX_WIDTH = 1800;
const IMAGE_MAX_HEIGHT = 1400;
const IMAGE_QUALITY = 0.82;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

const config: Record<CmsContentType, { title: string; help: string; fields: Field[] }> = {
  news: { title: 'News & Featured Stories', help: 'The image and source document are stored with this story, so they stay correctly paired everywhere.', fields: [
    {name:'title',label:'Headline',required:true},{name:'category',label:'Category',required:true},{name:'author',label:'Author'},{name:'publishedAt',label:'Publication date',type:'date',required:true},
    {name:'summary',label:'Summary',type:'textarea',required:true},{name:'content',label:'Article body (blank line between paragraphs)',type:'textarea',required:true},{name:'imageAlt',label:'Image description',required:true},
    {name:'image',label:'Featured image',type:'file',accept:'image/*',required:true},{name:'sourceFileUrl',label:'Source document',type:'file',accept:'.pdf,.doc,.docx'},{name:'eventSlug',label:'Related event ID (adds a "View Event" button)'}]},
  event: { title: 'Events', help: 'End dates automatically determine upcoming or past placement. Flyer and links belong to this event record.', fields: [
    {name:'title',label:'Event title',required:true},{name:'startDate',label:'Start date',type:'date',required:true},{name:'endDate',label:'End date (optional)',type:'date'},{name:'time',label:'Start time',type:'time'},
    {name:'location',label:'Venue / location',required:true},{name:'format',label:'Event format',type:'select',options:['In person','Virtual','Hybrid','In person + online viewing'],required:true},{name:'host',label:'Host'},{name:'facilitator',label:'Facilitator'},
    {name:'description',label:'Event summary',type:'textarea',required:true},{name:'partners',label:'Partners, comma separated',type:'textarea'},{name:'fee',label:'Fee'},
    {name:'contactEmail',label:'Contact email',type:'email'},{name:'contactPhones',label:'Phone numbers, comma separated'},{name:'actionUrl',label:'Registration URL',type:'url'},{name:'actionLabel',label:'Registration button label'},
    {name:'onlineViewingUrl',label:'Online viewing URL (view-only)',type:'url'},{name:'onlineMeetingId',label:'Online meeting ID'},{name:'onlinePasscode',label:'Online meeting passcode'},
    {name:'flyerUrl',label:'Event flyer',type:'file',accept:'image/*'},{name:'flyerAlt',label:'Flyer description (alt text)'},{name:'sourceFileUrl',label:'Programme/source file',type:'file',accept:'.pdf,.doc,.docx'},
    {name:'category',label:'Category (e.g. Conference)'},{name:'theme',label:'Theme'},
    {name:'submissionDeadline',label:'Submission deadline (closes end of day, WAT)',type:'date'},{name:'submissionLabel',label:'Deadline applies to (e.g. Abstract submission)'},
    {name:'details',label:'Full description — "## Heading", "- bullet", "1. numbered" lines; plain text only',type:'textarea'},
    {name:'contactPersons',label:'Contact persons, comma separated'},{name:'contactEmails',label:'Enquiry/submission emails, comma separated'},
    {name:'videoUrl',label:'Promotional video (MP4, max 50 MB)',type:'file',accept:'video/mp4,video/webm'},{name:'videoTitle',label:'Video title'},{name:'videoPosterUrl',label:'Video poster image',type:'file',accept:'image/*'},
    {name:'relatedEventId',label:'Related event ID'},{name:'seoTitle',label:'SEO title'},{name:'seoDescription',label:'SEO description',type:'textarea'},{name:'tags',label:'Tags, comma separated'}]},
  gallery: { title: 'Gallery Events', help: 'Create one gallery event with its location, event date, and all photos from that event kept together.', fields: [
    {name:'title',label:'Event name',required:true},{name:'location',label:'Location',required:true},{name:'eventDate',label:'Event date',type:'date',required:true},
    {name:'imageUrl',label:'Images from the event',type:'file',accept:'image/*',multiple:true,required:true}]},
  seminar: { title: 'Seminar Series', help: 'Seminars are grouped into the current year, two prior years, and the archive from their date.', fields: [
    {name:'title',label:'Seminar title',required:true},{name:'presenter',label:'Presenter',required:true},{name:'seminarDate',label:'Seminar date',type:'date',required:true},{name:'category',label:'Category'},{name:'presentationSize',label:'Presentation size (e.g. 2.4 MB)'},{name:'summary',label:'Summary',type:'textarea'},
    {name:'registrationUrl',label:'Registration URL',type:'url'},{name:'meetingUrl',label:'Meeting URL',type:'url'},{name:'presentationUrl',label:'Presentation/paper',type:'file',accept:'.pdf,.ppt,.pptx,.doc,.docx'},
    {name:'videoUrl',label:'Recording URL',type:'url'},{name:'imageUrl',label:'Webinar image',type:'file',accept:'image/*'}]},
  publication: { title: 'Publications', help: 'Manage policy briefs, technical reports, newsletters, and other knowledge products.', fields: [
    {name:'title',label:'Publication title',required:true},{name:'type',label:'Type',type:'select',options:['policy-brief','technical-report','newsletter','other'],required:true},{name:'year',label:'Year',type:'number',required:true},
    {name:'author',label:'Author(s)'},{name:'fileSize',label:'File size (e.g. 2.4 MB)'},{name:'summary',label:'Summary',type:'textarea',required:true},{name:'fileUrl',label:'Publication file',type:'file',accept:'.pdf,.doc,.docx',required:true},{name:'coverImageUrl',label:'Cover image',type:'file',accept:'image/*'}]},
  video: { title: 'Videos & Webinars', help: 'Use a YouTube or Vimeo link and choose where the recording should appear. Programme webinars are matched to the selected capacity-building page.', fields: [
    {name:'title',label:'Video title',required:true},{name:'videoUrl',label:'YouTube or Vimeo URL',type:'url',required:true},{name:'description',label:'Short description',type:'textarea'},
    {name:'videoType',label:'Display destination',type:'select',options:['impact','programme-webinar','both'],required:true},{name:'programSlug',label:'Capacity-building programme',type:'select',options:['', ...capacityPrograms.map((program) => program.slug)]},
    {name:'webinarDate',label:'Webinar date',type:'date'},{name:'presenter',label:'Presenter / facilitator'},{name:'displayOrder',label:'Display order',type:'number'},{name:'thumbnailUrl',label:'Optional thumbnail',type:'file',accept:'image/*'}]},
  announcement: { title: 'Homepage Announcements', help: 'Announcements appear only while published and within their scheduled start and end times. Times use the administrator’s local timezone.', fields: [
    {name:'title',label:'Headline',required:true},{name:'category',label:'Category',type:'select',options:['scholarship','admission','event','general'],required:true},{name:'message',label:'Supporting message',type:'textarea',required:true},
    {name:'actionLabel',label:'Button label'},{name:'actionUrl',label:'Button destination'},{name:'secondaryActionLabel',label:'Second button label (optional)'},{name:'secondaryActionUrl',label:'Second button destination'},{name:'startsAt',label:'Starts at',type:'datetime-local',required:true},{name:'endsAt',label:'Ends at',type:'datetime-local',required:true},{name:'priority',label:'Priority',type:'number'}]},
};

async function optimizeImage(file: File) {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') return file;

  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, IMAGE_MAX_WIDTH / bitmap.width, IMAGE_MAX_HEIGHT / bitmap.height);
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) return file;

    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', IMAGE_QUALITY));
    if (!blob || blob.size >= file.size) return file;

    const optimizedName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], optimizedName, { type: 'image/jpeg', lastModified: Date.now() });
  } catch {
    return file;
  }
}

async function upload(file: File, type: CmsContentType, id: string) {
  const uploadFile = await optimizeImage(file);
  if (!supabase) return await new Promise<string>((resolve, reject) => { const r = new FileReader(); r.onload=()=>resolve(String(r.result)); r.onerror=reject; r.readAsDataURL(uploadFile); });
  const name = uploadFile.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
  const unique = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `${type}/${new Date().getFullYear()}/${id}/${unique}-${name}`;
  const { error } = await supabase.storage.from('content-media').upload(path, uploadFile, { contentType: uploadFile.type });
  if (error) throw error;
  return supabase.storage.from('content-media').getPublicUrl(path).data.publicUrl;
}

export function CmsManager({ type }: { type: CmsContentType }) {
  const data = useData(); const c = config[type];
  const collections: any = {news:data.news,event:data.events,gallery:data.gallery,seminar:data.seminars,publication:data.publications,video:data.videos,announcement:data.announcements};
  const removers: any = {news:data.removeNews,event:data.removeEvent,gallery:data.removeGalleryImage,seminar:data.removeSeminar,publication:data.removePublication,video:data.removeVideo,announcement:data.removeAnnouncement};
  const initial = () => ({status:'published',featured:false,publishedAt:today(),format:'Hybrid',actionLabel:type==='announcement'?'Learn more':'Register / Join Event',type:'policy-brief',videoType:'impact',category:'general',displayOrder:'0',priority:'0',year:String(new Date().getFullYear())});
  const [values,setValues]=useState<Values>(initial); const [files,setFiles]=useState<FileMap>({}); const [editing,setEditing]=useState<string|null>(null); const [saving,setSaving]=useState(false); const [message,setMessage]=useState('');
  const reset=()=>{setValues(initial());setFiles({});setEditing(null)};
  const edit=(item:any)=>{const v:Values={};Object.entries(item).forEach(([k,x])=>{if((k==='startsAt'||k==='endsAt')&&x){const date=new Date(String(x));const local=new Date(date.getTime()-date.getTimezoneOffset()*60_000).toISOString().slice(0,16);v[k]=local}else v[k]=Array.isArray(x)?x.join(', '):typeof x==='boolean'?x:String(x??'')});setValues(v);setEditing(item.id);window.scrollTo({top:0,behavior:'smooth'})};

  async function submit(e:FormEvent){e.preventDefault();setSaving(true);setMessage('');try{
    const text=(name:string)=>String(values[name]||'').trim()||undefined;
    const list=(name:string)=>{const items=String(values[name]||'').split(',').map(x=>x.trim()).filter(Boolean);return items.length?items:undefined};
    for(const [k,selected] of Object.entries(files) as [string, File[]][])for(const f of selected){if(k==='videoUrl'&&!/^video\/(mp4|webm)$/.test(f.type))throw new Error('The promotional video must be an MP4 or WebM file.');if(k==='videoUrl'&&f.size>MAX_VIDEO_BYTES)throw new Error('The promotional video must be 50 MB or smaller. Use YouTube for larger videos.');}
    const id=editing??`${type}-${slugify(String(values.title))}-${Date.now()}`;const media:Record<string,string[]>={};for(const [k,selected] of Object.entries(files) as [string, File[]][]){media[k]=[];for(const f of selected)media[k].push(await upload(f,type,id));}
    const firstMedia=(name:string)=>media[name]?.[0]||String(values[name]||'');
    const common={id,title:String(values.title),status:String(values.status) as 'draft'|'published',featured:Boolean(values.featured),publishedAt:String(values.publishedAt||values.seminarDate||values.startDate||values.eventDate||today())};
    if(type==='news')await data.saveNews({...common,slug:slugify(String(values.title)),category:String(values.category),author:String(values.author||'')||undefined,summary:String(values.summary),content:String(values.content).split(/\n\s*\n/).filter(Boolean),image:firstMedia('image'),imageAlt:String(values.imageAlt),sourceFileUrl:firstMedia('sourceFileUrl')||undefined,eventSlug:text('eventSlug')});
    if(type==='event'){const contactEmails=list('contactEmails')??[];const badEmail=contactEmails.find(x=>!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x));if(badEmail)throw new Error(`"${badEmail}" is not a valid email address.`);const startDate=String(values.startDate);const endDate=String(values.endDate||'');const actionUrl=String(values.actionUrl||'');const onlineViewingUrl=String(values.onlineViewingUrl||'');if(endDate&&endDate<startDate)throw new Error('The end date must be on or after the start date.');if(actionUrl&&!/^https?:\/\//i.test(actionUrl))throw new Error('Use a full http(s) registration URL.');if(onlineViewingUrl&&!/^https?:\/\//i.test(onlineViewingUrl))throw new Error('Use a full http(s) online viewing URL.');const date=formatEventDate(startDate,endDate||undefined);await data.saveEvent({...common,slug:slugify(String(values.title)),startDate,endDate:endDate||undefined,displayDate:date,date,time:String(values.time||'')||undefined,description:String(values.description),location:String(values.location),host:String(values.host||'')||undefined,facilitator:String(values.facilitator||'')||undefined,partners:String(values.partners||'').split(',').map(x=>x.trim()).filter(Boolean),format:String(values.format||'Hybrid'),flyerUrl:firstMedia('flyerUrl')||undefined,fee:String(values.fee||'')||undefined,contactEmail:String(values.contactEmail||'')||undefined,contactPhones:String(values.contactPhones||'').split(',').map(x=>x.trim()).filter(Boolean),actionUrl:actionUrl||undefined,actionLabel:String(values.actionLabel||'')||undefined,onlineViewingUrl:onlineViewingUrl||undefined,onlineMeetingId:String(values.onlineMeetingId||'')||undefined,onlinePasscode:String(values.onlinePasscode||'')||undefined,sourceFileUrl:firstMedia('sourceFileUrl')||undefined,flyerAlt:text('flyerAlt'),category:text('category'),theme:text('theme'),submissionDeadline:text('submissionDeadline'),submissionLabel:text('submissionLabel'),details:text('details'),contactPersons:list('contactPersons'),contactEmails:contactEmails.length?contactEmails:undefined,videoUrl:firstMedia('videoUrl')||undefined,videoTitle:text('videoTitle'),videoPosterUrl:firstMedia('videoPosterUrl')||undefined,relatedEventId:text('relatedEventId'),seoTitle:text('seoTitle'),seoDescription:text('seoDescription'),tags:list('tags')})}
    if(type==='gallery'){const currentItem=collections.gallery.find((item:any)=>item.id===editing);const previousImages=Array.isArray(currentItem?.images)?currentItem.images:[];const imageUrls=media.imageUrl?.length?media.imageUrl:(previousImages.length?previousImages.map((image:any)=>String(image.src)).filter(Boolean):String(values.imageUrl||'')?[String(values.imageUrl)]:[]);if(!imageUrls.length)throw new Error('Choose at least one photo.');const album=String(values.title);const location=String(values.location);const imageAltBase=[album,location].filter(Boolean).join(' - ');const images=imageUrls.map((src,index)=>({src,alt:previousImages[index]?.alt||`${imageAltBase || album} photo ${index+1}`}));await data.saveGalleryItem({...common,imageUrl:images[0].src,url:images[0].src,imageAlt:images[0].alt,album,images,eventDate:String(values.eventDate||'')||undefined,location:location||undefined})}
    if(type==='seminar')await data.saveSeminar({...common,presenter:String(values.presenter),seminarDate:String(values.seminarDate),year:new Date(String(values.seminarDate)).getFullYear(),category:String(values.category||'')||undefined,presentationSize:String(values.presentationSize||'')||undefined,summary:String(values.summary||'')||undefined,registrationUrl:String(values.registrationUrl||'')||undefined,meetingUrl:String(values.meetingUrl||'')||undefined,presentationUrl:firstMedia('presentationUrl')||undefined,videoUrl:String(values.videoUrl||'')||undefined,imageUrl:firstMedia('imageUrl')||undefined});
    if(type==='publication')await data.savePublication({...common,type:String(values.type) as PublicationItem['type'],year:Number(values.year),author:String(values.author||'')||undefined,fileSize:String(values.fileSize||'')||undefined,summary:String(values.summary),fileUrl:firstMedia('fileUrl')||undefined,coverImageUrl:firstMedia('coverImageUrl')||undefined});
    if(type==='video'){const videoType=String(values.videoType) as 'impact'|'programme-webinar'|'both';const programSlug=String(values.programSlug||'')||undefined;const videoUrl=String(values.videoUrl);if(!getVideoEmbedUrl(videoUrl))throw new Error('Use a valid YouTube or Vimeo video URL.');if(videoType!=='impact'&&!programSlug)throw new Error('Choose the capacity-building programme for this webinar.');await data.saveVideo({...common,description:String(values.description||'')||undefined,videoUrl,thumbnailUrl:firstMedia('thumbnailUrl')||undefined,videoType,programSlug,webinarDate:String(values.webinarDate||'')||undefined,presenter:String(values.presenter||'')||undefined,displayOrder:Number(values.displayOrder||0)})}
    if(type==='announcement'){const startsAt=new Date(String(values.startsAt));const endsAt=new Date(String(values.endsAt));const actionUrl=String(values.actionUrl||'');if(Number.isNaN(startsAt.getTime())||Number.isNaN(endsAt.getTime()))throw new Error('Enter valid announcement start and end times.');if(endsAt<=startsAt)throw new Error('The announcement end time must be after its start time.');if(actionUrl&&!actionUrl.startsWith('/')&&!/^https?:\/\//i.test(actionUrl))throw new Error('Use a site path beginning with / or a full http(s) link for the button destination.');const secondaryActionUrl=text('secondaryActionUrl');if(secondaryActionUrl&&!secondaryActionUrl.startsWith('/')&&!/^https?:\/\//i.test(secondaryActionUrl))throw new Error('Use a site path beginning with / or a full http(s) link for the second button destination.');await data.saveAnnouncement({...common,category:String(values.category) as 'scholarship'|'admission'|'event'|'general',message:String(values.message),actionLabel:String(values.actionLabel||'')||undefined,actionUrl:actionUrl||undefined,secondaryActionLabel:text('secondaryActionLabel'),secondaryActionUrl,startsAt:startsAt.toISOString(),endsAt:endsAt.toISOString(),priority:Number(values.priority||0)})}
    setMessage(type==='gallery'?`Saved gallery event with ${media.imageUrl?.length||1} photo${(media.imageUrl?.length||1)===1?'':'s'}.`:'Saved. The public site now uses this record and its attached media.');reset();
  }catch(err){setMessage(err instanceof Error?err.message:'Unable to save.')}finally{setSaving(false)}}

  return <div className="space-y-8"><section className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8"><h2 className="text-2xl font-serif">{editing?'Edit':'Add'} {c.title}</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{c.help}</p>
    <form onSubmit={submit} className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">{c.fields.map(f=><Input key={f.name} f={f} value={values[f.name]} selectedFiles={files[f.name]??[]} onValue={x=>setValues(v=>({...v,[f.name]:x}))} onFiles={x=>setFiles(v=>({...v,[f.name]:x}))}/>) }
      <label className="flex items-center gap-3 rounded-lg border p-4 text-sm"><input type="checkbox" checked={Boolean(values.featured)} onChange={e=>setValues(v=>({...v,featured:e.target.checked}))}/> Feature on homepage/key pages</label>
      <label className="text-xs font-bold uppercase tracking-wider">Status<select value={String(values.status)} onChange={e=>setValues(v=>({...v,status:e.target.value}))} className="mt-2 w-full rounded-lg border px-4 py-3 text-sm font-normal normal-case"><option value="published">Published</option><option value="draft">Draft</option></select></label>
      <div className="md:col-span-2 flex flex-wrap items-center gap-3"><button disabled={saving} className="inline-flex items-center rounded-lg bg-emerald-700 px-6 py-3 text-xs font-bold uppercase text-white"><Plus className="mr-2 h-4 w-4"/>{saving?'Saving…':editing?'Update entry':'Publish entry'}</button>{editing&&<button type="button" onClick={reset} className="rounded-lg border px-6 py-3 text-xs font-bold uppercase">Cancel</button>}<span className="text-sm text-slate-600">{message}</span></div></form></section>
    <section><h2 className="mb-4 text-xl font-serif">Managed entries ({collections[type].length})</h2><div className="grid gap-4 lg:grid-cols-2">{collections[type].map((item:any)=><article key={item.id} className="flex gap-4 rounded-xl border bg-white p-5">{item.image||item.imageUrl||item.flyerUrl||item.coverImageUrl?<img src={item.image||item.imageUrl||item.flyerUrl||item.coverImageUrl} alt="" className="cms-thumb h-24 w-24 rounded-lg"/>:<div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><FileText/></div>}<div className="min-w-0 flex-1"><div className="text-[10px] font-bold uppercase text-emerald-700">{item.status}{item.featured?' • Featured':''}</div><h3 className="mt-2 line-clamp-2 font-serif">{item.title}</h3>{type==='publication'&&<div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500"><span className="font-bold uppercase tracking-wider">{item.type}</span><span>{item.year}</span>{item.fileUrl&&<a href={item.fileUrl} download className="inline-flex items-center text-emerald-700 hover:text-emerald-800"><Download className="mr-1 h-3 w-3"/>File</a>}</div>}<div className="mt-4 flex gap-2"><button onClick={()=>edit(item)} className="inline-flex items-center rounded border px-3 py-2 text-xs"><Pencil className="mr-1 h-3 w-3"/>Edit</button><button onClick={()=>confirm('Delete this entry?')&&removers[type](item.id)} className="inline-flex items-center rounded border border-red-200 px-3 py-2 text-xs text-red-700"><Trash2 className="mr-1 h-3 w-3"/>Delete</button></div></div></article>)}</div></section></div>;
}

function Input({f,value,selectedFiles,onValue,onFiles}:{key?:string;f:Field;value:string|boolean|undefined;selectedFiles:File[];onValue(x:string):void;onFiles(x:File[]):void}){const cls='mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-normal normal-case';return <label className={`text-xs font-bold uppercase tracking-wider ${f.type==='textarea'?'md:col-span-2':''}`}>{f.label}{f.type==='textarea'?<textarea required={f.required} value={String(value||'')} onChange={e=>onValue(e.target.value)} className={`${cls} min-h-28`}/>:f.type==='select'?<select required={f.required} value={String(value||'')} onChange={e=>onValue(e.target.value)} className={cls}>{f.options?.map(x=><option key={x}>{x}</option>)}</select>:f.type==='file'?<span className="mt-2 block rounded-lg border border-dashed bg-slate-50 p-4"><span className="mb-2 flex text-xs font-normal normal-case"><Upload className="mr-2 h-4 w-4"/>{f.multiple?'Choose one or more photos for this album':'Choose exact file for this entry'}</span><input required={f.required&&!value&&selectedFiles.length===0} type="file" accept={f.accept} multiple={f.multiple} onChange={e=>onFiles(Array.from(e.target.files??[]))} className="text-xs font-normal normal-case"/>{selectedFiles.length>0&&<span className="mt-2 block text-xs font-normal normal-case text-slate-600">{selectedFiles.length} file{selectedFiles.length===1?'':'s'} selected</span>}</span>:<input required={f.required} type={f.type||'text'} value={String(value||'')} onChange={e=>onValue(e.target.value)} className={cls}/>}</label>}
