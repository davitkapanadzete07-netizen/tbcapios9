import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Shop.css";

const TBC_LOGO_SRC =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMwAAADACAMAAAB/Pny7AAAAY1BMVEX///8Aru8ArO8Aqu4AqO7L6Poxs/DP7Pvv+f4Ape35/v/Y8Pz0+/49ufGb1PaBzPXj9P2Iz/VoxPOR1Pa04flRv/K95/qr3vig2PfI6/t1yPSPzfUitvB6z/UAou3B5fphvvKp6AT7AAAHrElEQVR4nO2c2XarIBSGCxg0KBWnaGxS8/5PeZwlDkjbKOas/d3UlZqs/QvsCZKPDwAAAAAAAAAAAAAAAAAAAAAAAAAAAOC/4OKatuB1pJSbNuFl2Ny61RfMvhg25c84IbHu1YXNz9Y5Nm3O38gwsq7lXxFaCKHvt1Zz5RgRp7woMKogV9MW/R4nJwhz9vHhRVYtBtH3dW1pOR4kKC9EQhoxOHFMG/VL3HKSoXNRXVHUgiPPtFm/guXVcJxFeWmTTgyi7+kE4koBpvX6P/diCH/HZcNo5cFIWIphmYUGNfkbLpt7LYAE5Rrx7sM0K1/KmGnbfsq1GYw66nsPWQzCbzfRbu0w2OW1c8OyGMLfbKIFnfm1GPTMOTJt3o+waTcIlWd2rLGad5poXtgODAkrMeJ7JIbwNwqdaW+1Xy0P94zGagLTJmrjJt2Ksers5ToRg9C75M9e0HviJqbEUzFvk3Fe6WBzWr2Qjh1AxXt4NBFKIbLKmefF0LfoCcim01P1SjYnps7ajo5AQ7jHtIqZH59zYhDOTJu6CsslyzFXiWn+eWSu30/21qF+Xgyy/INPNI/KOSVJVGIQPnjVGT3ZjetsZllMnbkdFvsp1++qyiUx5UQzbbAClozE+Goxh+4KpmNbGzGzcaa54Wba5EUExyNbGzGzGUA70Q6b1fiTB78qBpGD+oALxWNLg7oIm8mah1sS02bP4uRkYmkj5qIQg1Bq2vA5xqt/EGOrxBwy2LjJZGA6MZMewLOa45XQXjTV0olxlNMM88MFG3uy+msxtTdzZnTKao7WffbCOYNb1zxuAk44WMJ5mX34nZhxMB3flhyrKbhgZSvmoZ5niBxqP+0+H+PbrNnzV8QgdKChWXJXrRgWKfKZ5sYDdTfCpeqrKc6UyVnD+TCNp/nVXz3wpBFzUgaaWjY9yNB4fNHEdjfWXtNynD2bbPl5t90kQRdv6TlGLeAqokjT0RxOaKjEhIZ11AQqE+te81x1MMMBfMBJGd4bA9lyF2AAP4xHThaoHjpOmz3/VGdksHEfUKjtaw8wnDS09L7PGE6unEDWZyNG5SQkDJdpsXr+tAWNpgcwXKat+VzS5jPsU0dMmWWb9AFrSVffrYi1phmihTkta1XXcChT7cCHoTFYQWuEj3Z3TG/RIIMVtFh/2qSbN8sJ3PP9xs4HLNSXMlbcnpQTD71VQww1OIXGzLH66n6m4TnLzYxD00iFZWeruWrMbHJcdOaNXNzf9dScTayaRMeyp05FRrHGAzBR2OitAXKXl4DIOVqXY+2ebzqJlneyRud+3SikZOWd++8/aTonchq/0YkDTlY66TvXnCLUS0+SmTYFO2WJUs7eNafmwHSV5hg3DrFKzq6Rc26bbG5gwsX+kVOEy6ODH3v2nVZqss4mPlkxEt5JIWfHs2g6fbBSy2oKbCcLfVu8447NeiO8Mmj8vZ+55ePy+cdCPncR8lF1WzVcGZZPlDKRJtiyCI9OzshTXWY71fsdE9Rq6cnWuBE61yNAyBn5hXjWkyYzaUHX19kaR2Ng5G1KVnBZPbFuwUXIpjoZnyRt7VnVzcnWd1vk3XDnE43WBbZwkp3k5NgO6HjtWMEekdNbHRZMpQ1Xd7ZNSAj1UymYsCIfpWwY7TE0qyuG8HiYRMWiFyfoEUkO2En58weTfPtVw9Y2jkgyPFIvU60vjLgvyXED6+nmHUqBtZ3jriNbIfIVV4ERDRc9Bd68FFgZGGJJkfKq1/mT5IhcHpzNv82l7n9Zt2FRs9GsWQTL+ejTccKNj6My9cO+D3cKvurBe4h17+U44RBzrG37m6qBwXxIYJzU0uzHtmbjrJcTDYPDt3Ro3nKBiWnQm8PspTMby5x53L3/mnQxB29ZpcVLyx+jsOifosgm8VwDQsKijbXCb7M1vOF3ID1/YWAIH2YJK0Kd9tjcp9Cg9V9e1pUG21VpC7ssxPLtfljcaZr1Azk8a4aCXRs1eK4j8hIWNvPOvBjiZDRNgH9COV3b/KFrM2w1NLNtDAsNM+zj+tDoWK7IoW3nvPkVAbzcE/kbxczJZTJEiDJ+/1lK/Znd1IqqSLWRQ3MmpxOxXIM50UukIKkTkp4X+oh/xx1nwFjKj50U/Ti0LKux7s0qvJTCtkkDnpplVb47BHwR/yB50aGrI64UKzqJv0c+moQx95+lvGiGDWp4MyCli542318gpuuW4bJGDPoJxtxU3Qb/JRg1IefEz1u4gFPVmMDEonnaL3tmf24ipVJD/DoS29EWZY2XlgnALczsPkQ6sc+V3fy/YW15yom5tu0KKZ98aG1S/h6y167TJeTjftjLwbv8OKIbcPSqEKlUs/k+jQhuZG2T9UXQLStN5p3u6FuzUfFn8Ka/f8Cytpu/uYrKsVC+6ckTJycluOPV9mNcfTqilD8eeZBdNz534mZfX36eh49HwjltGgIYkcaMFqyBfG/9IbWAMMy/vqIsLVyx10+gMccRQrj29XKJ4zRNsyyLoigIAt/387AkKeE19Jnmxerf5V3l3X4QRFGWpWkcXy5lBBPjXTUjMMa8EqeWKdwSu+b0TP1a9d/SblHe7HnlG03bDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/Bf8AmXRcgz19BXoAAAAASUVORK5CYII=";

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    brand: "Jean Paul Gaultier",
    name: "LE MALE ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "თაფლის, თამბაქოსა და ვანილის მდიდრული კომპოზიცია.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsAfNDyAjEcU6ZGfvHA5ydNtVd7JUBdI_lNytceOPtw&s=10",
  },
  {
    id: 2,
    brand: "Emporio Armani",
    name: "STRONGER WITH YOU INTENSELY",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვარდისფერი წიწაკის, ტოფისა და ვანილის თბილი, ინტენსიური სურნელი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGmSslsLVyRXhH8F7yc5Q3drjLVA_3oz0XrcEteaxHA&s=10",
  },
  {
    id: 3,
    brand: "Chanel",
    name: "BLEU DE CHANEL EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ციტრუსის, კედარისა და სანდალოზის ხის ელეგანტური კლასიკა.",
    price: 155.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5DMkEHr6hBdYA4H4p4kl6fclY39LP_NeBEzxNV7dhGg&s=10",
  },
  {
    id: 4,
    brand: "Dior",
    name: "HOMME INTENSE",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ირისის, ლავანდისა და კედარის ხის დახვეწილი, საღამოს არომატი.",
    price: 150.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlRNss0tIKvoQJ3kXsVVwJWUftTxqT0c8QYSYriamuBg&s=10",
  },
  {
    id: 5,
    brand: "Yves Saint Laurent",
    name: "Y EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "მწვანე ვაშლის, სალბისა და ქარვის ხის ენერგიული კომპოზიცია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU9StSSomGBuIO85jj--uZiT5YH3beZm6noDYTczGb0Q&s=10",
  },
  {
    id: 6,
    brand: "Tom Ford",
    name: "OMBRÉ LEATHER",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ტყავის, კარდამონისა და ჟასმინის თამამი, გამორჩეული შლეიფი.",
    price: 195.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCq6m4cCYnMWDf6tG5TNJ_VT9ffbLx9Cg8j1fL2s95Aw&s=10",
  },
  {
    id: 7,
    brand: "Creed",
    name: "AVENTUS",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ანანასის, ბერგამოტისა და მუხის ხავსის ლეგენდარული პრემიუმ სურნელი.",
    price: 340.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2PNAH5siJtHGyv4kiS_npQbuSlD6AwalKNro8XvwQ3A&s",
  },
  {
    id: 8,
    brand: "Giorgio Armani",
    name: "ACQUA DI GIÒ PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ზღვის ნოტების, ბერგამოტისა და საკმევლის სუფთა, მდგრადი არომატი.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaKrmMYcMv9FeJRTmW6C0xE3lcI2gtSafpHhEWufTw1w&s=10",
  },
  {
    id: 9,
    brand: "Versace",
    name: "EROS FLAME",
    gender: "men",
    genderLabel: "კაცი",
    desc: "წითელი ფორთოხლის, შავი წიწაკისა და ვანილის ცეცხლოვანი კომბინაცია.",
    price: 115.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFRJOnJhZHiQVrdvPWCVsQ5Go1yQfMPtvwcfmY3C0VsQ&s=10",
  },
  {
    id: 10,
    brand: "Paco Rabanne",
    name: "1 MILLION ELIXIR",
    gender: "men",
    genderLabel: "კაცი",
    desc: "დამასკური ვარდის, ვაშლისა და ტონკას მარცვლების ტკბილი შლეიფი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStVvxcNHTZsBBLAmBjWuyaMMuNTQnsrersjuj5RUBn_A&s=10",
  },
  {
    id: 11,
    brand: "Viktor & Rolf",
    name: "SPICEBOMB EXTREME",
    gender: "men",
    genderLabel: "კაცი",
    desc: "შავი პილპილის, თამბაქოსა და ვანილის ზამთრის ინტენსიური სურნელი.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgr8bOKk_blqYme1AQi9u5lWZqU7Isn0YN5Mjz99QATQ&s=10",
  },
  {
    id: 13,
    brand: "Parfums de Marly",
    name: "LAYTON",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ვაშლის, ლავანდისა და სანდალოზის ხის არისტოკრატული ნიშ-არომატი.",
    price: 260.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9JFC1VTHzWJ_Y5FytmbcBWi2ZsHttNrDWn9gKl4hZDA&s=10",
  },
  {
    id: 14,
    brand: "Jean Paul Gaultier",
    name: "LE BEAU LE PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქოქოსის ხის, ანანასისა და ტონკას მარცვლების ტროპიკული არომატი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjfd6OpMZtIjcr-Ib16N4_nKt4JjDpJdmhrp0QosqCrA&s=10",
  },
  {
    id: 15,
    brand: "Dolce & Gabbana",
    name: "THE ONE EDP",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქარვის, კარდამონისა და თამბაქოს ელეგანტური, რომანტიკული სურნელი.",
    price: 110.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYsISuFSxzO9a6zTeMlwNHDJK7c2Unu2sYnSmpWBI9FQ&s=10",
  },
  {
    id: 32,
    brand: "Jean Paul Gaultier",
    name: "ULTRA MALE",
    gender: "men",
    genderLabel: "კაცი",
    desc: "მსხლის, დარიჩინისა და შავი ვანილის თამამი, ტკბილი შლეიფი.",
    price: 125.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZm3ofxCaTFkqzer-CdN0JhjiPaMAecyk9jDEwhOxyBw&s=10",
  },
  {
    id: 33,
    brand: "Jean Paul Gaultier",
    name: "SCANDAL POUR HOMME LE PARFUM",
    gender: "men",
    genderLabel: "კაცი",
    desc: "კარამელის, ტონკას მარცვლებისა და სანდალოზის ხის ინტენსიური სურნელი.",
    price: 132.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7ctJ-73qJXzRZpgeqnfpKNSWktZJoYK89xhhslbY4BQ&s=10",
  },
  {
    id: 34,
    brand: "Jean Paul Gaultier",
    name: "LE BEAU PARADISE GARDEN",
    gender: "men",
    genderLabel: "კაცი",
    desc: "ქოქოსის წყლის, მწვანე ლეღვისა და სანდალოზის ეგზოტიკური არომატი.",
    price: 142.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZudtf_Xcfa1VMt7QAKXaznYN7z1qswwcaP4SWJzY03A&s=10",
  },
  {
    id: 16,
    brand: "Yves Saint Laurent",
    name: "LIBRE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფრანგული ლავანდის, ფორთოხლის ყვავილისა და ვანილის ჰარმონია.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRistEsmaqTJRjB4j0catFhvD9yt4KmtR_k-pKQ35E6-A&s=10",
  },
  {
    id: 17,
    brand: "Lancôme",
    name: "LA VIE EST BELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ირისის, ჟასმინისა და ტკბილი პრალინეს დახვეწილი, ქალური შლეიფი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE0f7MYwqBpevBJE-PqCF4QAns8uuQH5qsnBFbIyeepQ&s=10",
  },
  {
    id: 18,
    brand: "Carolina Herrera",
    name: "GOOD GIRL",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ტონკას მარცვლების, კაკაოსა და ჟასმინის თამამი, გამყოლი შლეიფი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDB7_jRZSrekMS-RZ1iHxAKF3k865SWrUeb_OY5wLSgQ&s=10",
  },
  {
    id: 19,
    brand: "Chanel",
    name: "COCO MADEMOISELLE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ფორთოხლის, ვარდისა და პაჩულის კლასიკური, დახვეწილი კომპოზიცია.",
    price: 160.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqc2jT3iGRkRGeJAqqr-4bMEvejWfMvVrD3oUUmKjfYg&s=10",
  },
  {
    id: 20,
    brand: "Dior",
    name: "J'ADORE EDP",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ილანგ-ილანგის, დამასკური ვარდისა და ჟასმინის ყვავილოვანი ბუკეტი.",
    price: 155.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP7tfwKpwOXc2IQJPalkUoXCkJW2euZI-arpy7hIgueg&s=10",
  },
  {
    id: 21,
    brand: "Maison Francis Kurkdjian",
    name: "BACCARAT ROUGE 540",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ზაფრანის, ქარვისა და კედარის ხის საკულტო, მდიდრული ნიშ-არომატი.",
    price: 320.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqd1d_vJK6QiW6-WB62os7jph8VIWMIVT-0fpGBBKZtA&s=10",
  },
  {
    id: 22,
    brand: "Parfums de Marly",
    name: "DELINA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "თურქული ვარდის, ლიჩისა და რევანდის ნაზი, რომანტიკული სურნელი.",
    price: 290.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4aUyV-IIXMMEr8U7rapUI_gGw3mTXVwUYxHr9Pzg5HQ&s=10",
  },
  {
    id: 23,
    brand: "Giorgio Armani",
    name: "MY WAY",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ბერგამოტის, ტუბეროზასა და ვანილის ნათელი, ქალური არომატი.",
    price: 135.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_5x173SzZr3ZVMOJ7LzdtOt18j-SmaumG7kvW_N1MaQ&s=10",
  },
  {
    id: 24,
    brand: "Yves Saint Laurent",
    name: "BLACK OPIUM",
    gender: "women",
    genderLabel: "ქალი",
    desc: "შავი ყავის, ვანილისა და თეთრი ყვავილების მიმზიდველი საღამოს სურნელი.",
    price: 130.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRPuZx-JohFPwfU7n2OEG0XokYtlyg6ZBkl_uCMFzJJw&s=10",
  },
  {
    id: 25,
    brand: "Prada",
    name: "PARADOXE",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ნეროლის, ქარვისა და თეთრი მუსკუსის თანამედროვე, ნაზი კომპოზიცია.",
    price: 145.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM8m6PnGB6VyaHwWAGQkQ_GwFg3eFewa93qh6oCc_Cfw&s=10",
  },
  {
    id: 26,
    brand: "Valentino",
    name: "DONNA BORN IN ROMA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ჟასმინის, შავი მოცხარისა და ბურბონის ვანილის თამამი არომატი.",
    price: 140.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2h8bBVnvgXGvcj-D_6W6AQH76hNH8FLFI9IoFoRXQSg&s=10",
  },
  {
    id: 27,
    brand: "Burberry",
    name: "GODDESS",
    gender: "women",
    genderLabel: "ქალი",
    desc: "სამი სახეობის ვანილისა და ლავანდის თბილი, ელეგანტური სურნელი.",
    price: 138.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRko6_VyXMtiAqF396bpJBlVjTJ__fj_7sDZAd13f7ROw&s=10",
  },
  {
    id: 28,
    brand: "Tom Ford",
    name: "LOST CHERRY",
    gender: "women",
    genderLabel: "ქალი",
    desc: "შავი ალუბლის, ნუშისა და ტონკას მარცვლების მაცდური, ძვირადღირებული ნოტები.",
    price: 310.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPd_YWWG2yZCPRqcYzZIIUeTYKk15mfrJBMF6FgUw3Xg&s=10",
  },
  {
    id: 29,
    brand: "Versace",
    name: "BRIGHT CRYSTAL",
    gender: "women",
    genderLabel: "ქალი",
    desc: "ბროწეულის, პიონისა და ლოტოსის მსუბუქი, სუფთა ყოველდღიური სურნელი.",
    price: 105.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9w7-BqeL6ONRMMbhahd0KZVJL-GVADxWsmpaj3bpm9Q&s=10",
  },
  {
    id: 30,
    brand: "Gucci",
    name: "FLORA GORGEOUS GARDENIA",
    gender: "women",
    genderLabel: "ქალი",
    desc: "მსხლის ყვავილის, თეთრი გარდენიასა და ყავისფერი შაქრის ტკბილი ბუკეტი.",
    price: 132.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKfBEGxcQB8owBeuF6FKUdNoON5AR4G413qaFv5mgwdg&s=10",
  },
  {
    id: 36,
    brand: "Jean Paul Gaultier",
    name: "LA BELLE LE PARFUM",
    gender: "women",
    genderLabel: "ქალი",
    desc: "მსხლის, ტონკას მარცვლებისა და ვანილის მაცდური, ინტენსიური სურნელი.",
    price: 138.0,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwI-XBKCnprMTjelgwO73AQ463OW6N8eLx2KV2VfzxpQ&s=10",
  },
];

export default function Shop() {
  const navigate = useNavigate();

  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [toast, setToast] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("apios_cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("apios_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/products");
        if (active && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch {
        if (active) {
          setError("სერვერთან დაკავშირება ვერ მოხერხდა — ნაჩვენებია ლოკალური კატალოგი.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  const showToast = (message, isWarning = false) => {
    setToast({ message, isWarning });
    setTimeout(() => setToast(null), 2400);
  };

  const handleAddToCart = (product) => {
    const token = localStorage.getItem("apios_token");
    const user = JSON.parse(localStorage.getItem("apios_user") || "null");

    if (!token && !user) {
      showToast("ყიდვისთვის ჯერ გაიარეთ ავტორიზაცია!", true);
      setTimeout(() => navigate("/auth"), 1500);
      return;
    }

    setCart((prev) => [...prev, product]);
    showToast(`${product.name} დაემატა კალათაში`);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const matchesGender = activeFilter === "all" || p.gender === activeFilter;
      const matchesSearch =
        !q ||
        String(p.name || "").toLowerCase().includes(q) ||
        String(p.brand || "").toLowerCase().includes(q) ||
        String(p.desc || "").toLowerCase().includes(q);
      return matchesGender && matchesSearch;
    });

    if (sortOrder === "price-asc") {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortOrder === "price-desc") {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [products, activeFilter, searchQuery, sortOrder]);

  return (
    <div className="apios-shop">
      <nav className="navbar">
        <div className="nav-container">
          <div className="brand-group">
            <Link to="/" className="logo-text">
              APIOS
            </Link>
            <a
              href="https://www.tbceducation.ge/"
              target="_blank"
              rel="noopener noreferrer"
              className="tbc-logo-box"
            >
              <img src={TBC_LOGO_SRC} alt="TBC Logo" />
            </a>
          </div>

          <ul className="nav-links">
            <li>
              <Link to="/">მთავარი</Link>
            </li>
            <li>
              <Link to="/shop" className="active">
                მაღაზია
              </Link>
            </li>
            <li>
              <Link to="/ai">AI კონსულტანტი</Link>
            </li>
            <li>
              <Link to="/auth">ავტორიზაცია</Link>
            </li>
            <li>
              <Link to="/cart">კალათა ({cart.length})</Link>
            </li>
            <li>
              <Link to="/profile">პროფილი</Link>
            </li>
          </ul>
        </div>
      </nav>

      <header className="shop-header">
        <h1>სუნამოების მაღაზია</h1>
        <p>აირჩიე შენი სტილის შესაფერისი არომატი — კაცისა და ქალის პრემიუმ კოლექცია</p>
      </header>

      <section className="controls-section">
        <div className="controls-box">
          <div className="filter-buttons">
            <button
              type="button"
              className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              ყველა
            </button>
            <button
              type="button"
              className={`filter-btn ${activeFilter === "men" ? "active" : ""}`}
              onClick={() => setActiveFilter("men")}
            >
              კაცი
            </button>
            <button
              type="button"
              className={`filter-btn ${activeFilter === "women" ? "active" : ""}`}
              onClick={() => setActiveFilter("women")}
            >
              ქალი
            </button>
          </div>

          <div className="search-sort-group">
            <input
              type="text"
              className="search-input"
              placeholder="მოძებნე სუნამო ან ბრენდი..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select
              className="sort-select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">სორტირება: სტანდარტული</option>
              <option value="price-asc">ფასი: დაბლიდან მაღლა</option>
              <option value="price-desc">ფასი: მაღლიდან დაბლა</option>
            </select>
          </div>
        </div>
      </section>

      <main className="products-section">
        {loading && <p className="status-text">იტვირთება...</p>}
        {error && <p className="status-text error">{error}</p>}

        <div className="products-grid">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">ამ კრიტერიუმით სუნამო ვერ მოიძებნა.</div>
          ) : (
            filteredProducts.map((p) => (
              <div className="product-card" key={p._id || p.id}>
                <span
                  className={`gender-badge ${p.gender === "women" ? "women" : ""}`}
                >
                  {p.genderLabel || (p.gender === "women" ? "ქალი" : "კაცი")}
                </span>
                <div className="img-wrapper">
                  <img src={p.image} alt={`${p.brand} ${p.name}`} />
                </div>
                <div className="brand">{p.brand}</div>
                <h3>{p.name}</h3>
                <p className="desc">{p.desc}</p>
                <div className="card-bottom">
                  <div className="price">${Number(p.price).toFixed(2)}</div>
                  <button
                    type="button"
                    className="buy-btn"
                    onClick={() => handleAddToCart(p)}
                  >
                    ყიდვა
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {toast && (
        <div className={`toast ${toast.isWarning ? "warning" : ""}`}>
          {toast.message}
        </div>
      )}

      <footer className="site-footer">
        <div className="footer-line" />
        <div className="footer-content">
          <div className="footer-col">
            <h4>ჩვენი სამუშაო ადგილი</h4>
            <p>თბილისი, ტექნოპარკის ინოვაციების ცენტრი.</p>
          </div>
          <div className="footer-col">
            <h4>პროექტზე მუშაობდნენ</h4>
            <p>დავით კაპანაძე და TBC ტექ სკოლა</p>
          </div>
        </div>
      </footer>
    </div>
  );
}