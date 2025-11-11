-- Sample Data for Yaren Matematik
-- Run this SQL in your Supabase SQL Editor AFTER running database-schema.sql
-- This will populate your database with sample units, lessons, and questions

-- IMPORTANT: This script will delete existing questions and lessons before inserting new ones
-- If you want to keep existing data, comment out the DELETE statements below

-- Delete existing questions first
DELETE FROM public.questions;

-- Delete existing lessons
DELETE FROM public.lessons;

-- Delete existing units (optional - uncomment if you want to reset units too)
-- DELETE FROM public.units;

-- Insert Units (only if they don't already exist)
INSERT INTO public.units (unit_number, title, description, icon, color, order_index) VALUES
(1, 'Tam Sayılarla İşlemler', 'Tam sayıların toplama, çıkarma, çarpma ve bölme işlemlerini öğrenelim!', 'binary', 'bg-gradient-to-r from-blue-500 to-cyan-500', 1),
(2, 'Rasyonel Sayılar', 'Kesirler ve ondalık sayılarla işlemler yapmayı öğrenelim!', 'calculator', 'bg-gradient-to-r from-green-500 to-emerald-500', 2),
(3, 'Cebirsel İfadeler - Eşitlik ve Denklem', 'Cebirsel ifadeleri öğrenip denklem çözmeyi öğrenelim!', 'bar-chart', 'bg-gradient-to-r from-purple-500 to-pink-500', 3),
(4, 'Oran ve Orantı - Yüzdeler', 'Oranlar, orantılar ve yüzde hesaplamalarını öğrenelim!', 'percent', 'bg-gradient-to-r from-orange-500 to-red-500', 4),
(5, 'Doğrular ve Açılar, Çokgenler, Çember ve Daire', 'Geometri konularını eğlenceli bir şekilde öğrenelim!', 'shapes', 'bg-gradient-to-r from-yellow-500 to-orange-500', 5),
(6, 'Veri Analizi', 'Verileri analiz etmeyi ve grafik okumayı öğrenelim!', 'pie-chart', 'bg-gradient-to-r from-pink-500 to-purple-500', 6)
ON CONFLICT (unit_number) DO NOTHING;

-- Insert Lessons for Unit 1: Tam Sayılarla İşlemler
INSERT INTO public.lessons (unit_id, title, content, order_index)
SELECT id, 'Tam Sayılar Nedir?',
'<h3>Tam Sayılar</h3>
<p>Tam sayılar, pozitif sayılar, negatif sayılar ve sıfırı içeren sayılardır.</p>
<ul>
  <li>Pozitif tam sayılar: 1, 2, 3, 4, ...</li>
  <li>Negatif tam sayılar: -1, -2, -3, -4, ...</li>
  <li>Sıfır: 0</li>
</ul>
<p><strong>Örnek:</strong> -5, -2, 0, 3, 7 hepsi tam sayılardır.</p>', 1
FROM public.units WHERE unit_number = 1;

INSERT INTO public.lessons (unit_id, title, content, order_index)
SELECT id, 'Tam Sayılarda Toplama ve Çıkarma',
'<h3>Toplama İşlemi</h3>
<p>Aynı işaretli sayıları toplarken:</p>
<ul>
  <li>İşaretleri aynı kalır</li>
  <li>Mutlak değerleri toplanır</li>
</ul>
<p><strong>Örnek:</strong> (+3) + (+5) = +8</p>
<p><strong>Örnek:</strong> (-3) + (-5) = -8</p>

<h3>Çıkarma İşlemi</h3>
<p>Çıkarma işlemi, çıkanın ters işaretiyle toplanmasıdır.</p>
<p><strong>Örnek:</strong> (+5) - (+3) = (+5) + (-3) = +2</p>', 2
FROM public.units WHERE unit_number = 1;

-- Insert Lessons for Unit 2: Rasyonel Sayılar
INSERT INTO public.lessons (unit_id, title, content, order_index)
SELECT id, 'Rasyonel Sayılar Nedir?',
'<h3>Rasyonel Sayılar</h3>
<p>Rasyonel sayılar, iki tam sayının oranı şeklinde yazılabilen sayılardır.</p>
<p><strong>Örnek:</strong> 1/2, 3/4, -2/5, 0.5, 0.75</p>
<p>Her tam sayı aynı zamanda bir rasyonel sayıdır. Örneğin: 5 = 5/1</p>', 1
FROM public.units WHERE unit_number = 2;

-- Insert Lessons for Unit 3: Cebirsel İfadeler
INSERT INTO public.lessons (unit_id, title, content, order_index)
SELECT id, 'Cebirsel İfadeler',
'<h3>Cebirsel İfade Nedir?</h3>
<p>Değişken ve sabit sayıların matematiksel işlemlerle birleştirilmesiyle oluşan ifadelerdir.</p>
<p><strong>Örnek:</strong> 2x + 3, 5y - 7, 3a + 2b</p>
<p>Bu ifadelerde x, y, a, b değişkenlerdir ve farklı değerler alabilir.</p>', 1
FROM public.units WHERE unit_number = 3;

-- Insert Questions for Unit 1: Tam Sayılarla İşlemler (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(-3) + (+5) işleminin sonucu nedir?',
ARRAY['+2', '-2', '+8', '-8'],
'+2',
'(-3) + (+5) = +2. Farklı işaretli sayıların toplamında, büyük olanın işareti alınır ve mutlak değerlerin farkı bulunur.',
'easy', 10
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(-7) - (-3) işleminin sonucu kaçtır?',
ARRAY['-4', '+4', '-10', '+10'],
'-4',
'(-7) - (-3) = (-7) + (+3) = -4. Çıkarma işlemi, çıkanın ters işaretiyle toplanmasıdır.',
'easy', 10
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Tam sayılarda çarpma işleminde aynı işaretli sayıların çarpımı pozitiftir.',
NULL,
'Doğru',
'Doğru! (+) × (+) = (+) ve (-) × (-) = (+). Aynı işaretli sayıların çarpımı pozitiftir.',
'easy', 10
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(-4) × (+3) işleminin sonucu nedir?',
ARRAY['+12', '-12', '+7', '-7'],
'-12',
'(-4) × (+3) = -12. Farklı işaretli sayıların çarpımı negatiftir.',
'medium', 15
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(+8) + (-12) işleminin sonucu nedir?',
ARRAY['+20', '-20', '+4', '-4'],
'-4',
'(+8) + (-12) = -4. Farklı işaretli sayıların toplamında, mutlak değeri büyük olanın işareti alınır.',
'easy', 10
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(-6) × (-4) işleminin sonucu nedir?',
ARRAY['+24', '-24', '+10', '-10'],
'+24',
'(-6) × (-4) = +24. Aynı işaretli sayıların çarpımı pozitiftir.',
'medium', 15
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'(+15) ÷ (-3) işleminin sonucu nedir?',
NULL,
'-5',
'(+15) ÷ (-3) = -5. Farklı işaretli sayıların bölümü negatiftir.',
'medium', 15
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(-9) - (+5) işleminin sonucu nedir?',
ARRAY['-14', '+14', '-4', '+4'],
'-14',
'(-9) - (+5) = (-9) + (-5) = -14. Çıkarma işlemi, çıkanın ters işaretiyle toplanmasıdır.',
'easy', 10
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'(-20) ÷ (-4) = +5 işlemi doğrudur.',
NULL,
'Doğru',
'Doğru! (-20) ÷ (-4) = +5. Aynı işaretli sayıların bölümü pozitiftir.',
'medium', 15
FROM public.units WHERE unit_number = 1;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'(+10) + (-7) + (-3) işleminin sonucu nedir?',
ARRAY['0', '+20', '-20', '+14'],
'0',
'(+10) + (-7) + (-3) = (+10) + (-10) = 0. Sırayla toplama yapılır.',
'hard', 20
FROM public.units WHERE unit_number = 1;

-- Insert Questions for Unit 2: Rasyonel Sayılar (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'1/2 + 1/4 işleminin sonucu nedir?',
ARRAY['1/6', '2/6', '3/4', '1/8'],
'3/4',
'1/2 + 1/4 = 2/4 + 1/4 = 3/4. Kesirleri toplarken paydalar eşitlenir.',
'easy', 10
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'0.5 sayısı 1/2 kesrine eşittir.',
NULL,
'Doğru',
'Doğru! 0.5 = 5/10 = 1/2',
'easy', 10
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2/3 × 3/4 işleminin sonucu nedir?',
ARRAY['1/2', '5/7', '6/12', '5/12'],
'1/2',
'2/3 × 3/4 = 6/12 = 1/2. Kesirlerde çarpma: pay × pay / payda × payda',
'medium', 15
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'3/5 - 1/5 işleminin sonucu nedir?',
ARRAY['2/5', '4/5', '2/10', '1/5'],
'2/5',
'3/5 - 1/5 = 2/5. Aynı paydalı kesirlerde çıkarma yapılırken paylar çıkarılır.',
'easy', 10
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'1/3 ÷ 2/5 işleminin sonucu nedir?',
ARRAY['2/15', '5/6', '3/10', '1/6'],
'5/6',
'1/3 ÷ 2/5 = 1/3 × 5/2 = 5/6. Bölme işleminde ikinci kesir ters çevrilip çarpılır.',
'medium', 15
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'0.75 ondalık sayısının kesir karşılığı nedir?',
NULL,
'3/4',
'0.75 = 75/100 = 3/4',
'easy', 10
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'4/7 + 2/7 işleminin sonucu nedir?',
ARRAY['6/7', '6/14', '2/7', '8/7'],
'6/7',
'4/7 + 2/7 = 6/7. Aynı paydalı kesirlerde toplama yapılırken paylar toplanır.',
'easy', 10
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'1/2 × 2/3 = 1/3 işlemi doğrudur.',
NULL,
'Doğru',
'Doğru! 1/2 × 2/3 = 2/6 = 1/3',
'medium', 15
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'5/6 - 1/3 işleminin sonucu nedir?',
ARRAY['1/2', '4/3', '3/6', '1/3'],
'1/2',
'5/6 - 1/3 = 5/6 - 2/6 = 3/6 = 1/2. Paydalar eşitlendikten sonra çıkarma yapılır.',
'medium', 15
FROM public.units WHERE unit_number = 2;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2/5 + 3/10 işleminin sonucu nedir?',
ARRAY['5/15', '7/10', '5/10', '1/2'],
'7/10',
'2/5 + 3/10 = 4/10 + 3/10 = 7/10. Paydalar eşitlenir: 2/5 = 4/10',
'hard', 20
FROM public.units WHERE unit_number = 2;

-- Insert Questions for Unit 3: Cebirsel İfadeler (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2x + 3x işleminin sonucu nedir?',
ARRAY['5x', '6x', '5', '6'],
'5x',
'2x + 3x = 5x. Aynı türden terimler toplanır.',
'easy', 10
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'x = 3 ise, 2x + 5 ifadesinin değeri nedir?',
ARRAY['8', '11', '13', '10'],
'11',
'x = 3 için: 2(3) + 5 = 6 + 5 = 11',
'medium', 15
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'x + 7 = 12 denkleminde x = 5''tir.',
NULL,
'Doğru',
'Doğru! x + 7 = 12, x = 12 - 7 = 5',
'easy', 10
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'3a - 2a + 5a işleminin sonucu nedir?',
ARRAY['6a', '10a', '0', 'a'],
'6a',
'3a - 2a + 5a = 6a. Benzer terimler birleştirilir.',
'easy', 10
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2x - 8 = 4 denkleminde x değeri nedir?',
ARRAY['2', '4', '6', '8'],
'6',
'2x - 8 = 4, 2x = 12, x = 6',
'medium', 15
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'5y + 3 = 18 denkleminde y değeri nedir?',
NULL,
'3',
'5y + 3 = 18, 5y = 15, y = 3',
'medium', 15
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'x = 4 ise, 3x - 7 ifadesinin değeri nedir?',
ARRAY['5', '12', '19', '9'],
'5',
'x = 4 için: 3(4) - 7 = 12 - 7 = 5',
'easy', 10
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'4x + 2x = 6x işlemi doğrudur.',
NULL,
'Doğru',
'Doğru! 4x + 2x = 6x. Benzer terimler toplanır.',
'easy', 10
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'3x + 5 = 20 denkleminde x değeri nedir?',
ARRAY['3', '5', '15', '25'],
'5',
'3x + 5 = 20, 3x = 15, x = 5',
'medium', 15
FROM public.units WHERE unit_number = 3;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2a + 3b - a + b işleminin sonucu nedir?',
ARRAY['a + 4b', '3a + 4b', 'a + 2b', '3a + 2b'],
'a + 4b',
'2a + 3b - a + b = (2a - a) + (3b + b) = a + 4b',
'hard', 20
FROM public.units WHERE unit_number = 3;

-- Insert Questions for Unit 4: Oran ve Orantı (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'100''ün %25''i kaçtır?',
ARRAY['20', '25', '30', '15'],
'25',
'100''ün %25''i = 100 × 25/100 = 25',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'3/4 oranının yüzde karşılığı nedir?',
ARRAY['%50', '%75', '%25', '%100'],
'%75',
'3/4 = 0.75 = %75',
'medium', 15
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'200''ün %30''u kaçtır?',
ARRAY['50', '60', '70', '80'],
'60',
'200''ün %30''u = 200 × 30/100 = 60',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2:3 oranı ile 4:6 oranı birbirine eşit midir?',
ARRAY['Evet', 'Hayır', 'Bazen', 'Bilinemez'],
'Evet',
'2:3 = 4:6 = 2/3. Her iki oran da aynı değere eşittir.',
'medium', 15
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'50 sayısının %40''ı kaçtır?',
NULL,
'20',
'50''nin %40''ı = 50 × 40/100 = 20',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'1/5 oranının yüzde karşılığı nedir?',
ARRAY['%10', '%20', '%25', '%15'],
'%20',
'1/5 = 0.20 = %20',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'%50, 1/2 kesrine eşittir.',
NULL,
'Doğru',
'Doğru! %50 = 50/100 = 1/2',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'150''nin %20''si kaçtır?',
ARRAY['25', '30', '35', '40'],
'30',
'150''nin %20''si = 150 × 20/100 = 30',
'easy', 10
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Bir sınıfta 30 öğrenci var. %40''ı kız ise kaç kız öğrenci vardır?',
ARRAY['10', '12', '15', '18'],
'12',
'30''un %40''ı = 30 × 40/100 = 12',
'medium', 15
FROM public.units WHERE unit_number = 4;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'80 sayısının %15''i kaçtır?',
ARRAY['10', '12', '14', '16'],
'12',
'80''nin %15''i = 80 × 15/100 = 12',
'medium', 15
FROM public.units WHERE unit_number = 4;

-- Insert Questions for Unit 5: Geometri (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Bir üçgenin iç açıları toplamı 180 derecedir.',
NULL,
'Doğru',
'Doğru! Her üçgenin iç açıları toplamı 180 derecedir.',
'easy', 10
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Yarıçapı 5 cm olan bir dairenin çevresi kaç cm''dir? (π = 3)',
ARRAY['15 cm', '30 cm', '25 cm', '10 cm'],
'30 cm',
'Daire çevresi = 2πr = 2 × 3 × 5 = 30 cm',
'medium', 15
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Bir karenin bir kenarı 6 cm ise çevresi kaç cm''dir?',
ARRAY['12 cm', '18 cm', '24 cm', '36 cm'],
'24 cm',
'Karenin çevresi = 4 × kenar = 4 × 6 = 24 cm',
'easy', 10
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Bir dikdörtgenin uzun kenarı 8 cm, kısa kenarı 5 cm ise çevresi kaç cm''dir?',
ARRAY['13 cm', '26 cm', '40 cm', '20 cm'],
'26 cm',
'Dikdörtgen çevresi = 2 × (uzun + kısa) = 2 × (8 + 5) = 26 cm',
'easy', 10
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Bir karenin tüm açıları 90 derecedir.',
NULL,
'Doğru',
'Doğru! Karenin dört açısı da 90 derecedir.',
'easy', 10
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Yarıçapı 4 cm olan bir dairenin alanı kaç cm²''dir? (π = 3)',
ARRAY['12 cm²', '24 cm²', '48 cm²', '16 cm²'],
'48 cm²',
'Daire alanı = πr² = 3 × 4² = 3 × 16 = 48 cm²',
'medium', 15
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'Bir üçgenin tabanı 10 cm, yüksekliği 6 cm ise alanı kaç cm²''dir?',
NULL,
'30',
'Üçgen alanı = (taban × yükseklik) / 2 = (10 × 6) / 2 = 30 cm²',
'medium', 15
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Bir dikdörtgenin uzun kenarı 10 cm, kısa kenarı 7 cm ise alanı kaç cm²''dir?',
ARRAY['17 cm²', '34 cm²', '70 cm²', '140 cm²'],
'70 cm²',
'Dikdörtgen alanı = uzun × kısa = 10 × 7 = 70 cm²',
'easy', 10
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Bir çemberin çevresi, yarıçapının 2π katıdır.',
NULL,
'Doğru',
'Doğru! Çember çevresi = 2πr formülü ile hesaplanır.',
'medium', 15
FROM public.units WHERE unit_number = 5;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Bir karenin bir kenarı 5 cm ise alanı kaç cm²''dir?',
ARRAY['10 cm²', '20 cm²', '25 cm²', '30 cm²'],
'25 cm²',
'Karenin alanı = kenar² = 5² = 25 cm²',
'easy', 10
FROM public.units WHERE unit_number = 5;

-- Insert Questions for Unit 6: Veri Analizi (10 questions)
INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2, 4, 6, 8, 10 sayılarının ortalaması kaçtır?',
ARRAY['5', '6', '7', '8'],
'6',
'Ortalama = (2+4+6+8+10) / 5 = 30 / 5 = 6',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Mod, bir veri grubunda en çok tekrar eden değerdir.',
NULL,
'Doğru',
'Doğru! Mod (tepe değer), veri setinde en sık görülen değerdir.',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'5, 7, 9, 11, 13 sayılarının ortalaması kaçtır?',
ARRAY['7', '8', '9', '10'],
'9',
'Ortalama = (5+7+9+11+13) / 5 = 45 / 5 = 9',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'3, 5, 5, 7, 9 sayılarının modu nedir?',
ARRAY['3', '5', '7', '9'],
'5',
'Mod, en çok tekrar eden değerdir. Bu veri setinde 5 sayısı 2 kez tekrar ediyor.',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'4, 6, 8, 10, 12 sayılarının medyanı (ortanca değer) nedir?',
ARRAY['6', '8', '10', '9'],
'8',
'Medyan, veriler küçükten büyüğe sıralandığında ortadaki değerdir. Bu durumda 8 medyandır.',
'medium', 15
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'true_false',
'Ortalama, tüm verilerin toplamının veri sayısına bölünmesiyle bulunur.',
NULL,
'Doğru',
'Doğru! Ortalama = (tüm verilerin toplamı) / (veri sayısı)',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'10, 15, 20, 25, 30 sayılarının ortalaması kaçtır?',
ARRAY['18', '20', '22', '25'],
'20',
'Ortalama = (10+15+20+25+30) / 5 = 100 / 5 = 20',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'fill_blank',
'12, 15, 18, 21, 24 sayılarının ortalaması nedir?',
NULL,
'18',
'Ortalama = (12+15+18+21+24) / 5 = 90 / 5 = 18',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'2, 4, 4, 6, 8 sayılarının modu nedir?',
ARRAY['2', '4', '6', '8'],
'4',
'Mod, en çok tekrar eden değerdir. Bu veri setinde 4 sayısı 2 kez tekrar ediyor.',
'easy', 10
FROM public.units WHERE unit_number = 6;

INSERT INTO public.questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'5, 7, 9, 11, 13, 15 sayılarının medyanı nedir?',
ARRAY['9', '10', '11', '12'],
'10',
'Medyan, çift sayıda veri olduğunda ortadaki iki değerin ortalamasıdır: (9+11)/2 = 10',
'medium', 15
FROM public.units WHERE unit_number = 6;
