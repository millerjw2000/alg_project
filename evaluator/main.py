from tokenizer import *
from parser import *
from evaluator import *
from data_reader import *
import os

import sys
import json

def main():

    if len(sys.argv) < 4:
        print('Invalid command useage. /python main.py [filename] [awayteam id] [hometeam id]')
        return 1

    filename = sys.argv[1]
    away_id = int(sys.argv[2])
    home_id = int(sys.argv[3])

    try:
        #print('Getting stats from db . . .')
        away_stats = get_data_from_db('away',away_id)
        home_stats = get_data_from_db('home',home_id)

        #print(home_stats,away_stats)

        stats = {**away_stats, **home_stats}

        #print('Tokenizing file . . .')

        BASE_DIR = os.path.dirname(os.path.abspath(__file__))

        filename = os.path.join(BASE_DIR, "alg_files", sys.argv[1])
        tokens = tokenize(filename)

        

        #print("Working directory:", os.getcwd())
        #print("Looking for file:", os.path.abspath(filename))
        #print("File exists:", os.path.exists(filename))

        #print(tokens)

        parser = Parser(tokens)

        #print('Parsing tokens . . .')
        ast = parser.parse_program()

        #print('Evaluating AST tree . . .')
        result,output = evaluate_program(ast,stats)

        #print('Finished.')

        #print('Program variables:')
        results_dict = {}
        for var in result:

            if var in stats:

                continue

            else:

                #print(f'\t{var}: {result[var]}')
                results_dict[var] = result[var]
        
        #print('Program output:')
        #print(output)
        response = {
            'success': True,
            'results': results_dict,
            'output': output,
            'error': None
        }
        print(json.dumps(response,allow_nan=False))
        return 0
    
    except FileNotFoundError as e: # eventually support more specific exceptions
    
            #print(f'Execution error: {e}')
            response = {
                'success': False,
                'results': None,
                'output': '',
                'error': 'File not found!'
            }
            print(json.dumps(response,allow_nan=False))
            return 0
    
    except Exception as e: # eventually support more specific exceptions

        #print(f'Execution error: {e}')
        response = {
            'success': False,
            'results': None,
            'output': '',
            'error': str(e)
        }
        print(json.dumps(response,allow_nan=False))
        return 0

if __name__ == '__main__':
    sys.exit(main())