namespace EmployeeAdminPortal.Models.Entities
{
    public class Product
    {
        public Guid Id { get; set; }

        public required string ProductName { get; set; }
        public decimal Price { get; set; }
    }
}
