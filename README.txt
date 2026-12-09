=====================================================
ANEEGO WEBSITE - QUICK GUIDE (HINGLISH)
=====================================================

FOLDER ME KYA-KYA FILES HAIN:
1. index.html   -> Poori website ka design aur WhatsApp order system (isko roz chhedne ki zaroorat nahi).
2. products.js  -> SIRF ISI FILE ME naye products, price, MOQ aur photo ka naam add/change karna hai.
3. images/      -> Is folder me logo.png aur saare bags ki photos rakhi hain.

-----------------------------------------------------
NAYA PRODUCT KAISE ADD KAREIN (2 MINUTE KA KAAM):
-----------------------------------------------------
1. Apne naye bag ki photo (e.g. my-new-bag.jpg) ko "images/" folder me paste karo.
2. "products.js" ko Notepad ya VS Code me kholo.
3. Kisi bhi ek product block ({ id: "...", name: "...", ... }) ko copy karke neeche paste karo.
4. Usme name, category, price, mrp, moq aur image: "images/my-new-bag.jpg" badal kar Save kar do.

-----------------------------------------------------
VERCEL PAR FREE ME KAISE UPLOAD KAREIN (2 MINUTE):
-----------------------------------------------------
Option A (Sabse Aasaan - GitHub ke bina):
1. Is zip ko unzip karke "aneego-website" folder bahar nikaal lo.
2. GitHub.com par free account banao -> New Repository (e.g. "aneego-store") -> "uploading an existing file" par click karke index.html, products.js aur images folder upload kar do.
3. Vercel.com par GitHub se login karo -> "Add New Project" -> apni "aneego-store" repo select karo -> "Deploy" dabao.
4. 30 second me tumhari live website (aneego-store.vercel.app) chal jaayegi!

-----------------------------------------------------
ORDERS KAHAN AAYENGE:
-----------------------------------------------------
Jab koi customer website par bag Cart me daalkar "Order on WhatsApp" ya "Get Bulk Quote" click karega, toh poora formatted order (Product Name, Qty, Total, Customer Name, School/Coaching Name, City) seedha tumhare WhatsApp (+91 75053 84167) par aayega!
