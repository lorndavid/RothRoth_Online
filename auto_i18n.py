import os
import json
import re

admin_dir = r"g:\Work For Clients\E-commer - Copy\frontend-admin\src"
user_dir = r"g:\Work For Clients\E-commer - Copy\frontend-user\src"

def update_json(filepath, data):
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def load_json(filepath):
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def process_directory(base_dir, translations_map, prefix=""):
    en_file = os.path.join(base_dir, 'locales', 'en.json')
    km_file = os.path.join(base_dir, 'locales', 'km.json')
    
    en_data = load_json(en_file)
    km_data = load_json(km_file)
    
    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if file.endswith('.vue'):
                filepath = os.path.join(root, file)
                with open(filepath, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                original_content = content
                
                # Check for script setup to inject useI18n if needed
                needs_i18n = False
                
                for eng_str, km_str in translations_map.items():
                    key = eng_str.lower().replace(' ', '_').replace('.', '').replace(',', '')
                    full_key = f"{prefix}.{key}" if prefix else key
                    
                    if prefix not in en_data:
                        en_data[prefix] = {}
                        km_data[prefix] = {}
                    
                    en_data[prefix][key] = eng_str
                    km_data[prefix][key] = km_str
                    
                    # Pattern 1: >Text<
                    pattern1 = r'>\s*' + re.escape(eng_str) + r'\s*<'
                    if re.search(pattern1, content):
                        content = re.sub(pattern1, f">{{{{ $t('{full_key}') }}}}<", content)
                        needs_i18n = True
                        
                    # Pattern 2: "Text" in attributes (basic support, e.g. placeholder="Search")
                    # Needs caution
                
                if content != original_content:
                    with open(filepath, 'w', encoding='utf-8') as f:
                        f.write(content)

    update_json(en_file, en_data)
    update_json(km_file, km_data)


admin_translations = {
    "Dashboard": "ផ្ទាំងគ្រប់គ្រង",
    "Revenue tracking": "ការតាមដានចំណូល",
    "Recent activity": "សកម្មភាពថ្មីៗ",
    "Revenue": "ចំណូល",
    "Orders": "ការបញ្ជាទិញ",
    "Products": "ផលិតផល",
    "Low stock": "ស្តុកជិតអស់",
    "Live from orders": "ផ្ទាល់ពីការបញ្ជាទិញ",
    "Live order volume": "ចំនួនការបញ្ជាទិញផ្ទាល់",
    "MongoDB inventory": "បញ្ជីសារពើភណ្ឌ",
    "Needs reorder review": "ត្រូវការពិនិត្យដើម្បីបញ្ជាទិញឡើងវិញ",
    "Order": "ការបញ្ជាទិញ",
    "Customer": "អតិថិជន",
    "Total": "សរុប",
    "Payment": "ការទូទាត់",
    "Delivery": "ការដឹកជញ្ជូន",
    "Status": "ស្ថានភាព",
    "Date": "កាលបរិច្ឆេទ",
    "Actions": "សកម្មភាព",
    "Add Product": "បន្ថែមផលិតផល",
    "Search products...": "ស្វែងរកផលិតផល...",
    "Category": "ប្រភេទ",
    "Price": "តម្លៃ",
    "Stock": "ស្តុក",
    "Edit": "កែប្រែ",
    "Delete": "លុប",
    "Save": "រក្សាទុក",
    "Cancel": "បោះបង់",
    "Users": "អ្នកប្រើប្រាស់",
    "Settings": "ការកំណត់",
    "Inventory": "ស្តុក",
    "Promotions": "ប្រូម៉ូសិន",
    "Categories": "ប្រភេទ"
}

user_translations = {
    "Shop": "ហាង",
    "Categories": "ប្រភេទ",
    "Best Sellers": "លក់ដាច់បំផុត",
    "New Arrivals": "មកដល់ថ្មី",
    "About": "អំពីយើង",
    "Contact": "ទំនាក់ទំនង",
    "Cart": "កន្ត្រកទំនិញ",
    "Checkout": "ទូទាត់ប្រាក់",
    "Wishlist": "បញ្ជីចង់បាន",
    "Profile": "គណនី",
    "Login": "ចូល",
    "Register": "ចុះឈ្មោះ",
    "Logout": "ចាកចេញ",
    "Add to Cart": "បន្ថែមទៅកន្ត្រក",
    "Buy Now": "ទិញឥឡូវនេះ",
    "Total": "សរុប",
    "Subtotal": "សរុបរង",
    "Shipping": "ការដឹកជញ្ជូន",
    "Taxes": "ពន្ធ",
    "Discover the Glow": "ស្វែងយល់ពីភាពស្រស់ស្អាត",
    "Shop the Collection": "ទិញឥឡូវនេះ",
    "Our Best Sellers": "ផលិតផលលក់ដាច់បំផុតរបស់យើង",
    "View all": "មើលទាំងអស់"
}

process_directory(admin_dir, admin_translations, "common")
process_directory(user_dir, user_translations, "common")

print("Done")
