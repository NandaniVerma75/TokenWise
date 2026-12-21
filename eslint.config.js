import tseslint from 'typescript-eslint';
export default [{ignores:['dist/**','dist-server/**','node_modules/**','data/**']},...tseslint.configs.recommended,{rules:{'@typescript-eslint/no-explicit-any':'error','@typescript-eslint/no-unused-vars':['error',{argsIgnorePattern:'^_'}]}}];
