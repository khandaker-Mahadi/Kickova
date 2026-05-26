import type { Player, Squad } from '@/types'
import { players } from './players'

const playerMap = new Map(players.map(p => [p.id, p]))

const nameBanks: Record<string, { first: string[]; last: string[] }> = {
  arg: { first: ['Franco', 'Nicolás', 'Marcos', 'Guido', 'Lautaro', 'Paulo', 'Exequiel', 'Germán', 'Juan', 'Leandro', 'Cristian', 'Gonzalo', 'Angel', 'Lucas', 'Emiliano', 'Nahuel', 'Facundo', 'Alan', 'Alejandro', 'Joaquín'], last: ['Armani', 'Acuña', 'Pezzella', 'Rodríguez', 'Martínez', 'Dybala', 'Palacios', 'Pezzella', 'Foyth', 'Paredes', 'Romero', 'Molina', 'Di María', 'Ocampos', 'Buendía', 'Medina', 'Farías', 'Garnacho', 'Carboni', 'Barco'] },
  uru: { first: ['Sergio', 'Diego', 'José', 'Ronald', 'Matías', 'Facundo', 'Giorgian', 'Darwin', 'Maxi', 'Federico', 'Agustín', 'Bruno', 'Manuel', 'Franco', 'Emiliano', 'Sebastián', 'Lucas', 'Nicolás', 'Rodrigo', 'Martín'], last: ['Rochet', 'Godín', 'Giménez', 'Araújo', 'Olivera', 'Pellistri', 'De Arrascaeta', 'Núñez', 'Gómez', 'Viña', 'Canobbio', 'Méndez', 'Ugarte', 'Bentancur', 'Martínez', 'Coates', 'Torres', 'De la Cruz', 'Rodríguez', 'Cáceres'] },
  chi: { first: ['Claudio', 'Gary', 'Guillermo', 'Erick', 'Charles', 'Mauricio', 'Diego', 'Eduardo', 'Benjamín', 'Felipe', 'Pablo', 'Tomás', 'Gabriel', 'Luis', 'Marcelo', 'César', 'Alexis', 'Arturo', 'Matías', 'Jean'], last: ['Bravo', 'Medel', 'Maripán', 'Pulgar', 'Aránguiz', 'Isla', 'Valdés', 'Vargas', 'Díaz', 'Mena', 'Parra', 'Rincón', 'Brereton', 'Jiménez', 'Allende', 'Pérez', 'Sánchez', 'Vidal', 'Fernández', 'Meneses'] },
  ven: { first: ['Wuilker', 'Alexander', 'Nahuel', 'Jhon', 'José', 'Yangel', 'Tomás', 'Darwin', 'Jhon', 'Yeferson', 'Ronald', 'Christian', 'Samuel', 'Jhon', 'Eduard', 'Johan', 'Luis', 'Jefferson', 'Brayan', 'Eric'], last: ['Fariñez', 'González', 'Ferraresi', 'Chancellor', 'Velázquez', 'Herrera', 'Rincón', 'Machís', 'Murillo', 'Soteldo', 'Hernández', 'Cásseres', 'Sosa', 'Martínez', 'Bello', 'Moreno', 'Díaz', 'Savarino', 'Castillo', 'Ramírez'] },
  bra: { first: ['Alisson', 'Ederson', 'Marquinhos', 'Éder', 'Danilo', 'Alex', 'Casemiro', 'Bruno', 'Lucas', 'Raphinha', 'Gabriel', 'Richarlison', 'Pedro', 'João', 'André', 'Douglas', 'Gabriel', 'Gleison', 'Yuri', 'Matheus'], last: ['Becker', 'Moraes', 'Correa', 'Militão', 'Luiz', 'Telles', 'Santos', 'Guimarães', 'Paquetá', 'Belloli', 'Jesus', 'Magalhães', 'Gonçalves', 'Lima', 'Trindade', 'Luiz', 'Martinelli', 'Bremer', 'Alberto', 'Cunha'] },
  esp: { first: ['Unai', 'David', 'Pau', 'Dani', 'Jesús', 'Alejandro', 'Fabian', 'Mikel', 'Pedri', 'Nico', 'Joselu', 'Mikel', 'Álvaro', 'Álex', 'Marcos', 'Aymeric', 'Robin', 'Gavi', 'Ferrán', 'Sergi'], last: ['Simón', 'Raya', 'Cubarsí', 'Carvajal', 'Navas', 'Grimaldo', 'Ruiz', 'Oyarzabal', 'González', 'Williams', 'Mato', 'Merino', 'Morata', 'Baena', 'Llorente', 'Laporte', 'Le Normand', 'García', 'Torres', 'Roberto'] },
  ned: { first: ['Mark', 'Justin', 'Virgil', 'Nathan', 'Daley', 'Denzel', 'Frankie', 'Marten', 'Tijjani', 'Frenkie', 'Steven', 'Donyell', 'Memphis', 'Wout', 'Xavi', 'Noa', 'Cody', 'Ryan', 'Jurriën', 'Matthijs'], last: ['Flekken', 'Bijlow', 'Van Dijk', 'Aké', 'Blind', 'Dumfries', 'De Jong', 'De Roon', 'Reijnders', 'De Jong', 'Bergwijn', 'Malen', 'Depay', 'Weghorst', 'Simons', 'Lang', 'Gakpo', 'Gravenberch', 'Timber', 'De Ligt'] },
  jpn: { first: ['Shuichi', 'Keisuke', 'Hiroki', 'Kō', 'Yūto', 'Yukinari', 'Wataru', 'Hiroki', 'Ao', 'Takefusa', 'Ritsu', 'Takumi', 'Daichi', 'Junya', 'Kyōgo', 'Reo', 'Kōki', 'Yūki', 'Ayumu', 'Zion'], last: ['Gonda', 'Osako', 'Itakura', 'Itakura', 'Nagatomo', 'Sugawara', 'Hiroki', 'Ito', 'Tanaka', 'Kubo', 'Doan', 'Minamino', 'Kamada', 'Ito', 'Furuhashi', 'Hatate', 'Machida', 'Soma', 'Seko', 'Ogawa'] },
  fra: { first: ['Alphonse', 'Mike', 'Dayot', 'Ibrahima', 'Lucas', 'Theo', 'N\'Golo', 'Aurélien', 'Eduardo', 'Adrien', 'Antoine', 'Marcus', 'Olivier', 'Randal', 'Kingsley', 'Ousmane', 'Benoît', 'Jules', 'William', 'Ferland'], last: ['Areola', 'Maignan', 'Upamecano', 'Konaté', 'Digne', 'Hernández', 'Kanté', 'Tchouaméni', 'Camavinga', 'Rabiot', 'Griezmann', 'Thuram', 'Giroud', 'Kolo Muani', 'Coman', 'Dembélé', 'Badiashile', 'Koundé', 'Saliba', 'Mendy'] },
  ger: { first: ['Manuel', 'Marc-André', 'Antonio', 'Jonathan', 'David', 'Benjamin', 'Joshua', 'İlkay', 'Leon', 'Florian', 'Kai', 'Leroy', 'Niclas', 'Thomas', 'Chris', 'Karim', 'Youssoufa', 'Julian', 'Maximilian', 'Benedict'], last: ['Neuer', 'Ter Stegen', 'Rüdiger', 'Tah', 'Raum', 'Henrichs', 'Kimmich', 'Gündoğan', 'Goretzka', 'Wirtz', 'Havertz', 'Sané', 'Füllkrug', 'Müller', 'Führich', 'Adeyemi', 'Moukoko', 'Brandt', 'Beier', 'Hollerbach'] },
  por: { first: ['Diogo', 'Rui', 'Rúben', 'Pepe', 'Nuno', 'João', 'Bernardo', 'Bruno', 'João', 'Pedro', 'Vitinha', 'Rafael', 'Gonçalo', 'João', 'Francisco', 'Otávio', 'Danilo', 'Nélson', 'Ricardo', 'Jorge'], last: ['Costa', 'Patrício', 'Dias', 'Silva', 'Mendes', 'Cancelo', 'Silva', 'Fernandes', 'Palhinha', 'Gonçalves', 'Oliveira', 'Leão', 'Ramos', 'Félix', 'Trincão', 'Monteiro', 'Pereira', 'Semedo', 'Horta', 'Costa'] },
  eng: { first: ['Jordan', 'Aaron', 'John', 'Harry', 'Kyle', 'Luke', 'Declan', 'Jude', 'Phil', 'Mason', 'Bukayo', 'Jack', 'James', 'Marcus', 'Cole', 'Eberechi', 'Anthony', 'Kieran', 'Trent', 'Levi'], last: ['Pickford', 'Ramsdale', 'Stones', 'Maguire', 'Walker', 'Shaw', 'Rice', 'Bellingham', 'Foden', 'Mount', 'Saka', 'Grealish', 'Maddison', 'Rashford', 'Palmer', 'Eze', 'Gordon', 'Trippier', 'Alexander-Arnold', 'Colwill'] },
  ita: { first: ['Gianluigi', 'Alex', 'Giovanni', 'Alessandro', 'Leonardo', 'Giovanni', 'Nicolò', 'Lorenzo', 'Sandro', 'Marco', 'Giacomo', 'Federico', 'Federico', 'Mateo', 'Andrea', 'Ciro', 'Gianluca', 'Lorenzo', 'Domenico', 'Vincenzo'], last: ['Donnarumma', 'Meret', 'Scalvini', 'Bastoni', 'Bonucci', 'Di Lorenzo', 'Barella', 'Pellegrini', 'Tonali', 'Veratti', 'Raspadori', 'Chiesa', 'Dimarco', 'Retegui', 'Pessina', 'Immobile', 'Scamacca', 'Insigne', 'Berardi', 'Zaniolo'] },
  cro: { first: ['Dominik', 'Ivica', 'Joško', 'Dejan', 'Borna', 'Josip', 'Mateo', 'Milan', 'Mario', 'Andrej', 'Bruno', 'Ivan', 'Ivan', 'Karlo', 'Martin', 'Kristijan', 'Marko', 'Luka', 'Lovro', 'Duje'], last: ['Livaković', 'Grbić', 'Gvardiol', 'Lovren', 'Sosa', 'Juranović', 'Ivanušec', 'Badelj', 'Pašalić', 'Carrara', 'Petković', 'Perišić', 'Kramarić', 'Vida', 'Erlić', 'Jakić', 'Livaja', 'Sučić', 'Majer', 'Ćaleta-Car'] },
  nga: { first: ['Francis', 'Mads', 'William', 'Calvin', 'Bright', 'Ola', 'Alex', 'Frank', 'Samuel', 'Alhassan', 'Moses', 'Wilfred', 'Joe', 'Kelechi', 'Terem', 'Ademola', 'Taiwo', 'Cyriel', 'Paul', 'Umar'], last: ['Uzoho', 'Okoye', 'Ekong', 'Bassey', 'Osayi', 'Aina', 'Iwobi', 'Onyeka', 'Chukwueze', 'Yusuf', 'Simon', 'Ndidi', 'Aribo', 'Iheanacho', 'Moffi', 'Lookman', 'Awoniyi', 'Dessers', 'Onuachu', 'Sadiq'] },
  bel: { first: ['Koen', 'Thomas', 'Jan', 'Wout', 'Arthur', 'Zeno', 'Youri', 'Hans', 'Orel', 'Leandro', 'Romelu', 'Dodi', 'Charles', 'Johan', 'Jérémy', 'Yannick', 'Loïs', 'Michele', 'Maxim', 'Maarten'], last: ['Casteels', 'Kaminski', 'Vertonghen', 'Faes', 'Vermeeren', 'Debast', 'Tielemans', 'Vanaken', 'Mangala', 'Trossard', 'Lukaku', 'Lukebakio', 'De Ketelaere', 'Bakayoko', 'Doku', 'Carrasco', 'Openda', 'Vandevoordt', 'De Cuyper', 'Vandevoordt'] },
  den: { first: ['Kasper', 'Frederik', 'Andreas', 'Joachim', 'Jannik', 'Rasmus', 'Pierre', 'Thomas', 'Morten', 'Mathias', 'Christian', 'Mikkel', 'Andreas', 'Yussuf', 'Rasmus', 'Jonas', 'Gustav', 'Victor', 'Mads', 'Robert'], last: ['Schmeichel', 'Rønnow', 'Christensen', 'Andersen', 'Vestergaard', 'Nissen', 'Højbjerg', 'Delaney', 'Hjulmand', 'Damsgaard', 'Eriksen', 'Damsgaard', 'Skov Olsen', 'Poulsen', 'Dolberg', 'Wind', 'Isaksen', 'Kristiansen', 'ORourke', 'Skov'] },
  sui: { first: ['Yann', 'Gregor', 'Nico', 'Manuel', 'Ricardo', 'Silvan', 'Granit', 'Denis', 'Remo', 'Ardon', 'Xherdan', 'Breel', 'Haris', 'Renato', 'Fabian', 'Ruben', 'Noah', 'Michel', 'Cedric', 'Edimilson'], last: ['Sommer', 'Kobel', 'Elvedi', 'Akanji', 'Rodríguez', 'Widmer', 'Xhaka', 'Zakaria', 'Freuler', 'Jashari', 'Shaqiri', 'Embolo', 'Seferović', 'Steffen', 'Frei', 'Vargas', 'Okafor', 'Aebischer', 'Zesiger', 'Fernandes'] },
  kor: { first: ['Kim', 'Jo', 'Kim', 'Kim', 'Lee', 'Kim', 'Park', 'Jung', 'Lee', 'Son', 'Hwang', 'Hwang', 'Kang', 'Lee', 'Lee', 'Kim', 'Cho', 'Jeong', 'Kim', 'Yoon'], last: ['Seung-gyu', 'Hyeon-woo', 'Min-jae', 'Young-gwon', 'Ki-je', 'Jin-su', 'Yong-woo', 'Woo-young', 'Kang-in', 'Heung-min', 'Ui-jo', 'Hee-chan', 'In Lee', 'Jae-sung', 'Soon-min', 'Moon-hwan', 'Gue-sung', 'Woo-yeong', 'Ji-soo', 'Jong-gyu'] },
  col: { first: ['David', 'Camilo', 'Carlos', 'Yerry', 'Santiago', 'Johan', 'Juan', 'Jefferson', 'Mateus', 'James', 'Luis', 'Rafael', 'Yaser', 'Jhon', 'Luis', 'Diego', 'Jhon', 'Roger', 'Deiber', 'Jhojan'], last: ['Ospina', 'Vargas', 'Cuesta', 'Mina', 'Arias', 'Mojica', 'Cuadrado', 'Lerma', 'Uribe', 'Rodríguez', 'Díaz', 'Santos Borré', 'Asprilla', 'Arias', 'Muriel', 'Valoyes', 'Córdoba', 'Martínez', 'Caicedo', 'Torres'] },
  mex: { first: ['Guillermo', 'Carlos', 'Jesús', 'César', 'Johan', 'Gerardo', 'Héctor', 'Andrés', 'Edson', 'Luis', 'Diego', 'Sebastián', 'Alexis', 'Uriel', 'Roberto', 'Orbelín', 'Erick', 'Santiago', 'Raúl', 'Julián'], last: ['Ochoa', 'Acevedo', 'Orozco', 'Montes', 'Vásquez', 'Arteaga', 'Moreno', 'Guardado', 'Álvarez', 'Chávez', 'Lainez', 'Córdova', 'Vega', 'Antuna', 'Alvarado', 'Pineda', 'Sánchez', 'Giménez', 'Jiménez', 'Quiñones'] },
  usa: { first: ['Matt', 'Ethan', 'Chris', 'Cameron', 'Antonee', 'Sergiño', 'Weston', 'Yunus', 'Tyler', 'Gio', 'Christian', 'Ricardo', 'Brenden', 'Folarin', 'Timothy', 'Josh', 'Malik', 'Djordje', 'Auston', 'Bryan'], last: ['Turner', 'Horvath', 'Richards', 'Carter-Vickers', 'Robinson', 'Dest', 'McKennie', 'Musah', 'Adams', 'Reyna', 'Pulišić', 'Pepi', 'Aaronson', 'Balogun', 'Weah', 'Sargent', 'Tillman', 'Mihailović', 'Trusty', 'Reynolds'] },
  crc: { first: ['Keylor', 'Pablo', 'Francisco', 'Kendall', 'Juan', 'Bryan', 'Celso', 'Yeltsin', 'Roan', 'Orlando', 'Jewison', 'Álvaro', 'José', 'Gerson', 'Randall', 'Carlos', 'Ariel', 'Brandon', 'Jefry', 'Ian'], last: ['Navas', 'Sequeira', 'Calvo', 'Waston', 'Pablo', 'Oviedo', 'Borges', 'Tejeda', 'Wilson', 'Galindo', 'Bennette', 'Zamora', 'Cordoba', 'Torres', 'Leal', 'Martínez', 'Rodríguez', 'Aguilera', 'Valverde', 'Lawrence'] },
  can: { first: ['Milan', 'Dayne', 'Alistair', 'Steven', 'Alphonso', 'Richie', 'Sam', 'Stephen', 'Ismaël', 'Jonathan', 'Tajon', 'Cyle', 'Lucas', 'Charles', 'David', 'Iké', 'Junior', 'Kyle', 'Jacob', 'Liam'], last: ['Borjan', 'St. Clair', 'Johnston', 'Vitoria', 'Davies', 'Laryea', 'Adekugbe', 'Eustaquio', 'Koné', 'David', 'Buchanan', 'Larin', 'Cavallini', 'Miller', 'Hoilett', 'Ugbo', 'Millar', 'Hiebert', 'Waterman', 'Fraser'] },
  ecu: { first: ['Hernán', 'Moises', 'Pervis', 'Félix', 'Pieró', 'William', 'João', 'Kevin', 'Alan', 'Ángel', 'Enner', 'Jhojan', 'José', 'Jeremy', 'Gonzalo', 'Marlon', 'Andy', 'Leonardo', 'Óscar', 'Romario'], last: ['Galíndez', 'Ramírez', 'Estupiñán', 'Torres', 'Hincapié', 'Pacho', 'Ortiz', 'Rodrigues', 'Minda', 'Mena', 'Valencia', 'Julio', 'Cifuentes', 'Sarmiento', 'Plata', 'Prestado', 'Caicedo', 'Realpe', 'Zambrano', 'Ibarra'] },
  sen: { first: ['Édouard', 'Boulaye', 'Kalidou', 'Abdou', 'Pape', 'Abdou', 'Idrissa', 'Cheikhou', 'Nampalys', 'Pathé', 'Sadio', 'Ismaila', 'Nicolas', 'Boulaye', 'Moussa', 'Krépin', 'Mamadou', 'Ibrahima', 'Abdoulaye', 'Formose'], last: ['Mendy', 'Dia', 'Koulibaly', 'Diallo', 'Gueye', 'Diallo', 'Gueye', 'Kouyaté', 'Mendy', 'Ciss', 'Mané', 'Sarr', 'Jackson', 'Dia', 'Niakhaté', 'Sow', 'Seck', 'Sarr', 'Diao', 'Mendy'] },
  aus: { first: ['Mathew', 'Joe', 'Harry', 'Cameron', 'Kye', 'Aziz', 'Riley', 'Jackson', 'Aiden', 'Connor', 'Martin', 'Craig', 'Jamie', 'Adam', 'Marco', 'Samuel', 'Garang', 'Mitch', 'Jason', 'Thomas'], last: ['Ryan', 'Gauci', 'Souttar', 'Burgess', 'Rowles', 'Behich', 'McGree', 'Irvine', 'O\'Neill', 'Metcalfe', 'Boyle', 'Goodwin', 'Maclaren', 'Taggart', 'Tilio', 'Silvera', 'Kuol', 'Duke', 'Cummings', 'Deng'] },
  alg: { first: ['Anthony', 'Allan', 'Aïssa', 'Ramy', 'Rayan', 'Yanis', 'Ismaël', 'Sofiane', 'Farès', 'Adem', 'Yacine', 'Houssem', 'Rachid', 'Riyad', 'Islam', 'Saïd', 'Mohamed', 'Youcef', 'Bilal', 'Rafik'], last: ['Mandro', 'Aït-Nouri', 'Bensebaïni', 'Bensebaïni', 'Aït-Nouri', 'Toumi', 'Bennacer', 'Feghouli', 'Chaïbi', 'Zorgane', 'Mahrez', 'Aouar', 'Ghezzal', 'Mahrez', 'Slimani', 'Benrahma', 'Bounedjah', 'Belaïli', 'Djebbari', 'Guitane'] },
  civ: { first: ['Badra', 'Yahia', 'Evan', 'Willy', 'Hassan', 'Odilon', 'Franck', 'Seko', 'Hamed', 'Jean', 'Nicolas', 'Jérémie', 'Simon', 'Sébastien', 'Jonathan', 'Karim', 'Cédric', 'Christian', 'Maxwel', 'Vakoun'], last: ['Sangaré', 'Fofana', 'Kouamé', 'Boly', 'Doumbouya', 'Kossounou', 'Kessié', 'Fofana', 'Traorè', 'Séri', 'Pépé', 'Boga', 'Adingra', 'Haller', 'Bamba', 'Konaté', 'Doumbia', 'Kouamé', 'Gradel', 'Bayo'] },
  cmr: { first: ['André', 'Simon', 'Kévin', 'Nicolas', 'Nouhou', 'Darlin', 'Jean', 'Frank', 'Samuel', 'Zambo', 'Vivien', 'Moumi', 'Christian', 'Karl', 'Vincent', 'Bryan', 'Leonard', 'Fabrice', 'Yvan', 'Gaël'], last: ['Onana', 'Ngapandouetnbu', 'Nkoudou', 'Nkoulou', 'Tolo', 'Yongwa', 'Mbaizo', 'Zambo', 'Oum Gouet', 'Anguissa', 'Ngana', 'Ngamaleu', 'Bassogog', 'Toko Ekambi', 'Aboubakar', 'Mbeumo', 'Nkoudou', 'Zeh', 'Kemen', 'Mandjeck'] },
  egy: { first: ['Mohamed', 'Mohamed', 'Ahmed', 'Mohamed', 'Ali', 'Mahmoud', 'Mohamed', 'Hamdy', 'Emam', 'Omar', 'Zizo', 'Hussein', 'Mostafa', 'Ramadan', 'Marwan', 'Ahmed', 'Ibrahim', 'Amr', 'Shikabala', 'Kahraba'], last: ['El Shenawy', 'Abou Gabal', 'Héggy', 'El Shenawy', 'Eid', 'El Wensh', 'Elneny', 'Fathy', 'Klaus', 'Kamar', 'Zizo', 'El Shahat', 'Mohamed', 'Sobhi', 'Hamdy', 'Fathi', 'Adel', 'Khattab', 'Shoaib', 'Mohamed'] },
  par: { first: ['Carlos', 'Antony', 'Gustavo', 'Júnior', 'Ramón', 'Alberto', 'Omar', 'Diego', 'Richard', 'Ángel', 'Rafael', 'Matías', 'Julio', 'Mathías', 'Alejandro', 'Damián', 'Alfredo', 'Hugo', 'Carlos', 'Willian'], last: ['Coronel', 'Silva', 'Caballero', 'Giménez', 'Morales', 'Espínola', 'Alderete', 'Gómez', 'Ortiz', 'Romero', 'Villalba', 'Rojas', 'Patiño', 'González', 'Mendoza', 'Bobadilla', 'Palacios', 'Martínez', 'González', 'Rolón'] },
  per: { first: ['Pedro', 'Carlos', 'Luis', 'Anderson', 'Aldo', 'Marcos', 'Yoshimar', 'Renato', 'Sergio', 'Wilder', 'André', 'Edison', 'Christian', 'Paolo', 'Bryan', 'Alex', 'Jean', 'José', 'Jhilmar', 'Carlos'], last: ['Gallese', 'Cáceda', 'Abram', 'Santamaría', 'Corzo', 'López', 'Yotún', 'Tapia', 'Peña', 'Cartagena', 'Carrillo', 'Flores', 'Cueva', 'Guerrero', 'Gonzáles', 'Valera', 'Reynolds', 'Rivera', 'Valles', 'Zambrano'] },
  bol: { first: ['Carlos', 'Guillermo', 'Luis', 'Jairo', 'Diego', 'José', 'Luis', 'Fernando', 'Boris', 'Henry', 'Carmelo', 'César', 'Ramiro', 'Bruno', 'Jaume', 'Marcelo', 'Jorge', 'Luis', 'Rodrigo', 'Ronald'], last: ['Lampe', 'Viscarra', 'Haquín', 'Quinteros', 'Bejarano', 'Sagredo', 'Acevedo', 'Salinas', 'Céspedes', 'Vaca', 'Chávez', 'Martins', 'Villarroel', 'Miranda', 'Cuéllar', 'Moreno', 'Fernández', 'Algarañaz', 'Cabrera', 'Castro'] },
  pan: { first: ['Luis', 'José', 'Fidel', 'Ismael', 'Michael', 'Eric', 'Adalberto', 'Cristian', 'Aníbal', 'Freddy', 'Alberto', 'Yoel', 'Edgar', 'Rolando', 'Abdiel', 'Aziel', 'Yamir', 'Orlando', 'Angel', 'Jorman'], last: ['Mejía', 'Calderón', 'Escobar', 'Díaz', 'Murillo', 'González', 'Carrillo', 'Gutiérrez', 'Godoy', 'Gondola', 'Quintero', 'Medina', 'Yanís', 'Botello', 'Ayarza', 'Moreno', 'Mora', 'Valderrama', 'Ovalle', 'Aguilar'] },
  tun: { first: ['Bechir', 'Mouez', 'Montassar', 'Dylan', 'Lewi', 'Ali', 'Mohamed', 'Aïssa', 'Ferjani', 'Abdou', 'Youssef', 'Ellyes', 'Naim', 'Wahbi', 'Saïd', 'Seifallah', 'Firas', 'Taha', 'Haythem', 'Bassem'], last: ['Said', 'Hassen', 'Talbi', 'Bronn', 'Skhiri', 'Meriah', 'Sliti', 'Ltaïef', 'Sassi', 'Camara', 'Msakni', 'Skhiri', 'Sliti', 'Khazri', 'Ben Romdhane', 'Louni', 'Chaouat', 'Khenissi', 'Jouini', 'Kokbi'] },
  mlt: { first: ['Ismael', 'Aboubacar', 'Sikou', 'Boubakar', 'Moussa', 'Amadou', 'Aliou', 'Hamari', 'Yves', 'Bissakou', 'Diadie', 'Yves', 'Lassine', 'Adama', 'Koke', 'Sidy', 'Cheick', 'Ibrahima', 'Lassana', 'Youssouf'], last: ['Diallo', 'Douvilla', 'Niakaté', 'Belem', 'Fofana', 'Dembélé', 'Traoré', 'Traoré', 'Bissouma', 'Dramé', 'Samassékou', 'Sissoko', 'Sinayoko', 'Traoré', 'Guindo', 'Sarr', 'Doumbia', 'Koné', 'Sissoko', 'Coulibaly'] },
  zaf: { first: ['Ronwen', 'Veli', 'Nyiko', 'Sanele', 'Mothobi', 'Teboho', 'Yusuf', 'Kagisho', 'Themba', 'Lyle', 'Percy', 'Evidence', 'Monnapule', 'Pule', 'Bongokuhle', 'Kgaogelo', 'Kobamelo', 'Thapelo', 'Rivaldo', 'Lyle'], last: ['Williams', 'Dlamini', 'Mobbie', 'Hlanti', 'Mvala', 'Mokoena', 'Roussow', 'Dlamini', 'Zwane', 'Foster', 'Tau', 'Makgopa', 'Saleng', 'Modisane', 'Hlongwane', 'Chauke', 'Kodisang', 'Morena', 'Coetzee', 'Lake'] },
  irq: { first: ['Jalal', 'Fahad', 'Ali', 'Saad', 'Zaid', 'Alaa', 'Amir', 'Osama', 'Ibrahim', 'Safaa', 'Mohammed', 'Hussein', 'Ahmed', 'Aymen', 'Louay', 'Ali', 'Ahmad', 'Youssef', 'Karrar', 'Mohanned'], last: ['Hassan', 'Bari', 'Adnan', 'Natik', 'Qasim', 'Mhawi', 'Al-Ammari', 'Rashid', 'Bayesh', 'Hadi', 'Ali', 'Lazim', 'Yassar', 'Hussein', 'Taj', 'Al-Dulaimi', 'Yaseen', 'Ayed', 'Nabeel', 'Ali'] },
  pol: { first: ['Wojciech', 'Bartłomiej', 'Paweł', 'Mateusz', 'Jakub', 'Bartosz', 'Michał', 'Krzysztof', 'Pirło', 'Sebastian', 'Mateusz', 'Jakub', 'Oliver', 'Robert', 'Karol', 'Adam', 'Michał', 'Kamil', 'Nicola', 'Kacper'], last: ['Szczęsny', 'Piątkowski', 'Bochniewicz', 'Wieteska', 'Kiwior', 'Salamon', 'Kędziora', 'Sowa', 'Mrozik', 'Szymański', 'Skóraś', 'Błaszczykowski', 'Rok', 'Lewandowski', 'Świderski', 'Buksa', 'Karbownik', 'Grosicki', 'Zalewski', 'Tobiasz'] },
  srb: { first: ['Vanja', 'Predrag', 'Strahinja', 'Nikola', 'Miloš', 'Srđan', 'Saša', 'Sergej', 'Filip', 'Nemanja', 'Dušan', 'Luka', 'Andrija', 'Aleksandar', 'Petar', 'Lazar', 'Stefan', 'Nemanja', 'Veljko', 'Marko'], last: ['Milinković-Savić', 'Rajković', 'Pavlović', 'Milenković', 'Veljković', 'Babić', 'Maksimović', 'Milinković-Savić', 'Mladenović', 'Maksimović', 'Tadić', 'Ilić', 'Živković', 'Mitrović', 'Mitrović', 'Milošević', 'Gajić', 'Radonjić', 'Birmančević', 'Grujić'] },
  swe: { first: ['Robin', 'Viktor', 'Filip', 'Victor', 'Ludvig', 'Emil', 'Albin', 'Jens', 'Mattias', 'Samuel', 'Hugo', 'Niclas', 'Marcus', 'Pontus', 'Daniel', 'Alexander', 'Dejan', 'Mikael', 'Joel', 'Jesper'], last: ['Olsen', 'Johansson', 'Helander', 'Lindelöf', 'Augustinsson', 'Krafth', 'Ekdal', 'Sjöberg', 'Svanberg', 'Gustafson', 'Larsson', 'Eliasson', 'Berg', 'Almqvist', 'Sundgren', 'Isak', 'Kulusevski', 'Ishak', 'Asoro', 'Karlström'] },
  ukr: { first: ['Andriy', 'Heorhiy', 'Mykola', 'Illya', 'Oleksandr', 'Vitaliy', 'Taras', 'Viktor', 'Ruslan', 'Oleksandr', 'Viktor', 'Mykola', 'Danylo', 'Mykola', 'Oleksandr', 'Roman', 'Yukhym', 'Nazariy', 'Andriy', 'Denys'], last: ['Lunin', 'Trubin', 'Matviyenko', 'Zabarnyi', 'Tymchyk', 'Mykolenko', 'Stepanenko', 'Tsygankov', 'Malinovskyi', 'Zinchenko', 'Kovalenko', 'Shaparenko', 'Sikan', 'Sudakov', 'Pikhalyonok', 'Yaremchuk', 'Konoplya', 'Rusyn', 'Yarmolenko', 'Popov'] },
  irn: { first: ['Alireza', 'Amir', 'Shoja', 'Majid', 'Mohammad', 'Sadegh', 'Rouzbeh', 'Ahmad', 'Saeid', 'Javad', 'Ehsan', 'Saman', 'Alireza', 'Ali', 'Vahid', 'Sardar', 'Karim', 'Shahriar', 'Mehdi', 'Allahyar'], last: ['Beiranvand', 'Abedzadeh', 'Esmaili', 'Hosseini', 'Moharrami', 'Moharrami', 'Pargo', 'Taj', 'Ezzatollahi', 'Hosseinnejad', 'Hajsafi', 'Sadeghi', 'Jahanbakhsh', 'Gholizadeh', 'Amiri', 'Azmoun', 'Ansari', 'Taremi', 'Sayyadmanesh', 'Sadeghi'] },
  sau: { first: ['Mohammed', 'Nawaf', 'Hassan', 'Ziyad', 'Ali', 'Sultan', 'Saud', 'Ali', 'Mohamed', 'Abdulellah', 'Hattan', 'Nasser', 'Salman', 'Firas', 'Saleh', 'Abdulrahman', 'Ayman', 'Abdulaziz', 'Rayan', 'Turki'], last: ['Al-Owais', 'Al-Aqidi', 'Al-Tambakti', 'Al-Maliki', 'Al-Bulayhi', 'Al-Ghannam', 'Abdulhamid', 'Hassan', 'Kanno', 'Al-Malki', 'Bahebri', 'Al-Dawsari', 'Al-Faraj', 'Al-Muwallad', 'Al-Shehri', 'Garib', 'Yahya', 'Ghareeb', 'Hamed', 'Al-Ammar'] },
  qat: { first: ['Meshaal', 'Saud', 'Tarek', 'Bassam', 'Homam', 'Khaled', 'Boualem', 'Abdulaziz', 'Ibrahim', 'Abdullah', 'Ali', 'Almoez', 'Hassan', 'Ismaeel', 'Mohamed', 'Naif', 'Musaab', 'Ali', 'Ahmed', 'Yousef'], last: ['Barsham', 'Al-Wadi', 'Salman', 'Hisham', 'Al-Amin', 'Shallal', 'Khoukhi', 'Ahmed', 'Moustafa', 'Asiri', 'Mufa', 'Ali', 'Haydos', 'Fadlallah', 'Al-Breik', 'Al-Hadhrami', 'Khader', 'Sayed', 'Khedr', 'Al-Sulaiti'] },
  jrd: { first: ['Ahmad', 'Moaaz', 'Yazan', 'Ahmad', 'Tareq', 'Saeed', 'Omar', 'Hussam', 'Mohanad', 'Fadi', 'Ali', 'Musa', 'Hamza', 'Mousa', 'Anas', 'Noor', 'Baha', 'Yousef', 'Ibrahim', 'Yazan'], last: ['Zoubi', 'Abu Laiel', 'Al-Arab', 'Helleh', 'Khattab', 'Al-Rawabdeh', 'Hanzallah', 'Abu Dahab', 'Khairullah', 'Ratrout', 'Nashmi', 'Al-Tamari', 'Al-Naimat', 'Al-Souliman', 'Hammad', 'Abu Salem', 'Jamous', 'Rawashdeh', 'Saadeh', 'Al-Mousa'] },
}

const clubBanks: Record<string, string[]> = {
  arg: ['River Plate', 'Boca Juniors', 'Inter Miami', 'Atlético Madrid', 'Benfica', 'PSG', 'Tottenham', 'Liverpool', 'Manchester City', 'Villarreal', 'Real Betis', 'Fiorentina', 'Napoli', 'AC Milan', 'Flamengo'],
  uru: ['Nacional', 'Peñarol', 'Real Madrid', 'Liverpool', 'Napoli', 'Flamengo', 'Palmeiras', 'Girona', 'São Paulo', 'Cruz Azul', 'Atlético Mineiro', 'Bahia', 'Fluminense', 'Vélez', 'Inter Miami'],
  chi: ['Colo-Colo', 'Universidad de Chile', 'Udinese', 'Barcelona', 'Flamengo', 'Monterrey', 'Independiente', 'Palmeiras', 'Vasco', 'Milan', 'Middlesbrough', 'Santos', 'Club Brugge', 'Atlético Mineiro', 'River Plate'],
  ven: ['Deportivo Táchira', 'Caracas', 'Pachuca', 'Inter Miami', 'Gremio', 'Monterrey', 'New York City', 'Villarreal', 'Santos', 'Palmeiras', 'São Paulo', 'Mineros', 'Metropolitanos', 'Porto', 'Rayo Vallecano'],
  bra: ['Flamengo', 'Palmeiras', 'Santos', 'São Paulo', 'Real Madrid', 'Liverpool', 'Manchester City', 'Arsenal', 'Barcelona', 'AC Milan', 'Juventus', 'Manchester United', 'Paris Saint-Germain', 'Bayern Munich', 'Porto'],
  esp: ['Barcelona', 'Real Madrid', 'Atlético Madrid', 'Manchester City', 'Arsenal', 'Real Sociedad', 'Athletic Bilbao', 'Villarreal', 'Girona', 'Betis', 'Sevilla', 'Valencia', 'Bayern Munich', 'Paris Saint-Germain', 'Chelsea'],
  ned: ['Ajax', 'PSV', 'Feyenoord', 'Liverpool', 'Manchester City', 'Barcelona', 'Bayern Munich', 'Borussia Dortmund', 'Arsenal', 'RB Leipzig', 'Atlético Madrid', 'Inter Milan', 'AC Milan', 'Juventus', 'Real Madrid'],
  jpn: ['Kashima Antlers', 'Urawa Reds', 'Kawasaki Frontale', 'Celtic', 'Arsenal', 'Liverpool', 'Real Sociedad', 'Freiburg', 'Lazio', 'Benfica', 'Sporting', 'Bochum', 'Stade Reims', 'Lyon', 'Monaco'],
  fra: ['Paris Saint-Germain', 'Real Madrid', 'Arsenal', 'Chelsea', 'Liverpool', 'Manchester United', 'Bayern Munich', 'Milan', 'Barcelona', 'Juventus', 'Borussia Dortmund', 'Monaco', 'Lyon', 'Marseille', 'Inter Milan'],
  ger: ['Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Bayer Leverkusen', 'Arsenal', 'Real Madrid', 'Barcelona', 'Manchester City', 'Liverpool', 'Chelsea', 'Eintracht Frankfurt', 'VfB Stuttgart', 'Borussia Mönchengladbach', 'TSG Hoffenheim', 'Werder Bremen'],
  por: ['Sporting', 'Benfica', 'Porto', 'Manchester City', 'Manchester United', 'Paris Saint-Germain', 'Real Madrid', 'Barcelona', 'Liverpool', 'Arsenal', 'Chelsea', 'AC Milan', 'Bayern Munich', 'Borussia Dortmund', 'Wolves'],
  eng: ['Manchester City', 'Arsenal', 'Liverpool', 'Chelsea', 'Manchester United', 'Tottenham', 'Newcastle', 'Aston Villa', 'Real Madrid', 'Bayern Munich', 'Borussia Dortmund', 'AC Milan', 'Paris Saint-Germain', 'Barcelona', 'Brighton'],
  ita: ['Juventus', 'AC Milan', 'Inter Milan', 'Paris Saint-Germain', 'Napoli', 'Roma', 'Lazio', 'Fiorentina', 'Atalanta', 'Bologna', 'Torino', 'Arsenal', 'Manchester United', 'Chelsea', 'Tottenham'],
  cro: ['Dinamo Zagreb', 'Hajduk Split', 'RB Leipzig', 'Real Madrid', 'Manchester City', 'Wolfsburg', 'AC Milan', 'Tottenham', 'Benfica', 'Ajax', 'VfB Stuttgart', 'Union Berlin', 'Atalanta', 'Fiorentina', 'Bayer Leverkusen'],
  nga: ['Napoli', 'Galatasaray', 'AC Milan', 'Atalanta', 'Fulham', 'Leicester', 'Southampton', 'Watford', 'Porto', 'Fiorentina', 'Cremonese', 'Udinese', 'Salernitana', 'Nottingham Forest', 'Everton'],
  bel: ['Manchester City', 'Arsenal', 'Napoli', 'Leicester', 'RB Leipzig', 'AC Milan', 'Wolves', 'Aston Villa', 'Sevilla', 'PSV', 'Barcelona', 'Everton', 'Al-Shabab', 'Cercle Brugge', 'Club Brugge'],
  den: ['Manchester United', 'Tottenham', 'Copenhagen', 'Barcelona', 'AC Milan', 'Sporting', 'Eintracht Frankfurt', 'Brentford', 'Roma', 'Napoli', 'Atalanta', 'Galatasaray', 'Villarreal', 'Sevilla', 'Real Betis'],
  sui: ['Inter Milan', 'Manchester City', 'Borussia Dortmund', 'Bayern Munich', 'Stuttgart', 'Leverkusen', 'Basel', 'Young Boys', 'Lyon', 'Monaco', 'Nice', 'Torino', 'Bologna', 'Augsburg', 'Mainz'],
  kor: ['Tottenham', 'Bayern Munich', 'Paris Saint-Germain', 'Wolves', 'Celtic', 'Midtjylland', 'Jeonbuk', 'Ulsan', 'Gimcheon', 'Maidstone', 'Brentford', 'Swansea', 'Kaiserslautern', 'Norwich', 'Stoke City'],
  col: ['Liverpool', 'Aston Villa', 'Palmeiras', 'Rayo Vallecano', 'São Paulo', 'Flamengo', 'Inter Miami', 'Juventus', 'Watford', 'Crystal Palace', 'Gremio', 'Santos', 'Monterrey', 'Racing Club', 'Boca Juniors'],
  mex: ['Fulham', 'West Ham', 'Feyenoord', 'PSV', 'Monterrey', 'Club América', 'Chivas', 'Tigres', 'Cruz Azul', 'Pumas', 'Real Betis', 'Porto', 'Wolves', 'Bournemouth', 'Ajax'],
  usa: ['AC Milan', 'Juventus', 'Borussia Dortmund', 'Chelsea', 'PSV', 'Monaco', 'Fulham', 'Leeds', 'Norwich', 'Antwerp', 'Lyon', 'Rennes', 'Marseille', 'New England', 'LAFC'],
  crc: ['Paris Saint-Germain', 'Saprissa', 'Alajuelense', 'Herediano', 'Cartaginés', 'Cincinnati', 'LA Galaxy', 'New England', 'Santos', 'Boca Juniors', 'Racing', 'Independiente', 'Vélez', 'Talleres', 'Estudiantes'],
  can: ['Bayern Munich', 'Inter Miami', 'Club Brugge', 'Porto', 'Celtic', 'Mallorca', 'Watford', 'LAFC', 'Toronto', 'CF Montréal', 'Vancouver', 'Lille', 'Reading', 'Birmingham', 'Lens'],
  ecu: ['Chelsea', 'Bayer Leverkusen', 'Brighton', 'Paris Saint-Germain', 'Fiorentina', 'Rennes', 'Villarreal', 'Independiente', 'São Paulo', 'Flamengo', 'LDU Quito', 'Barcelona SC', 'Emelec', 'Del Valle', 'Santos'],
  sen: ['Chelsea', 'Liverpool', 'Marseille', 'Tottenham', 'Leicester', 'Everton', 'Nottingham Forest', 'Crystal Palace', 'Metz', 'Strasbourg', 'Marseille', 'Lorient', 'Rennes', 'Nice', 'Mónaco'],
  aus: ['Arsenal', 'Middlesbrough', 'Celtic', 'Porto', 'Hearts', 'St. Johnstone', 'St. Mirren', 'Melbourne City', 'Sydney', 'Western Sydney', 'Adelaide', 'Brisbane', 'Central Coast', 'Newcastle Jets', 'Perth'],
  alg: ['Manchester City', 'Nice', 'Roma', 'Galatasaray', 'Lyon', 'Lille', 'Marseille', 'Rennes', 'Bordeaux', 'Nantes', 'Toulouse', 'Clermont', 'Angers', 'Strasbourg', 'Reims'],
  civ: ['Borussia Dortmund', 'Brighton', 'Nottingham Forest', 'Eintracht Frankfurt', 'Fiorentina', 'Al-Ahli', 'Trabbzonspor', 'Lens', 'Marseille', 'Basel', 'Maccabi Haifa', 'Sassuolo', 'Salernitana', 'Empoli', 'Lecce'],
  cmr: ['Inter Milan', 'Napoli', 'Galatasaray', 'Brentford', 'Manchester United', 'Lyon', 'Rennes', 'Marseille', 'Leganés', 'Lens', 'Nantes', 'Montpellier', 'Clermont', 'Bristol City', 'Strasbourg'],
  egy: ['Liverpool', 'Arsenal', 'Galatasaray', 'Lyon', 'Lausanne', 'Al Ahly', 'Zamalek', 'Pyramids', 'Future', 'FC Midtjylland', 'St. Gallen', 'Viktoria Plzeň', 'Panathinaikos', 'PAOK', 'Olympiacos'],
  par: ['Newcastle', 'Boca Juniors', 'Palmeiras', 'Flamengo', 'São Paulo', 'Corinthians', 'Santos', 'Cruzeiro', 'Libertad', 'Cerro Porteño', 'Olimpia', 'Guaraní', 'Nacional', 'River Plate', 'Racing'],
  per: ['Orlando City', 'Cienciano', 'Alianza Lima', 'Universitario', 'Sporting Cristal', 'Melgar', 'Cusco', 'Flamengo', 'Palmeiras', 'Boca Juniors', 'River Plate', 'Rayo Vallecano', 'Girona', 'Mallorca', 'Cadiz'],
  bol: ['Always Ready', 'Bolívar', 'The Strongest', 'Wilstermann', 'Oriente Petrolero', 'Real Potosí', 'San José', 'Aurora', 'Blooming', 'Guabirá', 'Nacional Potosí', 'Royal Pari', 'Santa Cruz', 'Palmeiras', 'São Paulo'],
  pan: ['Pumas', 'Antequera', 'Cartaginés', 'Herediano', 'Saprissa', 'Árabe Unido', 'Tauro', 'Plaza Amador', 'Independiente', 'CAI', 'Sporting SM', 'Universitario', 'Potros del Este', 'Veraguas', 'Alianza'],
  tun: ['Al Ahly', 'Zamalek', 'Pyramids', 'Esperance', 'Étoile du Sahel', 'Club Africain', 'Sfaxien', 'Monastir', 'Lyon', 'Marseille', 'Nîmes', 'Angers', 'Troyes', 'Wydad', 'Raja'],
  mlt: ['Troyes', 'Lens', 'Strasbourg', 'Nantes', 'Metz', 'Montpellier', 'Clermont', 'Ajaccio', 'Brest', 'Auxerre', 'Bordeaux', 'Niort', 'Quevilly', 'Wydad', 'Raja'],
  zaf: ['Mamelodi Sundowns', 'Orlando Pirates', 'Kaizer Chiefs', 'SuperSport', 'Bournemouth', 'Burnley', 'Al Nassr', 'Al Taawoun', 'Peterborough', 'Marbella', 'Cape Town City', 'Stellenbosch', 'Richards Bay', 'AmaZulu', 'Sekhukhune'],
  irq: ['Al-Quwa Al-Jawiya', 'Al-Shorta', 'Al-Zawraa', 'Air Force Club', 'Al-Najaf', 'Naft Al-Wasat', 'Al-Karkh', 'Erbil', 'Duhok', 'Al-Minaa', 'Al-Talaba', 'Karbala', 'Naft Maysan', 'Al-Hudood', 'Al-Qasim'],
  pol: ['Barcelona', 'Arsenal', 'Napoli', 'Juventus', 'Roma', 'Lazio', 'Empoli', 'Spezia', 'Lech Poznań', 'Legia Warsaw', 'Raków', 'Pogoń', 'Lechia', 'Wisła Kraków', 'Śląsk'],
  srb: ['Juventus', 'AC Milan', 'Fenerbahçe', 'Al Hilal', 'Tottenham', 'Fulham', 'Cagliari', 'Torino', 'Red Star', 'Partizan', 'TSC', 'Čukarički', 'Vojvodina', 'Mladost', 'Napredak'],
  swe: ['Newcastle', 'Manchester United', 'Sporting', 'Celta Vigo', 'Coventry', 'Malmö', 'AIK', 'Djurgården', 'Hammarby', 'IFK Göteborg', 'Norrköping', 'Elfsborg', 'Häcken', 'Sirius', 'Kalmar'],
  ukr: ['Real Madrid', 'Chelsea', 'Arsenal', 'Benfica', 'Girona', 'Bournemouth', 'Everton', 'Dynamo Kyiv', 'Shakhtar', 'Dnipro', 'Zorya', 'Kolos', 'Vorskla', 'Oleksandriya', 'Metalist'],
  irn: ['Porto', 'Inter Milan', 'Roma', 'Feyenoord', 'Brentford', 'AEK Athens', 'Sepahan', 'Persepolis', 'Esteghlal', 'Tractor', 'Gol Gohar', 'Foolad', 'Aluminium', 'Malavan', 'Sanat Naft'],
  sau: ['Al Hilal', 'Al Nassr', 'Al Ittihad', 'Al Ahli', 'Al Shabab', 'Al Fateh', 'Al Taawoun', 'Al Raed', 'Al Wehda', 'Al Khaleej', 'Al Adalah', 'Al Batin', 'Abha', 'Damac', 'Al Okhdood'],
  qat: ['Al Sadd', 'Al Duhail', 'Al Rayyan', 'Al Wakrah', 'Al Arabi', 'Qatar SC', 'Umm Salal', 'Al Ahli', 'Al Shamal', 'Al Mesaimeer', 'Al Kharaitiyat', 'Al Sailiya', 'Muaither', 'Lusail', 'Al Markhiya'],
  jrd: ['Al Wehdat', 'Al Faisaly', 'Al Jazeera', 'Shabab Al-Ordon', 'Al Ahli', 'Al Ramtha', 'Al Salt', 'Maan', 'Sahab', 'Al Sareeh', 'Al Hussein', 'Al Buqaa', 'Al Karma', 'Ittihad Al-Zarqa', 'Al Yarmouk'],
}

const COUNTRY_NAMES: Record<string, string> = {
  arg: 'Argentina', uru: 'Uruguay', chi: 'Chile', ven: 'Venezuela',
  bra: 'Brazil', esp: 'Spain', ned: 'Netherlands', jpn: 'Japan',
  fra: 'France', ger: 'Germany', por: 'Portugal', eng: 'England',
  ita: 'Italy', cro: 'Croatia', nga: 'Nigeria', bel: 'Belgium',
  den: 'Denmark', sui: 'Switzerland', kor: 'South Korea', col: 'Colombia',
  mex: 'Mexico', usa: 'United States', crc: 'Costa Rica', can: 'Canada',
  ecu: 'Ecuador', sen: 'Senegal', aus: 'Australia', alg: 'Algeria',
  civ: 'Côte d\'Ivoire', cmr: 'Cameroon', egy: 'Egypt',
  par: 'Paraguay', per: 'Peru', bol: 'Bolivia', pan: 'Panama',
  tun: 'Tunisia', mlt: 'Mali', zaf: 'South Africa', irq: 'Iraq',
  pol: 'Poland', srb: 'Serbia', swe: 'Sweden', ukr: 'Ukraine',
  irn: 'Iran', sau: 'Saudi Arabia', qat: 'Qatar', jrd: 'Jordan',
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function generateSquadForTeam(teamId: string, existingPlayers: Player[]): Player[] {
  const names = nameBanks[teamId]
  const clubs = clubBanks[teamId]
  const country = COUNTRY_NAMES[teamId] || 'Unknown'
  const squad: Player[] = []
  const usedIds = new Set<string>()
  const existing = existingPlayers.filter(p => p.teamId === teamId)
  const usedNames = new Set(existing.map(p => p.name))

  existing.forEach(p => { usedIds.add(p.id) })
  squad.push(...existing)

  const needed = { GK: 3, DF: 8, MF: 6, FW: 6 }
  const positionCount: Record<string, number> = { GK: existing.filter(p => p.position === 'GK').length, DF: existing.filter(p => p.position === 'DF').length, MF: existing.filter(p => p.position === 'MF').length, FW: existing.filter(p => p.position === 'FW').length }

  const positions: ('GK' | 'DF' | 'MF' | 'FW')[] = ['GK', 'DF', 'MF', 'FW']
  let fillIdx = 0

  for (const pos of positions) {
    while (positionCount[pos] < needed[pos]) {
      const fi = fillIdx % names.first.length
      const li = fillIdx % names.last.length
      const firstName = names.first[fi]
      const lastName = names.last[(fillIdx + Math.floor(fillIdx / names.last.length)) % names.last.length]
      const fullName = `${firstName} ${lastName}`
      fillIdx++

      if (usedNames.has(fullName)) continue
      usedNames.add(fullName)

      const id = `${teamId}-${pos.toLowerCase()}${positionCount[pos] + 1}`
      if (usedIds.has(id)) continue
      usedIds.add(id)

      const club = clubs[fillIdx % clubs.length]
      const age = 21 + (fillIdx % 15)

      squad.push({
        id,
        name: fullName,
        position: pos,
        number: squad.length + 1,
        age,
        club,
        nationality: country,
        teamId,
        imageUrl: '',
        role: 'substitute',
        goals: 0,
        appearances: 0,
        assists: 0,
      })
      positionCount[pos]++
    }
  }

  return squad
}

export const teamSquads: Record<string, Squad> = {}

const teamIds = Object.keys(COUNTRY_NAMES)
for (const teamId of teamIds) {
  const squadPlayers = generateSquadForTeam(teamId, players)
  teamSquads[teamId] = { teamId, players: squadPlayers }
}

const positions = ['GK', 'DF', 'MF', 'FW'] as const
export type PositionLabel = (typeof positions)[number]
export const positionLabels: Record<PositionLabel, string> = {
  GK: 'Goalkeepers',
  DF: 'Defenders',
  MF: 'Midfielders',
  FW: 'Forwards',
}
