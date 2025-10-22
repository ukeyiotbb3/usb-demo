# 前端字典常量

#### 本地字典

1. 添加一个文件，如：`gender.ts`

2. 在`gender.ts`中导出一个数组，如：

```javascript
export default [
  { label: '男', value: 'MAN' },
  { label: '女', value: 'WOMAN' },
];
```

3. 在`type.ts`中新增与文件名相同的类型提示

4. 使用，在需要的地方导入本地字典，如：

```javascript
import dict, { getLabelByValue } from '@/dict';
console.log(dict.gender);
console.log(getLabelByValue('gender', 'MAN')); // 男
```
