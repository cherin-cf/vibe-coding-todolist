// Firebase 설정
const firebaseConfig = {
    apiKey: "AIzaSyBvhhZ7vF2etqIE0ywLi2Yn7CSO3nIeKVQ",
    authDomain: "cherin-todo-backend.firebaseapp.com",
    databaseURL: "https://cherin-todo-backend-default-rtdb.firebaseio.com",
    projectId: "cherin-todo-backend",
    storageBucket: "cherin-todo-backend.firebasestorage.app",
    messagingSenderId: "47226577228",
    appId: "1:47226577228:web:58d2f9b9fc0adbe5da2fe9"
};

// Firebase 초기화
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const todosRef = database.ref('todos');

// DOM 요소
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');
const pendingCount = document.getElementById('pending-count');

// 모달 요소
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const editInput = document.getElementById('edit-input');
const editId = document.getElementById('edit-id');
const modalClose = document.getElementById('modal-close');
const btnCancel = document.getElementById('btn-cancel');

// 할일 데이터 저장
let todos = {};

// ============================================
// 초기화
// ============================================

// Firebase 실시간 데이터 리스너 설정
todosRef.on('value', (snapshot) => {
    todos = snapshot.val() || {};
    renderTodos();
    updateStats();
});

// ============================================
// 할일 추가
// ============================================

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const text = todoInput.value.trim();
    if (!text) return;
    
    // 새 할일 데이터
    const newTodo = {
        text: text,
        completed: false,
        createdAt: Date.now()
    };
    
    // Firebase에 추가
    todosRef.push(newTodo)
        .then(() => {
            todoInput.value = '';
            todoInput.focus();
        })
        .catch((error) => {
            console.error('할일 추가 오류:', error);
            alert('할일을 추가하는 중 오류가 발생했습니다.');
        });
});

// ============================================
// 할일 렌더링
// ============================================

function renderTodos() {
    todoList.innerHTML = '';
    
    const todoIds = Object.keys(todos);
    
    if (todoIds.length === 0) {
        emptyState.classList.add('show');
        return;
    }
    
    emptyState.classList.remove('show');
    
    // 생성 시간 기준 정렬 (최신순)
    todoIds.sort((a, b) => todos[b].createdAt - todos[a].createdAt);
    
    todoIds.forEach((id, index) => {
        const todo = todos[id];
        const todoElement = createTodoElement(id, todo);
        todoElement.style.animationDelay = `${index * 0.05}s`;
        todoList.appendChild(todoElement);
    });
}

function createTodoElement(id, todo) {
    const div = document.createElement('div');
    div.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    div.dataset.id = id;
    
    div.innerHTML = `
        <div class="todo-checkbox" onclick="toggleTodo('${id}')"></div>
        <span class="todo-text">${escapeHtml(todo.text)}</span>
        <div class="todo-actions">
            <button class="btn-action btn-edit" onclick="openEditModal('${id}')" title="수정">
                ✏️
            </button>
            <button class="btn-action btn-delete" onclick="deleteTodo('${id}')" title="삭제">
                🗑️
            </button>
        </div>
    `;
    
    return div;
}

// HTML 이스케이프 (XSS 방지)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// 할일 완료/미완료 토글
// ============================================

function toggleTodo(id) {
    const todo = todos[id];
    if (!todo) return;
    
    todosRef.child(id).update({
        completed: !todo.completed
    }).catch((error) => {
        console.error('상태 변경 오류:', error);
        alert('상태를 변경하는 중 오류가 발생했습니다.');
    });
}

// ============================================
// 할일 삭제
// ============================================

function deleteTodo(id) {
    if (!confirm('정말 이 할일을 삭제하시겠습니까?')) return;
    
    todosRef.child(id).remove()
        .catch((error) => {
            console.error('삭제 오류:', error);
            alert('삭제하는 중 오류가 발생했습니다.');
        });
}

// ============================================
// 할일 수정 (모달)
// ============================================

function openEditModal(id) {
    const todo = todos[id];
    if (!todo) return;
    
    editId.value = id;
    editInput.value = todo.text;
    editModal.classList.add('show');
    
    // 포커스
    setTimeout(() => editInput.focus(), 100);
}

function closeEditModal() {
    editModal.classList.remove('show');
    editForm.reset();
}

// 모달 닫기 이벤트
modalClose.addEventListener('click', closeEditModal);
btnCancel.addEventListener('click', closeEditModal);

// 모달 외부 클릭 시 닫기
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editModal.classList.contains('show')) {
        closeEditModal();
    }
});

// 수정 폼 제출
editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const id = editId.value;
    const newText = editInput.value.trim();
    
    if (!newText) {
        alert('할일 내용을 입력해주세요.');
        return;
    }
    
    todosRef.child(id).update({
        text: newText
    })
    .then(() => {
        closeEditModal();
    })
    .catch((error) => {
        console.error('수정 오류:', error);
        alert('수정하는 중 오류가 발생했습니다.');
    });
});

// ============================================
// 통계 업데이트
// ============================================

function updateStats() {
    const todoIds = Object.keys(todos);
    const total = todoIds.length;
    const completed = todoIds.filter(id => todos[id].completed).length;
    const pending = total - completed;
    
    // 애니메이션 효과로 숫자 업데이트
    animateNumber(totalCount, total);
    animateNumber(completedCount, completed);
    animateNumber(pendingCount, pending);
}

function animateNumber(element, target) {
    const current = parseInt(element.textContent) || 0;
    
    if (current === target) return;
    
    const duration = 300;
    const steps = 10;
    const stepDuration = duration / steps;
    const increment = (target - current) / steps;
    
    let step = 0;
    const timer = setInterval(() => {
        step++;
        if (step >= steps) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current + (increment * step));
        }
    }, stepDuration);
}

// ============================================
// 전역 함수 (onclick에서 사용)
// ============================================

window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;
window.openEditModal = openEditModal;

