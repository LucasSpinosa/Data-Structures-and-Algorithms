#include <bits/stdc++.h>

int main(){
	int array[] = {1, 5, 10, 20, 50, 100, 500};
	int procurado = 50;
	
	//Busca Linear
	for(int i = 0; i < 7; i++){
		if(array[i] == 50){
			cout << "Encontrado!" << '\n';
		}
	}
	cout << "Não encontrado." << '\n';
	
	return 0;
}