/* soal
Pada suatu database relational bernama db_test terdapat 2 (dua) tabel yaitu:

Tabel murid:
id
name
time_create
1
Rizal
2021-06-15 12:26:52
2
Wahyudi
2021-06-15 12:27:01
3
Dimas
2021-06-15 12:27:38
4
Rio
2021-06-15 12:27:45


dan tabel pendidikan:
id
id_murid
status
time_create
1
1
TK
2021-06-15 12:30:41
2
1
SD
2021-06-15 12:30:48
3
1
SMP
2021-06-15 12:30:55
4
1
SMK
2021-06-15 12:31:05
5
1
Kuliah
2021-06-15 12:31:15
6
2
SD
2021-06-15 12:31:25
7
2
SMP
2021-06-15 12:31:33
8
2
Putus Sekolah
2021-06-15 12:31:44
9
3
TK
2021-06-15 12:32:37
10
3
SD
2021-06-15 12:32:45
11
3
SMK
2021-06-15 12:32:52
12
4
TK
2021-06-15 12:33:31
13
4
SMP
2021-06-15 12:33:43
14
4
SMK
2021-06-15 12:33:55
15
4
S1
2021-06-15 12:34:13


Dari tabel-tabel diatas, buatlah sebuah statement query SQL yang menunjukan relasi setiap murid dengan status pendidikan terakhirnya seperti data berikut ini:

id_murid
name
pendidikan_terakhir
time_create
time_update
1
Rizal
Kuliah
2021-06-15 12:26:52
2021-06-15 12:31:15
2
Wahyudi
Putus Sekolah
2021-06-15 12:27:01
2021-06-15 12:31:44
3
Dimas
SMK
2021-06-15 12:27:38
2021-06-15 12:31:05
4
Rio
S1
2021-06-15 12:27:45
2021-06-15 12:34:13



Keterangan:
Data pada field id_murid boleh diambil dari tabel murid ataupun tabel pendidikan.
Data pada field name diambil dari tabel murid
Data pada field pendidikan_terakhir diambil dari tabel pendidikan dimana value-nya haruslah merupakan pendidikan terakhir dari murid terkait
Data pada field time_create diambil dari tabel murid
Data pada field time_update diambil dari tabel pendidikan

**/



select m.name, p1.status, m.time_create,p1.time_create as time_update from murid m, (
SELECT p.id_murid , p.status , p.time_create 
FROM pendidikan AS p
WHERE p.time_create = 
  (
   -- this subquery gets the latest date for each client
   SELECT MAX(p2.time_create)
   FROM pendidikan AS p2
   Where p.id_murid = p2.id_murid
   )) as p1
   where p1.id_murid = m.id 