# DEL 2
SELECT * FROM namn.bilar;
select pris from bilar;
select reg, märke from bilar;
select * from bilar where märke = 'Volvo';
select * from bilar where årsmodell >= 2000;
select * from bilar where märke = 'Volvo' and modell = '740';
select * from bilar order by årsmodell;
select * from bilar order by årsmodell desc;
select count(*) from bilar where årsmodell > 2000;
select count(*) as antal from bilar where årsmodell > 2000;
select count(*) as 'antal bialr' from bilar where årsmodell > 2000;
select årsmodell, count(*) from bilar group by årsmodell;
select sum(pris) from bilar;
select märke, sum(pris) from bilar group by märke;
 -- DEL 2 frågor
# Frågan nummer 2.1 
select * from bilar where märke = 'volvo' and årsmodell >= 2000;
# Frågan nummer 2.2 
select märke , count(*) as antal_bilar from bilar group by märke order by märke;
# Frågan nummer 2.3
select märke, min(pris), max(pris), sum(pris) from bilar group by märke order by märke;
# Frågan nummer 2.4
select årsmodell, count(*), avg(pris) from bilar group by årsmodell order by årsmodell;
